import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";

export type PlanType = "free" | "pro" | "annual";

interface UserPlan {
  plan: PlanType;
  ai_scans_used: number;
  ai_scans_limit: number;
}

const PLAN_LIMITS: Record<PlanType, number> = {
  free: 1,
  pro: 10,
  annual: 999, // essentially unlimited
};

const PLAN_FEATURES: Record<PlanType, string[]> = {
  free: ["basic_search", "calorie_tracking", "water_tracking"],
  pro: ["basic_search", "calorie_tracking", "water_tracking", "full_search", "macro_tracking", "exercise_logging", "weight_tracking", "progress_charts", "custom_goals"],
  annual: ["basic_search", "calorie_tracking", "water_tracking", "full_search", "macro_tracking", "exercise_logging", "weight_tracking", "progress_charts", "custom_goals", "priority_ai", "advanced_analytics", "export_data", "priority_support", "early_access"],
};

export function useUserPlan() {
  const { user } = useAuth();
  const [userPlan, setUserPlan] = useState<UserPlan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { setLoading(false); return; }

    supabase
      .from("user_plans")
      .select("plan, ai_scans_used, ai_scans_limit")
      .eq("user_id", user.id)
      .single()
      .then(({ data }) => {
        if (data) {
          setUserPlan(data as UserPlan);
        }
        setLoading(false);
      });
  }, [user]);

  const canUseScan = () => {
    if (!userPlan) return false;
    return userPlan.ai_scans_used < userPlan.ai_scans_limit;
  };

  const hasFeature = (feature: string) => {
    if (!userPlan) return false;
    return PLAN_FEATURES[userPlan.plan]?.includes(feature) ?? false;
  };

  const incrementScanUsage = async () => {
    if (!user || !userPlan) return;
    const newCount = userPlan.ai_scans_used + 1;
    await supabase
      .from("user_plans")
      .update({ ai_scans_used: newCount })
      .eq("user_id", user.id);
    setUserPlan({ ...userPlan, ai_scans_used: newCount });
  };

  const updatePlan = async (plan: PlanType) => {
    if (!user) return;
    const limit = PLAN_LIMITS[plan];
    await supabase
      .from("user_plans")
      .update({ plan, ai_scans_limit: limit, ai_scans_used: 0 })
      .eq("user_id", user.id);
    setUserPlan({ plan, ai_scans_used: 0, ai_scans_limit: limit });
  };

  return { userPlan, loading, canUseScan, hasFeature, incrementScanUsage, updatePlan };
}
