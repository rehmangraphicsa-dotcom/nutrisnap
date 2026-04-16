import React, { useState, forwardRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  Home, 
  Camera, 
  Search, 
  TrendingUp, 
  Droplets, 
  Dumbbell, 
  Settings,
  Apple,
  Menu,
  X,
  LogOut,
  Moon,
  Sun,
  ChevronLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useTheme } from "@/hooks/useTheme";
import { MobileBottomNav } from "./MobileBottomNav";

const navItems = [
  { icon: Home, label: "Dashboard", path: "/dashboard" },
  { icon: Camera, label: "Scan Food", path: "/dashboard/scan" },
  { icon: Search, label: "Search Foods", path: "/dashboard/search" },
  { icon: TrendingUp, label: "Progress", path: "/dashboard/progress" },
  { icon: Droplets, label: "Water", path: "/dashboard/water" },
  { icon: Dumbbell, label: "Exercise", path: "/dashboard/exercise" },
  { icon: Settings, label: "Settings", path: "/dashboard/settings" },
];

// Map paths to page titles for mobile app header
const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/scan": "Scan Food",
  "/dashboard/search": "Search Foods",
  "/dashboard/progress": "Progress",
  "/dashboard/water": "Water Tracker",
  "/dashboard/exercise": "Exercise",
  "/dashboard/settings": "Settings",
};

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export const DashboardLayout = forwardRef<HTMLDivElement, DashboardLayoutProps>(function DashboardLayout({ children }, ref) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggle: toggleTheme } = useTheme();
  const isSubPage = location.pathname !== "/dashboard";
  const pageTitle = pageTitles[location.pathname] || "NutriSnap";

  return (
    <div ref={ref} className="min-h-screen bg-background">
      {/* Mobile app-style header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-2xl border-b border-border/30 pt-[env(safe-area-inset-top)]">
        <div className="h-14 flex items-center justify-between px-4">
          {isSubPage ? (
            <Link to="/dashboard" className="flex items-center gap-1 text-primary">
              <ChevronLeft className="w-5 h-5" />
              <span className="text-sm font-medium">Back</span>
            </Link>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                <Apple className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-lg">NutriSnap</span>
            </div>
          )}
          
          <h1 className={cn(
            "absolute left-1/2 -translate-x-1/2 font-display font-semibold text-base",
            !isSubPage && "hidden"
          )}>
            {pageTitle}
          </h1>

          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-muted/50 border border-border/30 hover:bg-muted transition-all"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-4 h-4 text-accent" /> : <Moon className="w-4 h-4 text-foreground" />}
          </button>
        </div>
      </header>

      {/* Desktop Sidebar - hidden on mobile */}
      <aside className={cn(
        "fixed top-0 left-0 z-40 h-full w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300",
        "hidden lg:block lg:translate-x-0"
      )}>
        {/* Logo */}
        <div className="h-16 flex items-center gap-2 px-6 border-b border-sidebar-border">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Apple className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-lg">NutriSnap</span>
        </div>

        {/* Navigation */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                location.pathname === item.path
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-sidebar-border space-y-2">
          <button
            onClick={toggleTheme}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent transition-colors"
          >
            {isDark ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5" />}
            {isDark ? "Light Mode" : "Dark Mode"}
          </button>
          <Link to="/">
            <Button variant="ghost" className="w-full justify-start gap-3">
              <LogOut className="w-5 h-5" />
              Sign Out
            </Button>
          </Link>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar */}
      <MobileBottomNav />

      {/* Main content */}
      <main className="lg:ml-64 pt-14 lg:pt-0 pb-20 lg:pb-0 min-h-screen">
        <div className="p-4 md:p-6 lg:p-8">
          {children}
        </div>
      </main>
    </div>
  );
});
