import { useState, useCallback } from "react";
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import AIDentalScan from "@/components/AIDentalScan";
import LeadCapture from "@/components/LeadCapture";
import Treatments from "@/components/Treatments";
import WhySmilify from "@/components/WhySmilify";
import AssociationWith from "@/components/AssociationWith";
import TrustSection from "@/components/TrustSection";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";
import SplashScreen from "@/components/SplashScreen";

const Index = () => {
  const [showSplash, setShowSplash] = useState(true);
  const handleSplashComplete = useCallback(() => setShowSplash(false), []);

  return (
    <div className="min-h-screen">
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <Header />
      <main>
        <HeroSection />
        <HowItWorks />
        <AIDentalScan />
        <LeadCapture />
        <Treatments />
        <WhySmilify />
        <AssociationWith />
        <TrustSection />
        <FinalCTA />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;
