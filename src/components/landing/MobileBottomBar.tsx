import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Star, Tag, Info, Camera } from "lucide-react";
import { useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const tabs = [
  { icon: Home, label: "Home", path: "/" },
  { icon: Star, label: "Features", path: "/features" },
  { icon: Tag, label: "Pricing", path: "/pricing" },
  { icon: Info, label: "About", path: "/about" },
];

export function MobileBottomBar() {
  const location = useLocation();

  // Don't show on dashboard routes
  if (location.pathname.startsWith("/dashboard")) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 pb-[env(safe-area-inset-bottom)]">
      {/* Floating CTA */}
      <div className="flex justify-center mb-2 px-4">
        <Link to="/signup" className="w-full">
          <Button variant="hero" size="lg" className="w-full gap-2 rounded-2xl shadow-glow text-base font-semibold h-12">
            <Camera className="w-5 h-5" />
            Get Started Free
          </Button>
        </Link>
      </div>
      
      {/* Tab bar */}
      <nav className="bg-background/90 backdrop-blur-2xl border-t border-border/40">
        <div className="flex items-center justify-around h-14 px-2">
          {tabs.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-0.5 w-16 h-12 rounded-2xl transition-colors",
                  isActive ? "text-primary" : "text-muted-foreground"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="landing-tab-indicator"
                    className="absolute -top-1 w-5 h-1 rounded-full gradient-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <item.icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
                <span className={cn("text-[10px] font-medium", isActive && "font-bold")}>
                  {item.label}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
