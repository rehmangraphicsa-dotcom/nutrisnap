import React, { forwardRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, Camera, Search, TrendingUp, Droplets, Dumbbell, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const navItems = [
  { icon: Home, label: "Home", path: "/dashboard" },
  { icon: Camera, label: "Scan", path: "/dashboard/scan" },
  { icon: Search, label: "Search", path: "/dashboard/search" },
  { icon: TrendingUp, label: "Progress", path: "/dashboard/progress" },
  { icon: Settings, label: "More", path: "/dashboard/settings" },
];

export const MobileBottomNav = forwardRef<HTMLElement>(function MobileBottomNav(_props, ref) {
  const location = useLocation();

  return (
    <nav ref={ref} className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-2xl border-t border-border/40 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "relative flex flex-col items-center justify-center gap-0.5 w-16 h-14 rounded-2xl transition-colors",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-tab-indicator"
                  className="absolute -top-1 w-5 h-1 rounded-full gradient-primary"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <item.icon className={cn("w-5 h-5", isActive && "stroke-[2.5]")} />
              <span className={cn(
                "text-[10px] font-medium",
                isActive && "font-bold"
              )}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
});
