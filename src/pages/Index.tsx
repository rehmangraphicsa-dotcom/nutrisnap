import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Features } from "@/components/landing/Features";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Testimonials } from "@/components/landing/Testimonials";
import { CTA } from "@/components/landing/CTA";
import { AppScreenshots } from "@/components/landing/AppScreenshots";
import { Footer } from "@/components/landing/Footer";
import { WelcomePopup } from "@/components/landing/WelcomePopup";
import { MobileBottomBar } from "@/components/landing/MobileBottomBar";
import { useAuth } from "@/hooks/useAuth";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const Index = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }
  return (
    <div className="min-h-screen pb-32 lg:pb-0">
      <Header />
      <WelcomePopup />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <AppScreenshots />
        <CTA />
      </main>
      <Footer />
      <MobileBottomBar />
    </div>
  );
};

export default Index;
