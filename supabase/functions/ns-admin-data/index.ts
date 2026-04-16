import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-admin-password, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "nsmaan$@123";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const adminPassword = req.headers.get("x-admin-password");
    const url = new URL(req.url);
    const action = url.searchParams.get("action");

    if (adminPassword !== ADMIN_PASSWORD) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const adminClient = createClient(supabaseUrl, serviceRoleKey);

    if (action === "delete_user") {
      const body = await req.json();
      const { userId } = body;
      if (!userId) throw new Error("userId required");
      const { error } = await adminClient.auth.admin.deleteUser(userId);
      if (error) throw error;
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "update_plan") {
      const body = await req.json();
      const { userId, plan, ai_scans_limit } = body;
      if (!userId || !plan) throw new Error("userId and plan required");
      const { error } = await adminClient
        .from("user_plans")
        .update({ plan, ai_scans_limit, updated_at: new Date().toISOString() })
        .eq("user_id", userId);
      if (error) throw error;
      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fetch all data
    const [
      { data: authUsers },
      { data: profiles },
      { data: foodLogs },
      { data: waterIntake },
      { data: exerciseEntries },
      { data: weightLogs },
      { data: userPlans },
    ] = await Promise.all([
      adminClient.auth.admin.listUsers({ perPage: 1000 }),
      adminClient.from("profiles").select("*"),
      adminClient.from("food_logs").select("*").order("created_at", { ascending: false }).limit(500),
      adminClient.from("water_intake").select("*").order("created_at", { ascending: false }).limit(500),
      adminClient.from("exercise_entries").select("*").order("created_at", { ascending: false }).limit(500),
      adminClient.from("weight_logs").select("*").order("created_at", { ascending: false }).limit(500),
      adminClient.from("user_plans").select("*"),
    ]);

    const users = (authUsers?.users || []).map((u: any) => ({
      id: u.id,
      email: u.email,
      created_at: u.created_at,
      last_sign_in_at: u.last_sign_in_at,
      email_confirmed_at: u.email_confirmed_at,
    }));

    return new Response(
      JSON.stringify({ users, profiles, foodLogs, waterIntake, exerciseEntries, weightLogs, userPlans }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
