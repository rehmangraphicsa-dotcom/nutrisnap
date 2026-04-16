import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check, Crown, Zap, Sparkles } from "lucide-react";
import { useUserPlan, PlanType } from "@/hooks/useUserPlan";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const PLANS = [
  {
    id: "free" as PlanType,
    name: "Free",
    price: "$0",
    period: "forever",
    icon: Zap,
    gradient: "from-muted to-muted/50",
    features: [
      "1 AI food scan per month",
      "Basic food search",
      "Daily calorie tracking",
      "Water intake tracking",
      "7-day history",
    ],
  },
  {
    id: "pro" as PlanType,
    name: "Pro",
    price: "$9.99",
    period: "/month",
    icon: Crown,
    gradient: "from-primary to-primary/70",
    popular: true,
    features: [
      "10 AI food scans per month",
      "Full food database access",
      "Detailed macro tracking",
      "Exercise logging",
      "Weight tracking & trends",
      "Progress charts & insights",
      "Custom nutrition goals",
      "7-day history",
    ],
  },
  {
    id: "annual" as PlanType,
    name: "Annual",
    price: "$79.99",
    period: "/year",
    icon: Sparkles,
    gradient: "from-accent to-accent/70",
    features: [
      "Everything in Pro",
      "Priority AI processing",
      "Advanced analytics",
      "Export data (CSV/PDF)",
      "Priority support",
      "Early access to features",
    ],
  },
];

export default function ChoosePlan() {
  const [selected, setSelected] = useState<PlanType>("free");
  const [saving, setSaving] = useState(false);
  const { updatePlan } = useUserPlan();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleChoose = async () => {
    setSaving(true);
    try {
      if (selected === "free") {
        await updatePlan("free");
        toast({
          title: "Plan activated! 🎉",
          description: "You're now on the Free plan.",
        });
        navigate("/dashboard");
        return;
      }

      // For paid plans, redirect to Whop checkout
      const { data, error } = await supabase.functions.invoke("whop-checkout", {
        body: { plan: selected },
      });

      if (error) throw error;

      if (data?.checkout_url) {
        window.location.href = data.checkout_url;
      } else {
        throw new Error("No checkout URL returned");
      }
    } catch {
      toast({ title: "Error", description: "Failed to start checkout. Please try again.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Progress complete */}
      <div className="w-full h-1.5 bg-muted">
        <div className="h-full w-full rounded-r-full" style={{ background: "var(--gradient-primary)" }} />
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Choose Your Plan
            </h1>
            <p className="text-muted-foreground mt-2">
              Pick the plan that fits your goals. You can upgrade anytime.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-4 mb-8">
            {PLANS.map((plan, i) => (
              <motion.button
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                type="button"
                onClick={() => setSelected(plan.id)}
                className={`relative p-6 rounded-2xl border text-left transition-all ${
                  selected === plan.id
                    ? "border-primary bg-primary/5 ring-2 ring-primary/20 shadow-lg"
                    : "border-border hover:border-primary/50"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="gradient-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center`}>
                    <plan.icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-foreground">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold">{plan.price}</span>
                      <span className="text-xs text-muted-foreground">{plan.period}</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>

                {selected === plan.id && (
                  <motion.div
                    layoutId="plan-check"
                    className="absolute top-4 right-4 w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-primary-foreground" />
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              variant="hero"
              size="lg"
              onClick={handleChoose}
              disabled={saving}
              className="min-w-[200px]"
            >
              {saving ? "Activating..." : `Continue with ${selected.charAt(0).toUpperCase() + selected.slice(1)}`}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
