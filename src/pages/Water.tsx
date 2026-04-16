import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Droplets, Plus, Minus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { format } from "date-fns";

export default function Water() {
  const { user } = useAuth();
  const [glasses, setGlasses] = useState(0);
  const [goal, setGoal] = useState(8);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  const today = format(new Date(), "yyyy-MM-dd");

  useEffect(() => {
    if (user) {
      fetchData();
      subscribeToChanges();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    // Fetch profile for water goal
    const { data: profile } = await supabase
      .from("profiles")
      .select("water_goal")
      .eq("id", user.id)
      .single();

    if (profile?.water_goal) {
      setGoal(profile.water_goal);
    }

    // Fetch today's water intake
    const { data: waterData } = await supabase
      .from("water_intake")
      .select("id, glasses")
      .eq("user_id", user.id)
      .eq("logged_at", today)
      .maybeSingle();

    if (waterData) {
      setGlasses(waterData.glasses);
    }

    setLoading(false);
  };

  const subscribeToChanges = () => {
    if (!user) return;

    const channel = supabase
      .channel("water-changes")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "water_intake", filter: `user_id=eq.${user.id}` },
        () => fetchData()
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  };

  const updateWater = async (newGlasses: number) => {
    if (!user || newGlasses < 0 || newGlasses > 20) return;

    setGlasses(newGlasses);

    // Check if record exists for today
    const { data: existing } = await supabase
      .from("water_intake")
      .select("id")
      .eq("user_id", user.id)
      .eq("logged_at", today)
      .maybeSingle();

    if (existing) {
      await supabase
        .from("water_intake")
        .update({ glasses: newGlasses })
        .eq("id", existing.id);
    } else {
      await supabase
        .from("water_intake")
        .insert({ user_id: user.id, glasses: newGlasses, logged_at: today });
    }

    if (newGlasses === goal) {
      toast({
        title: "Goal reached! 💧",
        description: "You've hit your daily water goal!",
      });
    }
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
          <h1 className="font-display text-2xl md:text-3xl font-bold">Water Intake</h1>
          <p className="text-muted-foreground">Track your daily hydration</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-water/20 flex items-center justify-center">
            <Droplets className="w-12 h-12 text-water" />
          </div>

          <div className="text-5xl font-bold mb-2">
            {glasses} <span className="text-2xl text-muted-foreground">/ {goal}</span>
          </div>
          <p className="text-muted-foreground mb-8">glasses of water today</p>

          {/* Visual glasses */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {Array.from({ length: Math.max(goal, 12) }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`w-12 h-16 rounded-lg border-2 transition-all ${
                  i < glasses 
                    ? "bg-water border-water" 
                    : i < goal 
                      ? "border-water/30" 
                      : "border-border opacity-50"
                }`}
              />
            ))}
          </div>

          <div className="flex justify-center gap-4">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => updateWater(glasses - 1)}
              disabled={glasses === 0}
            >
              <Minus className="w-5 h-5" />
            </Button>
            <Button 
              variant="hero" 
              size="lg"
              className="gap-2"
              onClick={() => updateWater(glasses + 1)}
              disabled={glasses >= 20}
            >
              <Plus className="w-5 h-5" />
              Add Glass
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <h2 className="font-display font-semibold text-lg mb-4">Hydration Tips</h2>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-water">💧</span>
              <span>Drink a glass of water first thing in the morning</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-water">💧</span>
              <span>Keep a water bottle with you throughout the day</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-water">💧</span>
              <span>Drink water before, during, and after exercise</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-water">💧</span>
              <span>Set reminders to drink water every hour</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
