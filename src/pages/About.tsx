import { motion } from "framer-motion";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { MobileBottomBar } from "@/components/landing/MobileBottomBar";
import { Apple, Heart, Target, Users, Zap } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background pb-32 lg:pb-0">
      <Header />
      <main className="pt-24 pb-16">
        {/* Hero */}
        <section className="container mx-auto px-4 text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">
              About <span className="text-primary">NutriSnap</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're on a mission to make nutrition tracking effortless. Using AI technology, we help millions of people understand what they eat — one snap at a time.
            </p>
          </motion.div>
        </section>

        {/* Story */}
        <section className="container mx-auto px-4 mb-20">
          <div className="max-w-3xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-8 md:p-12 space-y-6">
              <h2 className="font-display text-2xl md:text-3xl font-bold">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed">
                NutriSnap was born from a simple frustration: tracking calories shouldn't require a food science degree. We watched people give up on their health goals because logging meals was tedious, inaccurate, and time-consuming.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                In 2024, we combined cutting-edge AI with nutritional science to create something different — an app that identifies your food from a single photo and delivers accurate nutritional data in seconds. No manual entry, no guessing, no searching through endless databases.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, NutriSnap helps users across the globe make informed decisions about their nutrition, whether they're training athletes, busy parents, or anyone who wants to eat smarter without the hassle.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Values */}
        <section className="container mx-auto px-4 mb-20">
          <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-display text-2xl md:text-3xl font-bold text-center mb-12">
            What We Stand For
          </motion.h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { icon: Zap, title: "Simplicity", desc: "Health tracking should take seconds, not minutes. We obsess over making things effortless." },
              { icon: Target, title: "Accuracy", desc: "Our AI is trained on millions of food images and cross-referenced with USDA nutritional databases." },
              { icon: Heart, title: "Well-being", desc: "We promote a healthy relationship with food — no shame, no extreme diets, just awareness." },
              { icon: Users, title: "Community", desc: "We listen to our users and build features they actually need, not what we think they want." },
            ].map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="glass-card p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 rounded-xl gradient-primary flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center glass-card p-8 md:p-12">
            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl gradient-primary flex items-center justify-center">
              <Apple className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Built with Passion</h2>
            <p className="text-muted-foreground leading-relaxed">
              Our team of nutritionists, AI engineers, and designers work together to build the most intuitive nutrition tracker on the planet. We're a small team with a big mission — and we're just getting started.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
}
