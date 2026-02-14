import { Sparkles, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const StickyCTA = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      <div className="bg-white/95 backdrop-blur-lg border-t border-border p-4 shadow-float">
        <Button variant="cta" size="lg" className="w-full group" asChild>
          <a href="#ai-scan">
            <Sparkles className="w-5 h-5" />
            Scan My Smile Now
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </Button>
      </div>
    </div>
  );
};

export default StickyCTA;
