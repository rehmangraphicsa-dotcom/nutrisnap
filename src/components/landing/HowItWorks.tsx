import { motion } from "framer-motion";
import { Camera, Sparkles, PieChart } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Snap a Photo",
    description: "Take a picture of your meal with your phone camera. Our AI will automatically detect all food items.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "AI Analysis",
    description: "Our advanced AI instantly analyzes your meal, calculating portions and identifying ingredients.",
  },
  {
    number: "03",
    icon: PieChart,
    title: "Get Results",
    description: "View detailed nutrition breakdown including calories, protein, carbs, fat, and micronutrients.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Why choose <span className="gradient-text">NutriSnap</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The most advanced calorie tracker. Free up your time with automatic meal analysis.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative text-center"
            >
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-accent/50" />
              )}
              
              <div className="relative z-10 mb-6">
                <div className="w-32 h-32 mx-auto rounded-3xl gradient-primary flex items-center justify-center shadow-glow">
                  <step.icon className="w-14 h-14 text-primary-foreground" />
                </div>
                <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-accent text-accent-foreground font-bold flex items-center justify-center text-sm">
                  {step.number}
                </div>
              </div>
              
              <h3 className="font-display font-semibold text-xl mb-2">{step.title}</h3>
              <p className="text-muted-foreground max-w-xs mx-auto">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
