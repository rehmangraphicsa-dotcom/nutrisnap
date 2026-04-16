import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Dumbbell, 
  Plus, 
  Flame,
  Clock,
  PersonStanding,
  Bike,
  Waves,
  Heart,
  Trash2
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { startOfDay, endOfDay } from "date-fns";

interface ExerciseEntry {
  id: string;
  name: string;
  duration_minutes: number;
  calories_burned: number;
  exercise_type: string;
  logged_at: string;
}

const exerciseOptions = [
  { name: "Walking", icon: PersonStanding, caloriesPerMin: 5, type: "cardio" },
  { name: "Running", icon: Flame, caloriesPerMin: 12, type: "cardio" },
  { name: "Cycling", icon: Bike, caloriesPerMin: 8, type: "cardio" },
  { name: "Swimming", icon: Waves, caloriesPerMin: 10, type: "cardio" },
  { name: "Weight Training", icon: Dumbbell, caloriesPerMin: 6, type: "strength" },
  { name: "Cardio", icon: Heart, caloriesPerMin: 9, type: "cardio" },
];

const iconMap: Record<string, React.ElementType> = {
  Walking: PersonStanding,
  Running: Flame,
  Cycling: Bike,
  Swimming: Waves,
  "Weight Training": Dumbbell,
  Cardio: Heart,
};

export default function Exercise() {
  const { user } = useAuth();
  const [todayExercises, setTodayExercises] = useState<ExerciseEntry[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<typeof exerciseOptions[0] | null>(null);
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const today = new Date();

  const fetchExercises = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("exercise_entries")
      .select("*")
      .eq("user_id", user.id)
      .gte("logged_at", startOfDay(today).toISOString())
      .lte("logged_at", endOfDay(today).toISOString())
      .order("logged_at", { ascending: false });

    if (data) {
      setTodayExercises(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!user) return;

    fetchExercises();

    const channel = supabase
      .channel(`exercise-changes-${user.id}`)
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "exercise_entries", filter: `user_id=eq.${user.id}` },
        () => fetchExercises()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const totalCalories = todayExercises.reduce((sum, ex) => sum + (ex.calories_burned || 0), 0);
  const totalMinutes = todayExercises.reduce((sum, ex) => sum + (ex.duration_minutes || 0), 0);

  const addExercise = async () => {
    if (!user || !selectedExercise || !duration) return;

    const durationNum = parseInt(duration);
    const caloriesBurned = durationNum * selectedExercise.caloriesPerMin;

    const { error } = await supabase.from("exercise_entries").insert({
      user_id: user.id,
      name: selectedExercise.name,
      duration_minutes: durationNum,
      calories_burned: caloriesBurned,
      exercise_type: selectedExercise.type,
    });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to log exercise.",
        variant: "destructive",
      });
      return;
    }

    setSelectedExercise(null);
    setDuration("");
    toast({
      title: "Exercise logged! 💪",
      description: `${selectedExercise.name} added to your daily log.`,
    });
  };

  const deleteExercise = async (id: string) => {
    await supabase.from("exercise_entries").delete().eq("id", id);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold">Exercise Log</h1>
          <p className="text-muted-foreground">Track your daily physical activity</p>
        </div>

        {/* Today's stats */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6 text-center"
          >
            <Flame className="w-8 h-8 mx-auto mb-2 text-calories" />
            <div className="text-3xl font-bold">{totalCalories}</div>
            <div className="text-sm text-muted-foreground">Calories Burned</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 text-center"
          >
            <Clock className="w-8 h-8 mx-auto mb-2 text-primary" />
            <div className="text-3xl font-bold">{totalMinutes}</div>
            <div className="text-sm text-muted-foreground">Minutes Active</div>
          </motion.div>
        </div>

        {/* Add exercise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <h2 className="font-display font-semibold text-lg mb-4">Log Exercise</h2>
          
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 mb-4">
            {exerciseOptions.map((exercise) => (
              <button
                key={exercise.name}
                onClick={() => setSelectedExercise(exercise)}
                className={`p-3 rounded-xl text-center transition-all ${
                  selectedExercise?.name === exercise.name
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                <exercise.icon className="w-6 h-6 mx-auto mb-1" />
                <div className="text-xs font-medium truncate">{exercise.name}</div>
              </button>
            ))}
          </div>

          {selectedExercise && (
            <div className="flex gap-3">
              <div className="flex-1">
                <Label htmlFor="duration">Duration (minutes)</Label>
                <Input
                  id="duration"
                  type="number"
                  placeholder="30"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                />
              </div>
              <div className="flex items-end">
                <Button variant="hero" onClick={addExercise} className="gap-2">
                  <Plus className="w-4 h-4" />
                  Add
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        {/* Today's exercises */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <h2 className="font-display font-semibold text-lg mb-4">Today's Activity</h2>
          
          {todayExercises.length > 0 ? (
            <div className="space-y-3">
              {todayExercises.map((exercise) => {
                const IconComponent = iconMap[exercise.name] || Dumbbell;
                return (
                  <div
                    key={exercise.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-secondary/50"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="font-medium">{exercise.name}</div>
                        <div className="text-sm text-muted-foreground">{exercise.duration_minutes} min</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="font-bold text-calories">{exercise.calories_burned}</div>
                        <div className="text-xs text-muted-foreground">cal</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-destructive"
                        onClick={() => deleteExercise(exercise.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-muted-foreground py-8">
              No exercises logged yet today. Start moving! 🏃
            </p>
          )}
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
