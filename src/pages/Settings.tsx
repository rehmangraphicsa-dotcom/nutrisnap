import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { User, Bell, Target, LogOut, Crown, Sparkles, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useUserPlan } from "@/hooks/useUserPlan";

interface Profile {
  full_name: string | null;
  calorie_goal: number;
  protein_goal: number;
  carbs_goal: number;
  fat_goal: number;
  water_goal: number;
}

export default function Settings() {
  const { user, signOut } = useAuth();
  const { userPlan, loading: planLoading } = useUserPlan();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<Profile>({
    full_name: "",
    calorie_goal: 2000,
    protein_goal: 150,
    carbs_goal: 250,
    fat_goal: 65,
    water_goal: 8,
  });

  useEffect(() => {
    if (user) {
      fetchProfile();
    }
  }, [user]);

  const fetchProfile = async () => {
    if (!user) return;

    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();

    if (data) {
      setProfile({
        full_name: data.full_name || "",
        calorie_goal: data.calorie_goal || 2000,
        protein_goal: data.protein_goal || 150,
        carbs_goal: data.carbs_goal || 250,
        fat_goal: data.fat_goal || 65,
        water_goal: data.water_goal || 8,
      });
    }
    setLoading(false);
  };

  const handleUpdateProfile = async () => {
    if (!user) return;
    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: profile.full_name,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update profile.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Profile updated! ✓",
        description: "Your profile has been saved.",
      });
    }
    setSaving(false);
  };

  const handleUpdateGoals = async () => {
    if (!user) return;
    setSaving(true);

    const { error } = await supabase
      .from("profiles")
      .update({
        calorie_goal: profile.calorie_goal,
        protein_goal: profile.protein_goal,
        carbs_goal: profile.carbs_goal,
        fat_goal: profile.fat_goal,
        water_goal: profile.water_goal,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id);

    if (error) {
      toast({
        title: "Error",
        description: "Failed to update goals.",
        variant: "destructive",
      });
    } else {
      toast({
        title: "Goals updated! 🎯",
        description: "Your daily goals have been saved.",
      });
    }
    setSaving(false);
  };

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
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
          <h1 className="font-display text-2xl md:text-3xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>

        {/* Profile */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <User className="w-5 h-5 text-primary" />
            <h2 className="font-display font-semibold text-lg">Profile</h2>
          </div>
          
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={profile.full_name || ""}
                  onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={user?.email || ""} disabled />
              </div>
            </div>
            <Button variant="outline" onClick={handleUpdateProfile} disabled={saving}>
              {saving ? "Saving..." : "Update Profile"}
            </Button>
          </div>
        </motion.div>

        {/* Goals */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-5 h-5 text-accent" />
            <h2 className="font-display font-semibold text-lg">Daily Goals</h2>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="calories">Calorie Goal</Label>
              <Input
                id="calories"
                type="number"
                value={profile.calorie_goal}
                onChange={(e) => setProfile({ ...profile, calorie_goal: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label htmlFor="protein">Protein Goal (g)</Label>
              <Input
                id="protein"
                type="number"
                value={profile.protein_goal}
                onChange={(e) => setProfile({ ...profile, protein_goal: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label htmlFor="carbs">Carbs Goal (g)</Label>
              <Input
                id="carbs"
                type="number"
                value={profile.carbs_goal}
                onChange={(e) => setProfile({ ...profile, carbs_goal: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label htmlFor="fat">Fat Goal (g)</Label>
              <Input
                id="fat"
                type="number"
                value={profile.fat_goal}
                onChange={(e) => setProfile({ ...profile, fat_goal: parseInt(e.target.value) || 0 })}
              />
            </div>
            <div>
              <Label htmlFor="water">Water Goal (glasses)</Label>
              <Input
                id="water"
                type="number"
                value={profile.water_goal}
                onChange={(e) => setProfile({ ...profile, water_goal: parseInt(e.target.value) || 0 })}
              />
            </div>
          </div>
          <Button variant="outline" className="mt-4" onClick={handleUpdateGoals} disabled={saving}>
            {saving ? "Saving..." : "Save Goals"}
          </Button>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="font-display font-semibold text-lg">Notifications</h2>
          </div>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Meal Reminders</div>
                <div className="text-sm text-muted-foreground">Get reminders to log your meals</div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Water Reminders</div>
                <div className="text-sm text-muted-foreground">Hourly reminders to stay hydrated</div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Weekly Progress</div>
                <div className="text-sm text-muted-foreground">Get a weekly summary email</div>
              </div>
              <Switch />
            </div>
          </div>
        </motion.div>

        {/* Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Crown className="w-5 h-5 text-yellow-500" />
            <h2 className="font-display font-semibold text-lg">Subscription</h2>
          </div>

          {planLoading ? (
            <div className="flex items-center justify-center h-20">
              <div className="animate-spin w-6 h-6 border-4 border-primary border-t-transparent rounded-full" />
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium flex items-center gap-2">
                    Current Plan
                    <Badge
                      variant={userPlan?.plan === "free" ? "secondary" : "default"}
                      className={
                        userPlan?.plan === "annual"
                          ? "bg-gradient-to-r from-yellow-500 to-amber-500 text-white border-0"
                          : userPlan?.plan === "pro"
                          ? "bg-gradient-to-r from-primary to-blue-500 text-white border-0"
                          : ""
                      }
                    >
                      {userPlan?.plan === "annual" && <Sparkles className="w-3 h-3 mr-1" />}
                      {(userPlan?.plan || "free").toUpperCase()}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1">
                    {userPlan?.plan === "free"
                      ? "Basic features with limited AI scans"
                      : userPlan?.plan === "pro"
                      ? "Full features with 10 AI scans/day"
                      : "Unlimited access with priority support"}
                  </div>
                </div>
              </div>

              {/* AI Scans Usage */}
              <div className="rounded-lg bg-muted/50 p-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">AI Scans Used Today</span>
                  <span className="font-medium">
                    {userPlan?.ai_scans_used ?? 0} / {userPlan?.ai_scans_limit ?? 1}
                  </span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-blue-500 rounded-full transition-all"
                    style={{
                      width: `${Math.min(
                        ((userPlan?.ai_scans_used ?? 0) / (userPlan?.ai_scans_limit ?? 1)) * 100,
                        100
                      )}%`,
                    }}
                  />
                </div>
              </div>

              {/* Plan Features */}
              {userPlan?.plan !== "free" && (
                <div className="space-y-1.5">
                  {[
                    "Full food search",
                    "Macro tracking",
                    "Exercise logging",
                    "Weight tracking",
                    "Progress charts",
                    ...(userPlan?.plan === "annual"
                      ? ["Priority AI", "Advanced analytics", "Export data", "Priority support"]
                      : []),
                  ].map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-3.5 h-3.5 text-green-500" />
                      {feature}
                    </div>
                  ))}
                </div>
              )}

              {userPlan?.plan === "free" ? (
                <Button
                  onClick={() => navigate("/choose-plan")}
                  className="w-full bg-gradient-to-r from-primary to-blue-500 text-white"
                >
                  <Crown className="w-4 h-4 mr-2" />
                  Upgrade Plan
                </Button>
              ) : (
                <Button
                  variant="outline"
                  onClick={() => navigate("/choose-plan")}
                  className="w-full"
                >
                  Change Plan
                </Button>
              )}
            </div>
          )}
        </motion.div>

        {/* Sign out */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Button variant="outline" className="w-full gap-2" onClick={handleSignOut}>
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
