import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { TrendingDown, TrendingUp, Target, Calendar, Plus } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { format, subDays, startOfDay, endOfDay } from "date-fns";

interface WeightLog {
  date: string;
  weight: number;
}

interface CalorieData {
  date: string;
  calories: number;
  goal: number;
}

export default function Progress() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [weightData, setWeightData] = useState<WeightLog[]>([]);
  const [calorieData, setCalorieData] = useState<CalorieData[]>([]);
  const [newWeight, setNewWeight] = useState("");
  const [loading, setLoading] = useState(true);
  const [calorieGoal, setCalorieGoal] = useState(2000);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    if (!user) return;

    // Fetch profile for calorie goal
    const { data: profile } = await supabase
      .from("profiles")
      .select("calorie_goal")
      .eq("id", user.id)
      .single();

    if (profile?.calorie_goal) {
      setCalorieGoal(profile.calorie_goal);
    }

    // Fetch weight logs
    const { data: weights } = await supabase
      .from("weight_logs")
      .select("weight, logged_at")
      .eq("user_id", user.id)
      .order("logged_at", { ascending: true })
      .limit(30);

    if (weights) {
      setWeightData(
        weights.map(w => ({
          date: format(new Date(w.logged_at), "MMM d"),
          weight: Number(w.weight),
        }))
      );
    }

    // Fetch last 7 days of food logs for calorie chart
    const last7Days = [];
    for (let i = 6; i >= 0; i--) {
      const date = subDays(new Date(), i);
      const { data: logs } = await supabase
        .from("food_logs")
        .select("calories")
        .eq("user_id", user.id)
        .gte("logged_at", startOfDay(date).toISOString())
        .lte("logged_at", endOfDay(date).toISOString());

      const totalCalories = logs?.reduce((sum, log) => sum + (log.calories || 0), 0) || 0;
      last7Days.push({
        date: format(date, "EEE"),
        calories: totalCalories,
        goal: profile?.calorie_goal || 2000,
      });
    }
    setCalorieData(last7Days);
    setLoading(false);
  };

  const logWeight = async () => {
    if (!user || !newWeight) return;

    const weight = parseFloat(newWeight);
    if (isNaN(weight) || weight <= 0) return;

    const { error } = await supabase.from("weight_logs").insert({
      user_id: user.id,
      weight,
      logged_at: format(new Date(), "yyyy-MM-dd"),
    });

    if (error) {
      toast({
        title: "Error",
        description: "Failed to log weight.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Weight logged! 📊",
        description: `${weight} lbs recorded.`,
      });
      setNewWeight("");
      fetchData();
    }
  };

  const currentWeight = weightData.length > 0 ? weightData[weightData.length - 1].weight : 0;
  const startWeight = weightData.length > 0 ? weightData[0].weight : 0;
  const weightLost = startWeight - currentWeight;
  const avgCalories = calorieData.length > 0 
    ? Math.round(calorieData.reduce((sum, d) => sum + d.calories, 0) / calorieData.length)
    : 0;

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
      <div className="space-y-6">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold">Progress Tracking</h1>
          <p className="text-muted-foreground">Monitor your weight and nutrition goals over time</p>
        </div>

        {/* Log weight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-4"
        >
          <div className="flex gap-3 items-end">
            <div className="flex-1">
              <label className="text-sm font-medium mb-1 block">Log Today's Weight</label>
              <Input
                type="number"
                placeholder="Enter weight (lbs)"
                value={newWeight}
                onChange={(e) => setNewWeight(e.target.value)}
                step="0.1"
              />
            </div>
            <Button variant="hero" onClick={logWeight} className="gap-2">
              <Plus className="w-4 h-4" />
              Log Weight
            </Button>
          </div>
        </motion.div>

        {/* Stats cards */}
        <div className="grid md:grid-cols-4 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingDown className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">Weight Change</span>
            </div>
            <div className="text-3xl font-bold">
              {weightLost > 0 ? `-${weightLost.toFixed(1)}` : weightLost.toFixed(1)} lbs
            </div>
            <div className={`text-sm ${weightLost > 0 ? 'text-primary' : 'text-muted-foreground'}`}>
              {weightLost > 0 ? '↓' : '↑'} Since starting
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <Target className="w-5 h-5 text-accent" />
              <span className="text-sm text-muted-foreground">Current Weight</span>
            </div>
            <div className="text-3xl font-bold">{currentWeight || '--'} lbs</div>
            <div className="text-sm text-muted-foreground">Latest logged</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-5 h-5 text-protein" />
              <span className="text-sm text-muted-foreground">Days Tracked</span>
            </div>
            <div className="text-3xl font-bold">{weightData.length}</div>
            <div className="text-sm text-muted-foreground">Keep it up!</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-carbs" />
              <span className="text-sm text-muted-foreground">Avg Daily Cal</span>
            </div>
            <div className="text-3xl font-bold">{avgCalories.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground">This week</div>
          </motion.div>
        </div>

        {/* Weight chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h2 className="font-display font-semibold text-lg mb-4">Weight Progress</h2>
          {weightData.length > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weightData}>
                  <defs>
                    <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(142, 76%, 45%)" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'hsl(var(--card))', 
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="hsl(142, 76%, 45%)" 
                    strokeWidth={2}
                    fill="url(#weightGradient)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              No weight data yet. Start logging your weight above!
            </div>
          )}
        </motion.div>

        {/* Calorie chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h2 className="font-display font-semibold text-lg mb-4">Weekly Calories</h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={calorieData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'hsl(var(--card))', 
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="calories" 
                  stroke="hsl(25, 95%, 53%)" 
                  strokeWidth={2}
                  dot={{ fill: 'hsl(25, 95%, 53%)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="goal" 
                  stroke="hsl(var(--muted-foreground))" 
                  strokeWidth={1}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
