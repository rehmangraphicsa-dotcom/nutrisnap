import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const authHeader = req.headers.get("Authorization");
    if (!authHeader?.startsWith("Bearer ")) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_ANON_KEY")!,
      { global: { headers: { Authorization: authHeader } } }
    );

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      return new Response(JSON.stringify({ error: "Unauthorized" }), {
        status: 401,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const userId = user.id;
    const email = user.email;

    const { plan } = await req.json();
    if (!plan || !["pro", "annual"].includes(plan)) {
      return new Response(JSON.stringify({ error: "Invalid plan" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const WHOP_API_KEY = Deno.env.get("WHOP_API_KEY");
    if (!WHOP_API_KEY) {
      throw new Error("WHOP_API_KEY is not configured");
    }

    const planId = plan === "pro"
      ? Deno.env.get("WHOP_PRO_PLAN_ID")
      : Deno.env.get("WHOP_ANNUAL_PLAN_ID");

    if (!planId) {
      throw new Error(`WHOP_${plan.toUpperCase()}_PLAN_ID is not configured`);
    }

    console.log(`Creating checkout for plan: ${plan}, planId: ${planId}, userId: ${userId}`);

    // Use Whop API v1 to create checkout configuration
    const whopRes = await fetch("https://api.whop.com/api/v1/checkout_configurations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${WHOP_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        plan_id: planId,
        metadata: {
          user_id: userId,
          plan_type: plan,
        },
      }),
    });

    if (!whopRes.ok) {
      const errBody = await whopRes.text();
      console.error(`Whop API error [${whopRes.status}]: ${errBody}`);
      
      return new Response(
        JSON.stringify({ 
          error: `Whop API error: ${whopRes.status}`,
          details: errBody,
          hint: planId.startsWith("prod_") 
            ? "You stored a Product ID (prod_...) but checkout needs a Plan ID (plan_...). Go to your Whop Dashboard > Products > select the product > Plans tab to find the plan ID."
            : undefined
        }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const checkoutData = await whopRes.json();
    console.log("Whop checkout response:", JSON.stringify(checkoutData));

    // The checkout URL could be in different fields depending on the response
    const checkoutUrl = checkoutData.purchase_url || checkoutData.url || checkoutData.checkout_url;

    if (!checkoutUrl) {
      // If no URL but we have an ID, construct the checkout URL
      const checkoutId = checkoutData.id;
      if (checkoutId) {
        return new Response(
          JSON.stringify({ checkout_url: `https://whop.com/checkout/${checkoutId}` }),
          {
            status: 200,
            headers: { ...corsHeaders, "Content-Type": "application/json" },
          }
        );
      }
      
      console.error("No checkout URL in response:", JSON.stringify(checkoutData));
      return new Response(
        JSON.stringify({ error: "No checkout URL returned", data: checkoutData }),
        {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    return new Response(
      JSON.stringify({ checkout_url: checkoutUrl }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Whop checkout error:", error);
    const msg = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: msg }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
