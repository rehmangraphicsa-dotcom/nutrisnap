import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AnnouncementBanner } from "@/components/landing/AnnouncementBanner";
import { useEffect } from "react";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Dashboard from "./pages/Dashboard";
import ScanFood from "./pages/ScanFood";
import SearchFoods from "./pages/SearchFoods";
import Progress from "./pages/Progress";
import Water from "./pages/Water";
import Exercise from "./pages/Exercise";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import Contact from "./pages/Contact";
import Onboarding from "./pages/Onboarding";
import AdminPanel from "./pages/AdminPanel";
import ChoosePlan from "./pages/ChoosePlan";
import NsAdmin from "./pages/NsAdmin";

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

const queryClient = new QueryClient();

// Google Analytics Page Tracking Component
function GAPageTracker() {
  const location = useLocation();
  
  useEffect(() => {
    // Track page view
    if (window.gtag) {
      window.gtag('config', 'G-010M7QZ9QR', {
        page_path: location.pathname,
      });
    }
  }, [location]);
  
  return null;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AnnouncementBanner />
        <GAPageTracker />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/features" element={<Features />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/choose-plan" element={<ChoosePlan />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/dashboard/scan" element={<ProtectedRoute><ScanFood /></ProtectedRoute>} />
          <Route path="/dashboard/search" element={<ProtectedRoute><SearchFoods /></ProtectedRoute>} />
          <Route path="/dashboard/progress" element={<ProtectedRoute><Progress /></ProtectedRoute>} />
          <Route path="/dashboard/water" element={<ProtectedRoute><Water /></ProtectedRoute>} />
          <Route path="/dashboard/exercise" element={<ProtectedRoute><Exercise /></ProtectedRoute>} />
          <Route path="/dashboard/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/admin" element={<ProtectedRoute><AdminPanel /></ProtectedRoute>} />
          <Route path="/ns-admin" element={<NsAdmin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
