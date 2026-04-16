import { motion } from "framer-motion";
import screenshotDashboard from "@/assets/screenshot-dashboard.jpg";
import screenshotScan from "@/assets/screenshot-scan.jpg";
import screenshotProgress from "@/assets/screenshot-progress.jpg";
import screenshotWater from "@/assets/screenshot-water.jpg";

const screenshots = [
  { src: screenshotDashboard, title: "Dashboard", desc: "Track your daily calories & macros at a glance" },
  { src: screenshotScan, title: "AI Food Scan", desc: "Snap a photo and get instant nutrition info" },
  { src: screenshotProgress, title: "Progress", desc: "Visualize your health journey with charts" },
  { src: screenshotWater, title: "Water Tracker", desc: "Stay hydrated with daily water goals" },
];

export function AppScreenshots() {
  return (
    <section className="py-16 lg:py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl md:text-4xl font-bold mb-3">
            See <span className="gradient-text">NutriSnap</span> in Action
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Here's a sneak peek at how NutriSnap helps you track nutrition effortlessly.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto">
          {screenshots.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden border border-border/50 shadow-lg hover:shadow-xl transition-shadow bg-card">
                <img
                  src={item.src}
                  alt={`${item.title} screenshot`}
                  loading="lazy"
                  width={640}
                  height={1136}
                  className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="mt-3 text-center">
                <h3 className="font-semibold text-sm md:text-base">{item.title}</h3>
                <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
