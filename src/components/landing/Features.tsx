import { motion } from "framer-motion";
import { Camera, Search, TrendingUp, Droplets, Dumbbell, Brain } from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "Track Food With a Picture",
    description: "Snap a photo and our AI instantly analyzes your meal to determine calories, protein, carbs, and fat.",
    color: "bg-primary/10 text-primary",
  },
  {
    icon: Search,
    title: "1M+ Food Database",
    description: "Quickly find and log foods from our extensive database. Search by name, brand, or scan barcodes.",
    color: "bg-accent/10 text-accent",
  },
  {
    icon: TrendingUp,
    title: "Progress Tracking",
    description: "Monitor your weight, measurements, and nutrition goals. Get personalized AI suggestions.",
    color: "bg-protein/10 text-protein",
  },
  {
    icon: Droplets,
    title: "Water Tracking",
    description: "Log your water intake effortlessly. Stay hydrated with smart reminders throughout the day.",
    color: "bg-water/10 text-water",
  },
  {
    icon: Dumbbell,
    title: "Exercise Logging",
    description: "Track your daily exercise and see how it affects your calorie goals in real-time.",
    color: "bg-carbs/10 text-carbs",
  },
  {
    icon: Brain,
    title: "AI Suggestions",
    description: "Get personalized meal recommendations and tips to optimize your diet based on your goals.",
    color: "bg-fat/10 text-fat",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            What does <span className="gradient-text">NutriSnap</span> include?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to track your nutrition and reach your health goals effortlessly.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-6 hover:shadow-medium transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-display font-semibold text-xl mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
