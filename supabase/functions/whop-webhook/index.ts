import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

const PLAN_LIMITS: Record<string, number> = {
  pro: 10,
  annual: 999,
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const WHOP_API_KEY = Deno.env.get("WHOP_API_KEY");
    if (!WHOP_API_KEY) {
      throw new Error("WHOP_API_KEY not configured");
    }

    const body = await req.json();
    const { action, data } = body;

    console.log("Whop webhook received:", action, JSON.stringify(data));

    // Handle membership events
    if (!["membership.went_valid", "membership.went_invalid", "payment.succeeded"].includes(action)) {
      return new Response(JSON.stringify({ received: true }), {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!
    );

    const metadata = data?.metadata || {};
    const userId = metadata.user_id;
    const planType = metadata.plan_type;

    if (!userId) {
      console.error("No user_id in webhook metadata");
      return new Response(JSON.stringify({ error: "Missing user_id" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    if (action === "membership.went_valid" || action === "payment.succeeded") {
      const plan = planType || "pro";
      const limit = PLAN_LIMITS[plan] || 10;

      const { error } = await supabase
        .from("user_plans")
        .update({
          plan,
          ai_scans_limit: limit,
          ai_scans_used: 0,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", userId);

      if (error) {
        console.error("Failed to update user plan:", error);
        throw new Error("Database update failed");
      }

      console.log(`User ${userId} upgraded to ${plan}`);
    } else if (action === "membership.went_invalid") {
      const { error } = await supabase
        .from("user_plans")
        .update({
          plan: "free",
          ai_scans_limit: 1,
          ai_scans_used: 0,
          updated_at: new Date().toISOString(),
        })
        .eq("user_id", userId);

      if (error) {
        console.error("Failed to downgrade user plan:", error);
        throw new Error("Database update failed");
      }

      console.log(`User ${userId} downgraded to free`);
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Webhook error:", error);
    const msg = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
