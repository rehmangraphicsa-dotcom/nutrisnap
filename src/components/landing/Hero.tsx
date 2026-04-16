import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Camera, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroFood from "@/assets/hero-food.jpg";
import appMockup from "@/assets/app-mockup.png";
import avatarSarah from "@/assets/avatar-sarah.jpg";
import avatarTony from "@/assets/avatar-tony.jpg";
import avatarAlex from "@/assets/avatar-alex.jpg";

export function Hero() {
  return (
    <section className="relative min-h-screen pt-20 lg:pt-32 pb-10 lg:pb-20 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Social proof */}
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[avatarSarah, avatarTony, avatarAlex].map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar}
                    alt="User avatar"
                    className="w-10 h-10 rounded-full border-2 border-background object-cover shadow-sm"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary/80">
                <span className="text-sm font-medium">Loved by 1M+ users</span>
                <Star className="w-4 h-4 fill-accent text-accent" />
                <span className="text-sm font-semibold">4.9</span>
              </div>
            </div>

            {/* Main headline */}
            <div className="space-y-4">
              <h1 className="font-display text-3xl md:text-5xl lg:text-7xl font-bold leading-tight">
                Meet <span className="gradient-text">NutriSnap</span>
                <br />
                Track calories with
                <br />
                <span className="text-primary">just a picture</span>
              </h1>
              <p className="text-base md:text-xl text-muted-foreground max-w-lg">
                Meet NutriSnap, the AI-powered app for easy calorie tracking. 
                Snap a photo, scan a barcode, or describe your meal and get 
                instant calorie and nutrient info.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4">
              <Link to="/signup">
                <Button variant="hero" size="xl" className="gap-2">
                  <Camera className="w-5 h-5" />
                  Start Free Trial
                </Button>
              </Link>
              <Link to="/features">
                <Button variant="hero-outline" size="xl">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              {[
                { value: "1M+", label: "Active Users" },
                { value: "50M+", label: "Meals Tracked" },
                { value: "4.9", label: "App Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold gradient-text">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right content - Phone mockup with stats card (hidden on mobile for app feel) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:flex relative items-center justify-center min-h-[500px] lg:min-h-[600px]"
          >
            {/* Background food image */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden opacity-60 blur-sm">
              <img src={heroFood} alt="Healthy food" className="w-full h-full object-cover" />
            </div>
            
            {/* Phone mockup */}
            <div className="relative z-10 animate-float">
              <img 
                src={appMockup} 
                alt="NutriSnap app interface" 
                className="w-60 md:w-72 lg:w-80 drop-shadow-2xl"
              />
            </div>

            {/* Floating nutrition card - overlapping the phone */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-auto sm:right-0 md:-right-6 z-20 glass-card p-4 md:p-5 rounded-2xl border border-border/50 backdrop-blur-xl"
              style={{ boxShadow: '0 8px 32px -4px hsla(142, 76%, 45%, 0.2), 0 4px 16px -2px hsla(0, 0%, 0%, 0.1)' }}
            >
              <div className="text-xs font-medium text-muted-foreground mb-2.5">Today's Progress</div>
              <div className="flex gap-4 md:gap-5">
                <div className="text-center">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-calories/20 flex items-center justify-center mb-1">
                    <span className="text-sm font-bold">🔥</span>
                  </div>
                  <div className="text-xs font-semibold">1,850</div>
                  <div className="text-[10px] text-muted-foreground">cal</div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-protein/20 flex items-center justify-center mb-1">
                    <span className="text-sm font-bold">💪</span>
                  </div>
                  <div className="text-xs font-semibold">125g</div>
                  <div className="text-[10px] text-muted-foreground">protein</div>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-carbs/20 flex items-center justify-center mb-1">
                    <span className="text-sm font-bold">🍞</span>
                  </div>
                  <div className="text-xs font-semibold">180g</div>
                  <div className="text-[10px] text-muted-foreground">carbs</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
