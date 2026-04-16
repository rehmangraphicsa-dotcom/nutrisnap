import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Camera, Upload, Loader2, Plus, Minus, Check } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { validateImageFile } from "@/lib/validation";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";

interface AnalyzedFood {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  servings: number;
}

export default function ScanFood() {
  const { user } = useAuth();
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzedFoods, setAnalyzedFoods] = useState<AnalyzedFood[]>([]);
  const [saving, setSaving] = useState(false);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validation = validateImageFile(file);
      if (!validation.valid) {
        toast({
          title: "Invalid file",
          description: validation.error,
          variant: "destructive",
        });
        e.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setImage(base64);
        analyzeImage(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeImage = async (imageBase64: string) => {
    setAnalyzing(true);
    setAnalyzedFoods([]);
    try {
      const { data, error } = await supabase.functions.invoke("analyze-food", {
        body: { imageBase64 },
      });

      if (error) throw error;

      if (data?.error) {
        toast({
          title: "Analysis failed",
          description: data.error,
          variant: "destructive",
        });
        return;
      }

      const foods = (data?.foods || []).map((f: any) => ({
        name: f.name,
        calories: f.calories,
        protein: f.protein,
        carbs: f.carbs,
        fat: f.fat,
        servings: 1,
      }));

      if (foods.length === 0) {
        toast({
          title: "No foods detected",
          description: "Could not identify any food in the image. Try a clearer photo.",
          variant: "destructive",
        });
      }

      setAnalyzedFoods(foods);
    } catch (err: any) {
      console.error("Analysis error:", err);
      toast({
        title: "Error",
        description: "Failed to analyze image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setAnalyzing(false);
    }
  };

  const updateServings = (index: number, delta: number) => {
    setAnalyzedFoods(foods => 
      foods.map((food, i) => 
        i === index 
          ? { ...food, servings: Math.max(0.5, food.servings + delta * 0.5) }
          : food
      )
    );
  };

  const logMeal = async () => {
    if (!user || analyzedFoods.length === 0) return;
    setSaving(true);

    const foodLogs = analyzedFoods.map(food => ({
      user_id: user.id,
      name: food.name,
      calories: Math.round(food.calories * food.servings),
      protein: Math.round(food.protein * food.servings * 10) / 10,
      carbs: Math.round(food.carbs * food.servings * 10) / 10,
      fat: Math.round(food.fat * food.servings * 10) / 10,
      serving_size: `${food.servings} serving${food.servings !== 1 ? 's' : ''}`,
      meal_type: getMealType(),
    }));

    const { error } = await supabase.from("food_logs").insert(foodLogs);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to log meal.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Meal logged! 🎉",
        description: "Your food has been added to today's log.",
      });
      navigate("/dashboard");
    }
    setSaving(false);
  };

  const getMealType = () => {
    const hour = new Date().getHours();
    if (hour < 10) return "breakfast";
    if (hour < 14) return "lunch";
    if (hour < 17) return "snack";
    return "dinner";
  };

  const totalNutrition = analyzedFoods.reduce(
    (acc, food) => ({
      calories: acc.calories + food.calories * food.servings,
      protein: acc.protein + food.protein * food.servings,
      carbs: acc.carbs + food.carbs * food.servings,
      fat: acc.fat + food.fat * food.servings,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold">Scan Your Meal</h1>
          <p className="text-muted-foreground">Take a photo or upload an image of your food</p>
        </div>

        {/* Upload area */}
        {!image && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8"
          >
             <input
              ref={cameraInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageUpload}
              className="hidden"
            />
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <div 
              className="border-2 border-dashed border-border rounded-2xl p-12 text-center cursor-pointer hover:border-primary/50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-20 h-20 mx-auto mb-4 rounded-2xl gradient-primary flex items-center justify-center">
                <Camera className="w-10 h-10 text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg mb-2">Capture or Upload</h3>
              <p className="text-muted-foreground mb-4">
                Take a photo or upload an image of your meal
              </p>
              <div className="flex gap-3 justify-center">
                <Button variant="hero" className="gap-2" onClick={(e) => { e.stopPropagation(); cameraInputRef.current?.click(); }}>
                  <Camera className="w-4 h-4" />
                  Take Photo
                </Button>
                <Button variant="outline" className="gap-2" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}>
                  <Upload className="w-4 h-4" />
                  Upload Image
                </Button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Image preview & analysis */}
        {image && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="glass-card p-4">
              <img 
                src={image} 
                alt="Uploaded food" 
                className="w-full rounded-xl max-h-64 object-cover"
              />
            </div>

            {analyzing && (
              <div className="glass-card p-8 text-center">
                <Loader2 className="w-12 h-12 mx-auto mb-4 text-primary animate-spin" />
                <h3 className="font-display font-semibold text-lg mb-2">Analyzing your meal...</h3>
                <p className="text-muted-foreground">Our AI is identifying foods and calculating nutrition</p>
              </div>
            )}

            {!analyzing && analyzedFoods.length > 0 && (
              <>
                <div className="glass-card p-6">
                  <h3 className="font-display font-semibold text-lg mb-4">Detected Foods</h3>
                  <div className="space-y-3">
                    {analyzedFoods.map((food, index) => (
                      <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-secondary/50">
                        <div>
                          <div className="font-medium">{food.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {Math.round(food.calories * food.servings)} cal • 
                            {Math.round(food.protein * food.servings)}g protein
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => updateServings(index, -1)}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{food.servings}</span>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8"
                            onClick={() => updateServings(index, 1)}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Totals */}
                <div className="glass-card p-6">
                  <h3 className="font-display font-semibold text-lg mb-4">Total Nutrition</h3>
                  <div className="grid grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-calories">{Math.round(totalNutrition.calories)}</div>
                      <div className="text-sm text-muted-foreground">Calories</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-protein">{Math.round(totalNutrition.protein)}g</div>
                      <div className="text-sm text-muted-foreground">Protein</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-carbs">{Math.round(totalNutrition.carbs)}g</div>
                      <div className="text-sm text-muted-foreground">Carbs</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-fat">{Math.round(totalNutrition.fat)}g</div>
                      <div className="text-sm text-muted-foreground">Fat</div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button 
                    variant="outline" 
                    className="flex-1"
                    onClick={() => { setImage(null); setAnalyzedFoods([]); }}
                  >
                    Retake Photo
                  </Button>
                  <Button 
                    variant="hero" 
                    className="flex-1 gap-2"
                    onClick={logMeal}
                    disabled={saving}
                  >
                    <Check className="w-4 h-4" />
                    {saving ? "Saving..." : "Log Meal"}
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
