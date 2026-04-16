import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { 
  Camera, 
  Plus, 
  TrendingUp, 
  Droplets,
  Flame,
  Target,
  Dumbbell,
  Search,
  ArrowUpRight,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { format, startOfDay, endOfDay } from "date-fns";

interface Profile {
  calorie_goal: number;
  protein_goal: number;
  carbs_goal: number;
  fat_goal: number;
  water_goal: number;
  full_name: string | null;
}

interface FoodLog {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  logged_at: string;
}

// SVG Circular Progress Ring
function CalorieRing({ current, goal }: { current: number; goal: number }) {
  const percentage = Math.min((current / goal) * 100, 100);
  const radius = 70;
  const stroke = 10;
  const normalizedRadius = radius - stroke / 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg width={radius * 2} height={radius * 2} className="-rotate-90">
        <circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="none"
          stroke="hsl(var(--muted))"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={radius}
          cy={radius}
          r={normalizedRadius}
          fill="none"
          stroke="url(#calorieGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <defs>
          <linearGradient id="calorieGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="hsl(var(--primary))" />
            <stop offset="100%" stopColor="hsl(var(--accent))" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute flex flex-col items-center">
        <Flame className="w-5 h-5 text-accent mb-0.5" />
        <span className="text-2xl font-bold leading-none">{current}</span>
        <span className="text-[10px] text-muted-foreground font-medium">/ {goal} cal</span>
      </div>
    </div>
  );
}

// Mini Macro Bar
function MacroBar({ label, current, goal, color, emoji }: { label: string; current: number; goal: number; color: string; emoji: string }) {
  const pct = Math.min((current / goal) * 100, 100);
  return (
    <div className="flex-1 text-center">
      <span className="text-lg mb-0.5 block">{emoji}</span>
      <div className="text-xs text-muted-foreground mb-1">{label}</div>
      <div className="h-1.5 rounded-full bg-muted overflow-hidden mx-auto w-full max-w-[80px]">
        <motion.div
          className={`h-full rounded-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
      <div className="text-xs font-semibold mt-1">{Math.round(current)}<span className="text-muted-foreground font-normal">/{goal}g</span></div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [foodLogs, setFoodLogs] = useState<FoodLog[]>([]);
  const [waterGlasses, setWaterGlasses] = useState(0);
  const [loading, setLoading] = useState(true);

  const today = new Date();
  const hour = today.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  useEffect(() => {
    if (!user) return;
    fetchData();
    const channel = supabase
      .channel(`dashboard-changes-${user.id}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "food_logs", filter: `user_id=eq.${user.id}` }, () => fetchData())
      .on("postgres_changes", { event: "*", schema: "public", table: "water_intake", filter: `user_id=eq.${user.id}` }, () => fetchData())
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (profileData) setProfile(profileData);

    const { data: logsData } = await supabase
      .from("food_logs")
      .select("*")
      .eq("user_id", user.id)
      .gte("logged_at", startOfDay(today).toISOString())
      .lte("logged_at", endOfDay(today).toISOString())
      .order("logged_at", { ascending: false });

    if (logsData) setFoodLogs(logsData);

    const { data: waterData } = await supabase
      .from("water_intake")
      .select("glasses")
      .eq("user_id", user.id)
      .eq("logged_at", format(today, "yyyy-MM-dd"))
      .maybeSingle();

    if (waterData) setWaterGlasses(waterData.glasses);
    setLoading(false);
  };


  const goals = {
    calories: profile?.calorie_goal ?? 2000,
    protein: profile?.protein_goal ?? 150,
    carbs: profile?.carbs_goal ?? 250,
    fat: profile?.fat_goal ?? 65,
    water: profile?.water_goal ?? 8,
  };

  const totals = foodLogs.reduce(
    (acc, log) => ({
      calories: acc.calories + (log.calories || 0),
      protein: acc.protein + Number(log.protein || 0),
      carbs: acc.carbs + Number(log.carbs || 0),
      fat: acc.fat + Number(log.fat || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  const getMealEmoji = (time: string) => {
    const h = new Date(time).getHours();
    if (h < 10) return "🥣";
    if (h < 14) return "🥗";
    if (h < 17) return "🍎";
    return "🍽️";
  };

  const firstName = profile?.full_name?.split(" ")[0] || "";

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
      <div className="space-y-5 max-w-4xl mx-auto">
        {/* Greeting */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h1 className="font-display text-xl md:text-2xl font-bold">
              {greeting}{firstName ? `, ${firstName}` : ""} 👋
            </h1>
            <p className="text-sm text-muted-foreground">{format(today, "EEEE, MMM d")}</p>
          </div>
          <Link to="/dashboard/scan">
            <Button size="sm" className="gap-1.5 rounded-full gradient-primary text-primary-foreground shadow-md hover:shadow-lg transition-shadow border-0">
              <Camera className="w-4 h-4" />
              <span className="hidden sm:inline">Log Meal</span>
            </Button>
          </Link>
        </motion.div>

        {/* Calorie Ring + Macros Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-card p-5 relative overflow-hidden"
        >
          {/* Subtle gradient glow */}
          <div className="absolute -top-20 -right-20 w-48 h-48 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-40 h-40 rounded-full bg-accent/10 blur-3xl pointer-events-none" />

          <div className="relative flex flex-col items-center gap-4">
            <CalorieRing current={totals.calories} goal={goals.calories} />
            <p className="text-xs text-muted-foreground font-medium">
              <span className="text-primary font-semibold">{Math.max(0, goals.calories - totals.calories)}</span> calories remaining today
            </p>

            {/* Macro split */}
            <div className="w-full flex gap-2 pt-2 border-t border-border/40">
              <MacroBar label="Protein" current={totals.protein} goal={goals.protein} color="bg-[hsl(var(--protein))]" emoji="💪" />
              <MacroBar label="Carbs" current={totals.carbs} goal={goals.carbs} color="bg-[hsl(var(--carbs))]" emoji="🍞" />
              <MacroBar label="Fat" current={totals.fat} goal={goals.fat} color="bg-[hsl(var(--fat))]" emoji="🧈" />
            </div>
          </div>
        </motion.div>

        {/* Water + Quick Actions Row */}
        <div className="grid grid-cols-2 gap-3">
          {/* Water */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Link to="/dashboard/water" className="block glass-card p-4 h-full hover:border-water/40 transition-colors group">
              <div className="flex items-center justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-[hsl(var(--water))]/15 flex items-center justify-center">
                  <Droplets className="w-4.5 h-4.5 text-[hsl(var(--water))]" />
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-[hsl(var(--water))] transition-colors" />
              </div>
              <div className="flex gap-0.5 mb-2">
                {Array.from({ length: goals.water }).map((_, i) => (
                  <div
                    key={i}
                    className={`flex-1 h-5 rounded-md transition-colors ${
                      i < waterGlasses ? "bg-[hsl(var(--water))]" : "bg-[hsl(var(--water))]/15"
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs text-muted-foreground font-medium">{waterGlasses}/{goals.water} glasses</span>
            </Link>
          </motion.div>

          {/* Streak / Motivation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card p-4 relative overflow-hidden"
          >
            <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-accent/10 blur-2xl pointer-events-none" />
            <div className="relative">
              <div className="flex items-center justify-between mb-2">
                <div className="w-9 h-9 rounded-xl bg-accent/15 flex items-center justify-center">
                  <Zap className="w-4.5 h-4.5 text-accent" />
                </div>
                <span className="text-[10px] font-medium text-accent bg-accent/10 px-2 py-0.5 rounded-full">Active</span>
              </div>
              <div className="text-2xl font-bold">{foodLogs.length}</div>
              <span className="text-xs text-muted-foreground font-medium">Meals logged today</span>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-sm font-semibold text-muted-foreground mb-2.5 px-1">Quick Actions</h2>
          <div className="grid grid-cols-4 gap-2.5">
            {[
              { icon: Camera, label: "Scan", path: "/dashboard/scan", gradient: "from-primary/15 to-primary/5", iconColor: "text-primary" },
              { icon: Search, label: "Search", path: "/dashboard/search", gradient: "from-accent/15 to-accent/5", iconColor: "text-accent" },
              { icon: Dumbbell, label: "Exercise", path: "/dashboard/exercise", gradient: "from-[hsl(var(--protein))]/15 to-[hsl(var(--protein))]/5", iconColor: "text-[hsl(var(--protein))]" },
              { icon: TrendingUp, label: "Progress", path: "/dashboard/progress", gradient: "from-[hsl(var(--water))]/15 to-[hsl(var(--water))]/5", iconColor: "text-[hsl(var(--water))]" },
            ].map((item) => (
              <Link key={item.path} to={item.path}>
                <div className="glass-card p-3 flex flex-col items-center gap-1.5 hover:scale-[1.03] transition-transform cursor-pointer">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                    <item.icon className={`w-5 h-5 ${item.iconColor}`} />
                  </div>
                  <span className="text-[11px] font-medium">{item.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Today's Meals */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
        >
          <div className="flex items-center justify-between mb-2.5 px-1">
            <h2 className="text-sm font-semibold text-muted-foreground">Today's Meals</h2>
            <Link to="/dashboard/search" className="text-xs text-primary font-medium hover:underline">View All</Link>
          </div>
          <div className="space-y-2">
            {foodLogs.length === 0 ? (
              <div className="glass-card p-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-muted/60 flex items-center justify-center mx-auto mb-3">
                  <Camera className="w-6 h-6 text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground font-medium">No meals logged yet</p>
                <p className="text-xs text-muted-foreground mt-1">Scan or search to get started</p>
              </div>
            ) : (
              foodLogs.slice(0, 5).map((meal, i) => (
                <motion.div
                  key={meal.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.05 }}
                  className="glass-card p-3.5 flex items-center justify-between hover:bg-card transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-secondary/80 flex items-center justify-center text-xl shrink-0">
                      {getMealEmoji(meal.logged_at)}
                    </div>
                    <div className="min-w-0">
                      <div className="font-medium text-sm truncate">{meal.name}</div>
                      <div className="text-[11px] text-muted-foreground">
                        {format(new Date(meal.logged_at), "h:mm a")}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-2">
                    <div className="font-bold text-sm">{meal.calories}</div>
                    <div className="text-[10px] text-muted-foreground font-medium">cal</div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
