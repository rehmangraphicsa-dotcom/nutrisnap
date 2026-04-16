import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { MobileBottomBar } from "@/components/landing/MobileBottomBar";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Camera,
  Search,
  TrendingUp,
  Droplets,
  Dumbbell,
  Target,
  Brain,
  Zap,
  BarChart3,
  Shield,
  Smartphone,
  Clock,
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "AI Food Scanner",
    description: "Snap a photo of any meal and our AI instantly identifies foods and calculates calories, protein, carbs, and fat with remarkable accuracy.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Search,
    title: "Smart Food Search",
    description: "Search from a database of 130+ foods with instant local results, plus AI-powered discovery for any food not in the library.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "Visualize your nutrition journey with beautiful charts and graphs. Track daily, weekly, and monthly trends to stay on course.",
    color: "bg-[hsl(var(--protein))]/10 text-[hsl(var(--protein))]",
  },
  {
    icon: Droplets,
    title: "Water Intake",
    description: "Stay hydrated with our intuitive water tracking. Set daily goals and log each glass with a single tap throughout the day.",
    color: "bg-[hsl(var(--water))]/10 text-[hsl(var(--water))]",
  },
  {
    icon: Dumbbell,
    title: "Exercise Logging",
    description: "Track workouts and calculate calories burned. Log cardio, strength training, and more to get a complete picture of your energy balance.",
    color: "bg-[hsl(var(--carbs))]/10 text-[hsl(var(--carbs))]",
  },
  {
    icon: Target,
    title: "Custom Goals",
    description: "Set personalized calorie and macro targets tailored to your body and fitness goals — whether losing, maintaining, or gaining weight.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description: "Get intelligent recommendations based on your eating patterns. Our AI learns your habits and suggests healthier alternatives.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: Zap,
    title: "Instant Analysis",
    description: "No manual entry needed. Get complete nutritional breakdowns in seconds with our lightning-fast AI processing engine.",
    color: "bg-[hsl(var(--calories))]/10 text-[hsl(var(--calories))]",
  },
  {
    icon: Shield,
    title: "Data Privacy",
    description: "Your health data is encrypted and secure. We never sell your information and you can delete your data at any time.",
    color: "bg-[hsl(var(--fat))]/10 text-[hsl(var(--fat))]",
  },
  {
    icon: Smartphone,
    title: "Works Everywhere",
    description: "Access NutriSnap from any device — phone, tablet, or desktop. Your data syncs seamlessly across all platforms.",
    color: "bg-[hsl(var(--water))]/10 text-[hsl(var(--water))]",
  },
  {
    icon: Clock,
    title: "Meal History",
    description: "Access your complete meal history anytime. Review past meals, re-log favorites, and track your eating patterns over time.",
    color: "bg-[hsl(var(--protein))]/10 text-[hsl(var(--protein))]",
  },
  {
    icon: TrendingUp,
    title: "Weight Tracking",
    description: "Log your weight over time and visualize your progress. See trends and correlate your nutrition choices with real results.",
    color: "bg-primary/10 text-primary",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export default function Features() {
  return (
    <div className="min-h-screen bg-background pb-32 lg:pb-0">
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="container mx-auto px-4 text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              Features
            </span>
            <h1 className="text-4xl md:text-5xl font-bold font-display mb-6">
              Everything you need to{" "}
              <span className="gradient-text">master your nutrition</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              NutriSnap combines cutting-edge AI with intuitive design to make calorie tracking effortless. No more guessing — just snap, track, and thrive.
            </p>
            <Link to="/signup">
              <Button variant="hero" size="lg">
                Start Free Today
              </Button>
            </Link>
          </motion.div>
        </section>

        {/* Features grid */}
        <section className="container mx-auto px-4 mb-20">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={item}
                className="glass-card p-6 hover:border-primary/30 transition-all group"
              >
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold font-display mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-4">
          <div className="gradient-primary rounded-3xl p-12 text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-primary-foreground mb-4">
              Ready to transform your nutrition?
            </h2>
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-2xl mx-auto">
              Join over 1 million users who have already made the switch to smarter, AI-powered calorie tracking.
            </p>
            <Link to="/signup">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 font-semibold">
                Get Started Free
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
