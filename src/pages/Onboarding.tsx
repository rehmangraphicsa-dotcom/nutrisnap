import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { ArrowLeft, ArrowRight, Check, User, Target, Activity, Utensils } from "lucide-react";

const STEPS = [
  { title: "About You", subtitle: "Let's get to know you better", icon: User },
  { title: "Your Goal", subtitle: "What do you want to achieve?", icon: Target },
  { title: "Activity Level", subtitle: "How active are you?", icon: Activity },
  { title: "Diet Preferences", subtitle: "Any dietary preferences?", icon: Utensils },
];

const GOALS = [
  { value: "lose_weight", label: "Lose Weight", emoji: "🔥", desc: "Burn fat and get lean" },
  { value: "gain_muscle", label: "Gain Muscle", emoji: "💪", desc: "Build strength and size" },
  { value: "maintain", label: "Maintain Weight", emoji: "⚖️", desc: "Stay at your current weight" },
  { value: "eat_healthy", label: "Eat Healthier", emoji: "🥗", desc: "Improve nutrition quality" },
];

const ACTIVITY_LEVELS = [
  { value: "sedentary", label: "Sedentary", desc: "Little or no exercise", emoji: "🪑" },
  { value: "light", label: "Lightly Active", desc: "Exercise 1-3 days/week", emoji: "🚶" },
  { value: "moderate", label: "Moderately Active", desc: "Exercise 3-5 days/week", emoji: "🏃" },
  { value: "very_active", label: "Very Active", desc: "Exercise 6-7 days/week", emoji: "🏋️" },
];

const DIETS = [
  { value: "no_restriction", label: "No Restrictions", emoji: "🍽️" },
  { value: "vegetarian", label: "Vegetarian", emoji: "🥬" },
  { value: "vegan", label: "Vegan", emoji: "🌱" },
  { value: "keto", label: "Keto", emoji: "🥑" },
  { value: "paleo", label: "Paleo", emoji: "🥩" },
  { value: "gluten_free", label: "Gluten Free", emoji: "🌾" },
];

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [goal, setGoal] = useState("");
  const [activityLevel, setActivityLevel] = useState("");
  const [dietaryPreference, setDietaryPreference] = useState("");
  const [saving, setSaving] = useState(false);

  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const canProceed = () => {
    switch (step) {
      case 0: return age && gender && heightCm && weightKg;
      case 1: return goal;
      case 2: return activityLevel;
      case 3: return dietaryPreference;
      default: return false;
    }
  };

  const calculateGoals = () => {
    const w = parseFloat(weightKg);
    const h = parseFloat(heightCm);
    const a = parseInt(age);
    if (!w || !h || !a) return { calories: 2000, protein: 150, carbs: 250, fat: 65 };

    // Mifflin-St Jeor BMR
    let bmr = gender === "male"
      ? 10 * w + 6.25 * h - 5 * a + 5
      : 10 * w + 6.25 * h - 5 * a - 161;

    const multipliers: Record<string, number> = {
      sedentary: 1.2, light: 1.375, moderate: 1.55, very_active: 1.725,
    };
    let tdee = bmr * (multipliers[activityLevel] || 1.55);

    if (goal === "lose_weight") tdee -= 500;
    else if (goal === "gain_muscle") tdee += 300;

    const calories = Math.round(tdee);
    const protein = Math.round(w * (goal === "gain_muscle" ? 2.2 : 1.8));
    const fat = Math.round((calories * 0.25) / 9);
    const carbs = Math.round((calories - protein * 4 - fat * 9) / 4);

    return { calories, protein, carbs, fat };
  };

  const handleFinish = async () => {
    if (!user) return;
    setSaving(true);

    const goals = calculateGoals();

    const { error } = await supabase
      .from("profiles")
      .update({
        age: parseInt(age),
        gender,
        height_cm: parseFloat(heightCm),
        weight_kg: parseFloat(weightKg),
        goal,
        activity_level: activityLevel,
        dietary_preference: dietaryPreference,
        calorie_goal: goals.calories,
        protein_goal: goals.protein,
        carbs_goal: goals.carbs,
        fat_goal: goals.fat,
        onboarding_completed: true,
      })
      .eq("id", user.id);

    if (error) {
      toast({ title: "Error saving profile", description: error.message, variant: "destructive" });
      setSaving(false);
      return;
    }

    toast({ title: "Profile saved! 🎉", description: `Your personalized plan is ready — ${goals.calories} cal/day` });
    navigate("/choose-plan");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress bar */}
      <div className="w-full h-1.5 bg-muted">
        <motion.div
          className="h-full rounded-r-full"
          style={{ background: "var(--gradient-primary)" }}
          animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          {/* Step header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4" style={{ background: "var(--gradient-primary)" }}>
              {(() => { const Icon = STEPS[step].icon; return <Icon className="w-7 h-7 text-primary-foreground" />; })()}
            </div>
            <h1 className="font-display text-3xl font-bold text-foreground">{STEPS[step].title}</h1>
            <p className="text-muted-foreground mt-1">{STEPS[step].subtitle}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
            >
              {/* Step 0: Basic Info */}
              {step === 0 && (
                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Age</Label>
                      <Input type="number" placeholder="25" value={age} onChange={e => setAge(e.target.value)} min={10} max={120} />
                    </div>
                    <div className="space-y-2">
                      <Label>Gender</Label>
                      <div className="flex gap-2">
                        {["male", "female"].map(g => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => setGender(g)}
                            className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition-all ${gender === g ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-primary/50"}`}
                          >
                            {g === "male" ? "♂ Male" : "♀ Female"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Height (cm)</Label>
                      <Input type="number" placeholder="170" value={heightCm} onChange={e => setHeightCm(e.target.value)} min={100} max={250} />
                    </div>
                    <div className="space-y-2">
                      <Label>Weight (kg)</Label>
                      <Input type="number" placeholder="70" value={weightKg} onChange={e => setWeightKg(e.target.value)} min={30} max={300} />
                    </div>
                  </div>
                </div>
              )}

              {/* Step 1: Goal */}
              {step === 1 && (
                <div className="grid grid-cols-2 gap-3">
                  {GOALS.map(g => (
                    <button
                      key={g.value}
                      type="button"
                      onClick={() => setGoal(g.value)}
                      className={`p-4 rounded-2xl border text-left transition-all ${goal === g.value ? "border-primary bg-primary/10 shadow-md" : "border-border hover:border-primary/50"}`}
                    >
                      <span className="text-2xl">{g.emoji}</span>
                      <p className="font-semibold text-foreground mt-2">{g.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{g.desc}</p>
                    </button>
                  ))}
                </div>
              )}

              {/* Step 2: Activity */}
              {step === 2 && (
                <div className="space-y-3">
                  {ACTIVITY_LEVELS.map(a => (
                    <button
                      key={a.value}
                      type="button"
                      onClick={() => setActivityLevel(a.value)}
                      className={`w-full flex items-center gap-4 p-4 rounded-2xl border transition-all ${activityLevel === a.value ? "border-primary bg-primary/10 shadow-md" : "border-border hover:border-primary/50"}`}
                    >
                      <span className="text-2xl">{a.emoji}</span>
                      <div className="text-left">
                        <p className="font-semibold text-foreground">{a.label}</p>
                        <p className="text-sm text-muted-foreground">{a.desc}</p>
                      </div>
                      {activityLevel === a.value && <Check className="ml-auto w-5 h-5 text-primary" />}
                    </button>
                  ))}
                </div>
              )}

              {/* Step 3: Diet */}
              {step === 3 && (
                <div className="grid grid-cols-2 gap-3">
                  {DIETS.map(d => (
                    <button
                      key={d.value}
                      type="button"
                      onClick={() => setDietaryPreference(d.value)}
                      className={`p-4 rounded-2xl border text-center transition-all ${dietaryPreference === d.value ? "border-primary bg-primary/10 shadow-md" : "border-border hover:border-primary/50"}`}
                    >
                      <span className="text-2xl">{d.emoji}</span>
                      <p className="font-medium text-foreground mt-2">{d.label}</p>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-10">
            <Button
              variant="ghost"
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </Button>

            {step < STEPS.length - 1 ? (
              <Button
                variant="hero"
                onClick={() => setStep(s => s + 1)}
                disabled={!canProceed()}
                className="gap-2"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                variant="hero"
                onClick={handleFinish}
                disabled={!canProceed() || saving}
                className="gap-2"
              >
                {saving ? "Creating plan..." : "Get My Plan"} <Check className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
