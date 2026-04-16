import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { MobileBottomBar } from "@/components/landing/MobileBottomBar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Get started with basic nutrition tracking.",
    features: [
      "1 AI food scan per month",
      "Basic food search",
      "Daily calorie tracking",
      "Water intake tracking",
      "7-day history",
    ],
    cta: "Get Started",
    variant: "outline" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "$9.99",
    period: "/month",
    description: "For those serious about their health and fitness goals.",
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
    cta: "Start Pro Trial",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Annual",
    price: "$79.99",
    period: "/year",
    description: "Best value — save 33% with an annual subscription.",
    features: [
      "Everything in Pro",
      "Priority AI processing",
      "Advanced analytics",
      "Export data (CSV/PDF)",
      "Priority support",
      "Early access to features",
    ],
    cta: "Save 33%",
    variant: "outline" as const,
    popular: false,
  },
];

const faqs = [
  {
    q: "Can I try NutriSnap for free?",
    a: "Absolutely! Our Free plan includes 1 AI food scan per month, basic calorie tracking, and water logging — no credit card required.",
  },
  {
    q: "How accurate is the AI food scanner?",
    a: "Our AI is powered by advanced vision models and achieves 90%+ accuracy for common foods. You can always manually adjust results for perfect tracking.",
  },
  {
    q: "Can I cancel my subscription anytime?",
    a: "Yes, you can cancel at any time from your Settings page. You'll retain access to Pro features until the end of your billing period.",
  },
  {
    q: "Is my data secure?",
    a: "Your data is encrypted at rest and in transit. We never sell your personal information to third parties. You can delete your account and all data at any time.",
  },
  {
    q: "Does it work with my diet plan?",
    a: "NutriSnap works with any diet — keto, vegan, paleo, IIFYM, or custom macros. Set your own calorie and macro goals to fit your plan.",
  },
];

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background pb-32 lg:pb-0">
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="container mx-auto px-4 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Pricing
            </span>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Simple, transparent{" "}
              <span className="gradient-text">pricing</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Start free. Upgrade when you're ready. No hidden fees, ever.
            </p>
          </motion.div>
        </section>

        {/* Plans */}
        <section className="container mx-auto px-4 mb-20">
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`relative glass-card p-8 flex flex-col ${
                  plan.popular ? "border-primary ring-2 ring-primary/20" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="gradient-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold font-display mb-1">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold font-display">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link to="/signup">
                  <Button variant={plan.variant} className="w-full" size="lg">
                    {plan.cta}
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold font-display text-center mb-10">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-6"
              >
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
