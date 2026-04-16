import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import {
  Users, UtensilsCrossed, Droplets, Dumbbell, TrendingUp,
  Trash2, Shield, ArrowLeft, Search, BarChart3, Activity,
  Crown, RefreshCw, ChevronRight, Zap, Eye
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";

const ADMIN_EMAIL = "nutrisnapadmin@gmail.com";

interface AdminData {
  users: any[];
  profiles: any[];
  foodLogs: any[];
  waterIntake: any[];
  exerciseEntries: any[];
  weightLogs: any[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function AdminPanel() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (!authLoading && (!user || user.email?.toLowerCase() !== ADMIN_EMAIL)) {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user?.email?.toLowerCase() === ADMIN_EMAIL) {
      fetchAdminData();
    }
  }, [user]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const { data: session } = await supabase.auth.getSession();
      const response = await supabase.functions.invoke("admin-data", {
        headers: { Authorization: `Bearer ${session.session?.access_token}` },
      });
      if (response.error) throw response.error;
      setData(response.data);
    } catch (err: any) {
      toast.error("Failed to load admin data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchAdminData();
    setRefreshing(false);
    toast.success("Data refreshed");
  };

  const deleteUser = async (userId: string, email: string) => {
    if (!confirm(`Delete user ${email}? This cannot be undone.`)) return;
    try {
      const { data: session } = await supabase.auth.getSession();
      await supabase.functions.invoke("admin-data?action=delete_user", {
        headers: { Authorization: `Bearer ${session.session?.access_token}` },
        body: { userId },
      });
      toast.success(`User ${email} deleted`);
      fetchAdminData();
    } catch (err: any) {
      toast.error("Failed to delete user: " + err.message);
    }
  };

  const filteredUsers = useMemo(() => {
    if (!data?.users) return [];
    if (!searchQuery) return data.users;
    const q = searchQuery.toLowerCase();
    return data.users.filter(
      (u: any) => u.email?.toLowerCase().includes(q) || u.id?.toLowerCase().includes(q)
    );
  }, [data?.users, searchQuery]);

  const getProfile = (userId: string) =>
    data?.profiles?.find((p: any) => p.id === userId);

  const stats = useMemo(() => {
    if (!data) return null;
    const today = new Date().toISOString().split("T")[0];
    const todayUsers = data.users.filter(
      (u: any) => u.created_at?.startsWith(today)
    ).length;
    return {
      totalUsers: data.users.length,
      newToday: todayUsers,
      totalFoodLogs: data.foodLogs.length,
      totalWaterLogs: data.waterIntake.length,
      totalExerciseLogs: data.exerciseEntries.length,
      totalWeightLogs: data.weightLogs.length,
    };
  }, [data]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Skeleton className="h-16 w-80 rounded-2xl" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl" />
            ))}
          </div>
          <Skeleton className="h-[500px] rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      {/* Premium Header */}
      <div className="border-b border-border/40 bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/")}
              className="rounded-xl hover:bg-muted/80"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center shadow-lg shadow-primary/20">
                <Crown className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground tracking-tight">Admin Console</h1>
                <p className="text-xs text-muted-foreground">NutriSnap Management</p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              className="rounded-xl gap-2 border-border/50"
              disabled={refreshing}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Badge className="bg-primary/10 text-primary border-primary/20 px-3 py-1.5 rounded-xl font-medium text-xs">
              {user?.email}
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Total Users", value: stats.totalUsers, icon: Users, gradient: "from-blue-500 to-blue-600", bg: "bg-blue-500/8", text: "text-blue-600" },
              { label: "New Today", value: stats.newToday, icon: TrendingUp, gradient: "from-emerald-500 to-emerald-600", bg: "bg-emerald-500/8", text: "text-emerald-600" },
              { label: "Food Logs", value: stats.totalFoodLogs, icon: UtensilsCrossed, gradient: "from-orange-500 to-amber-500", bg: "bg-orange-500/8", text: "text-orange-600" },
              { label: "Water Logs", value: stats.totalWaterLogs, icon: Droplets, gradient: "from-cyan-500 to-sky-500", bg: "bg-cyan-500/8", text: "text-cyan-600" },
              { label: "Exercises", value: stats.totalExerciseLogs, icon: Dumbbell, gradient: "from-violet-500 to-purple-600", bg: "bg-violet-500/8", text: "text-violet-600" },
              { label: "Weight Logs", value: stats.totalWeightLogs, icon: Activity, gradient: "from-pink-500 to-rose-500", bg: "bg-pink-500/8", text: "text-pink-600" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={fadeUp}
              >
                <Card className="border-border/30 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group cursor-default">
                  <CardContent className="p-5 relative">
                    <div className={`absolute -top-6 -right-6 h-20 w-20 rounded-full ${stat.bg} blur-2xl opacity-60 group-hover:opacity-100 transition-opacity`} />
                    <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                      <stat.icon className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-2xl font-extrabold text-foreground tracking-tight">{stat.value}</p>
                    <p className="text-xs text-muted-foreground font-medium mt-0.5">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Main Tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.5 }}>
          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="bg-muted/50 backdrop-blur-sm p-1 rounded-2xl border border-border/30 w-fit">
              <TabsTrigger value="users" className="rounded-xl px-5 data-[state=active]:bg-card data-[state=active]:shadow-sm gap-2 text-sm font-medium">
                <Users className="h-4 w-4" /> Users
              </TabsTrigger>
              <TabsTrigger value="food" className="rounded-xl px-5 data-[state=active]:bg-card data-[state=active]:shadow-sm gap-2 text-sm font-medium">
                <UtensilsCrossed className="h-4 w-4" /> Food
              </TabsTrigger>
              <TabsTrigger value="activity" className="rounded-xl px-5 data-[state=active]:bg-card data-[state=active]:shadow-sm gap-2 text-sm font-medium">
                <Activity className="h-4 w-4" /> Activity
              </TabsTrigger>
              <TabsTrigger value="stats" className="rounded-xl px-5 data-[state=active]:bg-card data-[state=active]:shadow-sm gap-2 text-sm font-medium">
                <BarChart3 className="h-4 w-4" /> Analytics
              </TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="border-border/30 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="pb-4 bg-gradient-to-r from-muted/30 to-transparent">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-600" />
                      </div>
                      <CardTitle className="text-base font-semibold">All Users</CardTitle>
                      <Badge variant="secondary" className="rounded-lg text-xs">{filteredUsers.length}</Badge>
                    </div>
                    <div className="relative w-72">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="Search by email or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 rounded-xl border-border/50 bg-background/80"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-auto max-h-[520px]">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-border/30">
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pl-6">Email</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Name</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Goal</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Joined</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Last Active</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pr-6">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.map((u: any) => {
                          const profile = getProfile(u.id);
                          return (
                            <TableRow key={u.id} className="group border-border/20 hover:bg-muted/30 transition-colors">
                              <TableCell className="pl-6">
                                <div className="flex items-center gap-3">
                                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-xs font-bold text-primary uppercase">
                                    {u.email?.[0] || "?"}
                                  </div>
                                  <span className="font-medium text-sm">{u.email}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground">{profile?.full_name || "—"}</TableCell>
                              <TableCell>
                                <Badge
                                  className={`text-xs capitalize rounded-lg font-medium ${
                                    profile?.goal === "lose"
                                      ? "bg-red-500/10 text-red-600 border-red-200"
                                      : profile?.goal === "gain"
                                      ? "bg-blue-500/10 text-blue-600 border-blue-200"
                                      : "bg-emerald-500/10 text-emerald-600 border-emerald-200"
                                  }`}
                                  variant="outline"
                                >
                                  {profile?.goal || "—"}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground">
                                {u.created_at ? format(new Date(u.created_at), "MMM d, yyyy") : "—"}
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground">
                                {u.last_sign_in_at ? format(new Date(u.last_sign_in_at), "MMM d, HH:mm") : "Never"}
                              </TableCell>
                              <TableCell className="pr-6">
                                {u.email?.toLowerCase() !== ADMIN_EMAIL && (
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    className="text-destructive/60 hover:text-destructive hover:bg-destructive/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                    onClick={() => deleteUser(u.id, u.email)}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                )}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                        {filteredUsers.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={6} className="text-center py-12 text-muted-foreground">
                              No users found
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Food Logs Tab */}
            <TabsContent value="food">
              <Card className="border-border/30 shadow-sm rounded-2xl overflow-hidden">
                <CardHeader className="bg-gradient-to-r from-orange-500/5 to-transparent">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                      <UtensilsCrossed className="h-4 w-4 text-orange-600" />
                    </div>
                    <CardTitle className="text-base font-semibold">Recent Food Logs</CardTitle>
                    <Badge variant="secondary" className="rounded-lg text-xs">{data?.foodLogs?.length || 0}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-auto max-h-[520px]">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-border/30">
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pl-6">User</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Food</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Calories</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Protein</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Carbs</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Fat</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Meal</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pr-6">Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data?.foodLogs?.map((log: any) => {
                          const userEmail = data.users.find((u: any) => u.id === log.user_id)?.email;
                          return (
                            <TableRow key={log.id} className="border-border/20 hover:bg-muted/30 transition-colors">
                              <TableCell className="text-sm pl-6">{userEmail?.split("@")[0] || log.user_id.slice(0, 8)}</TableCell>
                              <TableCell className="font-medium text-sm">{log.name}</TableCell>
                              <TableCell>
                                <span className="text-sm font-semibold text-orange-600">{log.calories}</span>
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground">{log.protein || 0}g</TableCell>
                              <TableCell className="text-sm text-muted-foreground">{log.carbs || 0}g</TableCell>
                              <TableCell className="text-sm text-muted-foreground">{log.fat || 0}g</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="text-xs capitalize rounded-lg border-border/50">{log.meal_type}</Badge>
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground pr-6">
                                {log.logged_at ? format(new Date(log.logged_at), "MMM d") : "—"}
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Activity Tab */}
            <TabsContent value="activity">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border/30 shadow-sm rounded-2xl overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-cyan-500/5 to-transparent">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                        <Droplets className="h-4 w-4 text-cyan-600" />
                      </div>
                      <CardTitle className="text-base font-semibold">Water Intake</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-auto max-h-[360px]">
                      <Table>
                        <TableHeader>
                          <TableRow className="hover:bg-transparent border-border/30">
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pl-6">User</TableHead>
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Glasses</TableHead>
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pr-6">Date</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {data?.waterIntake?.slice(0, 50).map((w: any) => (
                            <TableRow key={w.id} className="border-border/20 hover:bg-muted/30 transition-colors">
                              <TableCell className="text-sm pl-6">
                                {data.users.find((u: any) => u.id === w.user_id)?.email?.split("@")[0] || "—"}
                              </TableCell>
                              <TableCell>
                                <span className="text-sm font-semibold text-cyan-600">{w.glasses} 💧</span>
                              </TableCell>
                              <TableCell className="text-sm text-muted-foreground pr-6">
                                {w.logged_at ? format(new Date(w.logged_at), "MMM d") : "—"}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-border/30 shadow-sm rounded-2xl overflow-hidden">
                  <CardHeader className="bg-gradient-to-r from-violet-500/5 to-transparent">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                        <Dumbbell className="h-4 w-4 text-violet-600" />
                      </div>
                      <CardTitle className="text-base font-semibold">Exercises</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-auto max-h-[360px]">
                      <Table>
                        <TableHeader>
                          <TableRow className="hover:bg-transparent border-border/30">
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pl-6">User</TableHead>
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Exercise</TableHead>
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70">Duration</TableHead>
                            <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground/70 pr-6">Calories</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {data?.exerciseEntries?.slice(0, 50).map((e: any) => (
                            <TableRow key={e.id} className="border-border/20 hover:bg-muted/30 transition-colors">
                              <TableCell className="text-sm pl-6">
                                {data.users.find((u: any) => u.id === e.user_id)?.email?.split("@")[0] || "—"}
                              </TableCell>
                              <TableCell className="font-medium text-sm">{e.name}</TableCell>
                              <TableCell className="text-sm text-muted-foreground">{e.duration_minutes}m</TableCell>
                              <TableCell className="text-sm font-semibold text-violet-600 pr-6">{e.calories_burned}</TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="stats">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border/30 shadow-sm rounded-2xl">
                  <CardHeader className="bg-gradient-to-r from-primary/5 to-transparent">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                        <BarChart3 className="h-4 w-4 text-primary" />
                      </div>
                      <CardTitle className="text-base font-semibold">User Goals Distribution</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-5 pt-2">
                    {[
                      { goal: "lose", label: "Lose Weight", color: "bg-red-500", textColor: "text-red-600" },
                      { goal: "maintain", label: "Maintain Weight", color: "bg-emerald-500", textColor: "text-emerald-600" },
                      { goal: "gain", label: "Gain Weight", color: "bg-blue-500", textColor: "text-blue-600" },
                    ].map(({ goal, label, color, textColor }) => {
                      const count = data?.profiles?.filter((p: any) => p.goal === goal).length || 0;
                      const total = data?.profiles?.length || 1;
                      const pct = Math.round((count / total) * 100);
                      return (
                        <div key={goal}>
                          <div className="flex justify-between text-sm mb-2">
                            <span className="font-medium text-foreground">{label}</span>
                            <span className={`font-bold ${textColor}`}>{count} ({pct}%)</span>
                          </div>
                          <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                            <motion.div
                              className={`h-full ${color} rounded-full`}
                              initial={{ width: 0 }}
                              animate={{ width: `${pct}%` }}
                              transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <Card className="border-border/30 shadow-sm rounded-2xl">
                  <CardHeader className="bg-gradient-to-r from-emerald-500/5 to-transparent">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                        <Zap className="h-4 w-4 text-emerald-600" />
                      </div>
                      <CardTitle className="text-base font-semibold">Onboarding Status</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-2">
                    {(() => {
                      const completed = data?.profiles?.filter((p: any) => p.onboarding_completed).length || 0;
                      const total = data?.profiles?.length || 0;
                      const pending = total - completed;
                      const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                      return (
                        <div className="space-y-6">
                          <div className="flex items-center justify-center">
                            <div className="relative h-32 w-32">
                              <svg className="h-32 w-32 -rotate-90" viewBox="0 0 120 120">
                                <circle cx="60" cy="60" r="50" fill="none" stroke="hsl(var(--muted))" strokeWidth="10" />
                                <motion.circle
                                  cx="60" cy="60" r="50" fill="none"
                                  stroke="hsl(var(--primary))"
                                  strokeWidth="10"
                                  strokeLinecap="round"
                                  strokeDasharray={`${pct * 3.14} ${314 - pct * 3.14}`}
                                  initial={{ strokeDasharray: "0 314" }}
                                  animate={{ strokeDasharray: `${pct * 3.14} ${314 - pct * 3.14}` }}
                                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.5 }}
                                />
                              </svg>
                              <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-extrabold text-foreground">{pct}%</span>
                                <span className="text-xs text-muted-foreground">Complete</span>
                              </div>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                              <p className="text-xl font-bold text-emerald-600">{completed}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">Completed</p>
                            </div>
                            <div className="text-center p-3 rounded-xl bg-muted/50 border border-border/30">
                              <p className="text-xl font-bold text-muted-foreground">{pending}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">Pending</p>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}
