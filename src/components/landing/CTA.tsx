import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Star, Camera } from "lucide-react";
import { Link } from "react-router-dom";

export function CTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl gradient-dark p-12 md:p-16 text-center"
        >
          {/* Background decoration */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
          
          <div className="relative z-10">
            {/* Rating badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/10 backdrop-blur-sm mb-8">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>
              <span className="text-primary-foreground text-sm font-medium">Over 100k 5-star ratings</span>
            </div>

            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              Claim Your Free Trial
            </h2>
            <p className="text-lg text-primary-foreground/80 max-w-xl mx-auto mb-8">
              Start tracking your nutrition today with our AI-powered calorie tracker. 
              No commitment. Cancel anytime.
            </p>

            <Link to="/signup">
              <Button variant="hero" size="xl" className="gap-2">
                <Camera className="w-5 h-5" />
                Get Started Free
              </Button>
            </Link>

            <p className="text-sm text-primary-foreground/60 mt-6">
              By signing up, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
