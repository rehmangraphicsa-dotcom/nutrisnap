import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import {
  Users, UtensilsCrossed, Droplets, Dumbbell, TrendingUp,
  Trash2, Shield, Search, BarChart3, Activity, Crown,
  RefreshCw, Lock, LogOut, Eye, EyeOff, Settings,
  ChevronDown, Zap, Star, Award
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "nsmaan$@123";

interface AdminData {
  users: any[];
  profiles: any[];
  foodLogs: any[];
  waterIntake: any[];
  exerciseEntries: any[];
  weightLogs: any[];
  userPlans: any[];
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.06, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function NsAdmin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem("ns-admin-auth");
    if (saved === "true") {
      setAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (authenticated) fetchData();
  }, [authenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      sessionStorage.setItem("ns-admin-auth", "true");
      setLoginError("");
    } else {
      setLoginError("Invalid username or password");
    }
  };

  const handleLogout = () => {
    setAuthenticated(false);
    sessionStorage.removeItem("ns-admin-auth");
    setData(null);
  };

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ns-admin-data`,
        {
          headers: {
            "Content-Type": "application/json",
            "x-admin-password": ADMIN_PASSWORD,
          },
        }
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setData(json);
    } catch (err: any) {
      toast.error("Failed to load data: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
    toast.success("Data refreshed");
  };

  const deleteUser = async (userId: string, email: string) => {
    if (!confirm(`Delete user ${email}? This cannot be undone.`)) return;
    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ns-admin-data?action=delete_user`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-password": ADMIN_PASSWORD,
          },
          body: JSON.stringify({ userId }),
        }
      );
      if (!res.ok) throw new Error("Failed");
      toast.success(`User ${email} deleted`);
      fetchData();
    } catch (err: any) {
      toast.error("Failed to delete user: " + err.message);
    }
  };

  const updateUserPlan = async (userId: string, plan: string) => {
    const limits: Record<string, number> = { free: 1, pro: 10, annual: 999 };
    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/ns-admin-data?action=update_plan`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-password": ADMIN_PASSWORD,
          },
          body: JSON.stringify({ userId, plan, ai_scans_limit: limits[plan] || 1 }),
        }
      );
      if (!res.ok) throw new Error("Failed");
      toast.success("Plan updated");
      fetchData();
    } catch (err: any) {
      toast.error("Failed to update plan: " + err.message);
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

  const getProfile = (userId: string) => data?.profiles?.find((p: any) => p.id === userId);
  const getUserPlan = (userId: string) => data?.userPlans?.find((p: any) => p.user_id === userId);

  const stats = useMemo(() => {
    if (!data) return null;
    const today = new Date().toISOString().split("T")[0];
    const todayUsers = data.users.filter((u: any) => u.created_at?.startsWith(today)).length;
    const planCounts = { free: 0, pro: 0, annual: 0 };
    data.userPlans?.forEach((p: any) => {
      if (p.plan in planCounts) planCounts[p.plan as keyof typeof planCounts]++;
    });
    return {
      totalUsers: data.users.length,
      newToday: todayUsers,
      totalFoodLogs: data.foodLogs.length,
      totalWaterLogs: data.waterIntake.length,
      totalExerciseLogs: data.exerciseEntries.length,
      totalWeightLogs: data.weightLogs.length,
      planCounts,
    };
  }, [data]);

  // LOGIN SCREEN
  if (!authenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative w-full max-w-md"
        >
          <div className="bg-slate-900/80 backdrop-blur-2xl border border-slate-700/50 rounded-3xl p-8 shadow-2xl shadow-black/50">
            <div className="text-center mb-8">
              <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center mb-4 shadow-xl shadow-emerald-500/20">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">NutriSnap Admin</h1>
              <p className="text-slate-400 text-sm mt-1">Enter your credentials to continue</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Username</label>
                <Input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500 rounded-xl h-12 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Password</label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter password"
                    className="bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500 rounded-xl h-12 pr-12 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                  </button>
                </div>
              </div>

              {loginError && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-sm text-center bg-red-500/10 border border-red-500/20 rounded-xl py-2"
                >
                  {loginError}
                </motion.p>
              )}

              <Button
                type="submit"
                className="w-full h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-semibold text-base shadow-lg shadow-emerald-500/20"
              >
                <Lock className="h-4 w-4 mr-2" />
                Sign In
              </Button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // LOADING
  if (loading && !data) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <Skeleton className="h-16 w-80 rounded-2xl bg-slate-800" />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-32 rounded-2xl bg-slate-800" />
            ))}
          </div>
          <Skeleton className="h-[500px] rounded-2xl bg-slate-800" />
        </div>
      </div>
    );
  }

  // DASHBOARD
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <div className="border-b border-slate-800/60 bg-slate-900/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Crown className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">NutriSnap Admin</h1>
              <p className="text-xs text-slate-500">Management Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={refreshing}
              className="rounded-xl gap-2 border-slate-700 bg-slate-800/50 text-slate-300 hover:bg-slate-700 hover:text-white"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              className="rounded-xl gap-2 border-red-500/30 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Stats */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Total Users", value: stats.totalUsers, icon: Users, gradient: "from-blue-500 to-blue-600", glow: "shadow-blue-500/20" },
              { label: "New Today", value: stats.newToday, icon: TrendingUp, gradient: "from-emerald-500 to-emerald-600", glow: "shadow-emerald-500/20" },
              { label: "Food Logs", value: stats.totalFoodLogs, icon: UtensilsCrossed, gradient: "from-orange-500 to-amber-500", glow: "shadow-orange-500/20" },
              { label: "Water Logs", value: stats.totalWaterLogs, icon: Droplets, gradient: "from-cyan-500 to-sky-500", glow: "shadow-cyan-500/20" },
              { label: "Exercises", value: stats.totalExerciseLogs, icon: Dumbbell, gradient: "from-violet-500 to-purple-600", glow: "shadow-violet-500/20" },
              { label: "Weight Logs", value: stats.totalWeightLogs, icon: Activity, gradient: "from-pink-500 to-rose-500", glow: "shadow-pink-500/20" },
            ].map((stat, i) => (
              <motion.div key={i} custom={i} initial="hidden" animate="visible" variants={fadeUp}>
                <Card className={`bg-slate-900/60 border-slate-800/60 hover:border-slate-700/60 transition-all duration-300 overflow-hidden group shadow-lg ${stat.glow}`}>
                  <CardContent className="p-5">
                    <div className={`h-9 w-9 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                      <stat.icon className="h-4 w-4 text-white" />
                    </div>
                    <p className="text-2xl font-extrabold tracking-tight">{stat.value}</p>
                    <p className="text-xs text-slate-500 font-medium mt-0.5">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        {/* Plan Distribution */}
        {stats && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <Card className="bg-slate-900/60 border-slate-800/60">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                  <Award className="h-4 w-4 text-emerald-500" /> Plan Distribution
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Free", count: stats.planCounts.free, color: "bg-slate-500", text: "text-slate-400" },
                    { label: "Pro", count: stats.planCounts.pro, color: "bg-emerald-500", text: "text-emerald-400" },
                    { label: "Annual", count: stats.planCounts.annual, color: "bg-amber-500", text: "text-amber-400" },
                  ].map((p) => (
                    <div key={p.label} className="flex items-center gap-3 bg-slate-800/40 rounded-xl p-4">
                      <div className={`h-3 w-3 rounded-full ${p.color}`} />
                      <div>
                        <p className={`text-lg font-bold ${p.text}`}>{p.count}</p>
                        <p className="text-xs text-slate-500">{p.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}

        {/* Main Tabs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <Tabs defaultValue="users" className="space-y-6">
            <TabsList className="bg-slate-800/50 border border-slate-700/40 p-1 rounded-2xl w-fit">
              <TabsTrigger value="users" className="rounded-xl px-5 text-sm font-medium data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400 gap-2">
                <Users className="h-4 w-4" /> Users
              </TabsTrigger>
              <TabsTrigger value="food" className="rounded-xl px-5 text-sm font-medium data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400 gap-2">
                <UtensilsCrossed className="h-4 w-4" /> Food
              </TabsTrigger>
              <TabsTrigger value="activity" className="rounded-xl px-5 text-sm font-medium data-[state=active]:bg-slate-700 data-[state=active]:text-white text-slate-400 gap-2">
                <Activity className="h-4 w-4" /> Activity
              </TabsTrigger>
            </TabsList>

            {/* Users Tab */}
            <TabsContent value="users">
              <Card className="bg-slate-900/60 border-slate-800/60 rounded-2xl overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Users className="h-4 w-4 text-blue-400" />
                      </div>
                      <CardTitle className="text-base font-semibold text-slate-200">All Users</CardTitle>
                      <Badge className="bg-slate-700 text-slate-300 rounded-lg text-xs">{filteredUsers.length}</Badge>
                    </div>
                    <div className="relative w-72">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500" />
                      <Input
                        placeholder="Search by email or ID..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9 rounded-xl border-slate-700 bg-slate-800/50 text-white placeholder:text-slate-500"
                      />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-auto max-h-[520px]">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-slate-800">
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500 pl-6">Email</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Name</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Plan</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Scans Used</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Joined</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Last Active</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500 pr-6">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredUsers.map((u: any) => {
                          const profile = getProfile(u.id);
                          const plan = getUserPlan(u.id);
                          return (
                            <TableRow key={u.id} className="group border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                              <TableCell className="pl-6">
                                <div className="flex items-center gap-3">
                                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-500/5 flex items-center justify-center text-xs font-bold text-emerald-400 uppercase">
                                    {u.email?.[0] || "?"}
                                  </div>
                                  <span className="font-medium text-sm text-slate-200">{u.email}</span>
                                </div>
                              </TableCell>
                              <TableCell className="text-sm text-slate-400">{profile?.full_name || "—"}</TableCell>
                              <TableCell>
                                <Select
                                  value={plan?.plan || "free"}
                                  onValueChange={(val) => updateUserPlan(u.id, val)}
                                >
                                  <SelectTrigger className="w-24 h-8 rounded-lg border-slate-700 bg-slate-800/50 text-xs text-slate-300">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="bg-slate-800 border-slate-700">
                                    <SelectItem value="free" className="text-slate-300">Free</SelectItem>
                                    <SelectItem value="pro" className="text-slate-300">Pro</SelectItem>
                                    <SelectItem value="annual" className="text-slate-300">Annual</SelectItem>
                                  </SelectContent>
                                </Select>
                              </TableCell>
                              <TableCell className="text-sm text-slate-400">
                                {plan ? `${plan.ai_scans_used}/${plan.ai_scans_limit}` : "—"}
                              </TableCell>
                              <TableCell className="text-sm text-slate-400">
                                {u.created_at ? format(new Date(u.created_at), "MMM d, yyyy") : "—"}
                              </TableCell>
                              <TableCell className="text-sm text-slate-400">
                                {u.last_sign_in_at ? format(new Date(u.last_sign_in_at), "MMM d, HH:mm") : "Never"}
                              </TableCell>
                              <TableCell className="pr-6">
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  className="text-red-400/60 hover:text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                  onClick={() => deleteUser(u.id, u.email)}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          );
                        })}
                        {filteredUsers.length === 0 && (
                          <TableRow>
                            <TableCell colSpan={7} className="text-center py-12 text-slate-500">No users found</TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Food Tab */}
            <TabsContent value="food">
              <Card className="bg-slate-900/60 border-slate-800/60 rounded-2xl overflow-hidden">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                      <UtensilsCrossed className="h-4 w-4 text-orange-400" />
                    </div>
                    <CardTitle className="text-base font-semibold text-slate-200">Recent Food Logs</CardTitle>
                    <Badge className="bg-slate-700 text-slate-300 rounded-lg text-xs">{data?.foodLogs?.length || 0}</Badge>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="overflow-auto max-h-[520px]">
                    <Table>
                      <TableHeader>
                        <TableRow className="hover:bg-transparent border-slate-800">
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500 pl-6">User</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Food</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Calories</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Protein</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Carbs</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Fat</TableHead>
                          <TableHead className="text-xs font-semibold uppercase tracking-wider text-slate-500">Date</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {data?.foodLogs?.slice(0, 100).map((log: any) => {
                          const user = data.users.find((u: any) => u.id === log.user_id);
                          return (
                            <TableRow key={log.id} className="border-slate-800/50 hover:bg-slate-800/30">
                              <TableCell className="pl-6 text-sm text-slate-400">{user?.email?.split("@")[0] || "—"}</TableCell>
                              <TableCell className="text-sm text-slate-200 font-medium">{log.name}</TableCell>
                              <TableCell className="text-sm text-orange-400 font-semibold">{log.calories}</TableCell>
                              <TableCell className="text-sm text-slate-400">{log.protein || 0}g</TableCell>
                              <TableCell className="text-sm text-slate-400">{log.carbs || 0}g</TableCell>
                              <TableCell className="text-sm text-slate-400">{log.fat || 0}g</TableCell>
                              <TableCell className="text-sm text-slate-500">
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
                {/* Water */}
                <Card className="bg-slate-900/60 border-slate-800/60 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                        <Droplets className="h-4 w-4 text-cyan-400" />
                      </div>
                      <CardTitle className="text-base font-semibold text-slate-200">Water Intake</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-auto max-h-[400px]">
                      <Table>
                        <TableHeader>
                          <TableRow className="hover:bg-transparent border-slate-800">
                            <TableHead className="text-xs font-semibold uppercase text-slate-500 pl-6">User</TableHead>
                            <TableHead className="text-xs font-semibold uppercase text-slate-500">Glasses</TableHead>
                            <TableHead className="text-xs font-semibold uppercase text-slate-500">Date</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {data?.waterIntake?.slice(0, 50).map((w: any) => {
                            const user = data.users.find((u: any) => u.id === w.user_id);
                            return (
                              <TableRow key={w.id} className="border-slate-800/50 hover:bg-slate-800/30">
                                <TableCell className="pl-6 text-sm text-slate-400">{user?.email?.split("@")[0] || "—"}</TableCell>
                                <TableCell className="text-sm text-cyan-400 font-semibold">{w.glasses}</TableCell>
                                <TableCell className="text-sm text-slate-500">
                                  {w.logged_at ? format(new Date(w.logged_at), "MMM d") : "—"}
                                </TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
                  </CardContent>
                </Card>

                {/* Exercise */}
                <Card className="bg-slate-900/60 border-slate-800/60 rounded-2xl overflow-hidden">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                        <Dumbbell className="h-4 w-4 text-violet-400" />
                      </div>
                      <CardTitle className="text-base font-semibold text-slate-200">Exercise Entries</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-auto max-h-[400px]">
                      <Table>
                        <TableHeader>
                          <TableRow className="hover:bg-transparent border-slate-800">
                            <TableHead className="text-xs font-semibold uppercase text-slate-500 pl-6">User</TableHead>
                            <TableHead className="text-xs font-semibold uppercase text-slate-500">Exercise</TableHead>
                            <TableHead className="text-xs font-semibold uppercase text-slate-500">Duration</TableHead>
                            <TableHead className="text-xs font-semibold uppercase text-slate-500">Calories</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {data?.exerciseEntries?.slice(0, 50).map((e: any) => {
                            const user = data.users.find((u: any) => u.id === e.user_id);
                            return (
                              <TableRow key={e.id} className="border-slate-800/50 hover:bg-slate-800/30">
                                <TableCell className="pl-6 text-sm text-slate-400">{user?.email?.split("@")[0] || "—"}</TableCell>
                                <TableCell className="text-sm text-slate-200 font-medium">{e.name}</TableCell>
                                <TableCell className="text-sm text-slate-400">{e.duration_minutes}m</TableCell>
                                <TableCell className="text-sm text-violet-400 font-semibold">{e.calories_burned || 0}</TableCell>
                              </TableRow>
                            );
                          })}
                        </TableBody>
                      </Table>
                    </div>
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
