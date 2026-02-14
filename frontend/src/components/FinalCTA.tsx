import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import logo from "@/assets/logo.png";

const FinalCTA = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Logo Icon */}
          <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center mx-auto mb-8 shadow-glow animate-float">
            <img src={logo} alt="Smilify" className="w-20 h-20 object-contain" />
          </div>

          {/* Headline */}
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            Your Smile Deserves{" "}
            <span className="text-gradient">Clarity, Comfort & Care</span>
          </h2>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-xl mx-auto">
            Take the first step towards a healthier, brighter smile. Get AI-powered insights in seconds.
          </p>

          {/* CTA Button */}
          <Button variant="cta" size="xl" className="group" asChild>
            <a href="#ai-scan">
              Scan My Smile Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>

          {/* Trust line */}
          <p className="text-sm text-muted-foreground mt-6">
            Free to use • No signup required • Results in 30 seconds
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
