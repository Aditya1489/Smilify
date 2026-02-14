import { useState } from "react";
import { Phone, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const LeadCapture = () => {
  const [phone, setPhone] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <section id="lead-capture" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-xl mx-auto">
          <div className="bg-gradient-to-br from-primary to-teal-600 rounded-3xl p-8 md:p-12 text-center shadow-float relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
            </div>

            <div className="relative z-10">
              {!isSubmitted ? (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mx-auto mb-6">
                    <Phone className="w-8 h-8 text-primary-foreground" />
                  </div>

                  <h3 className="font-display font-bold text-2xl md:text-3xl text-primary-foreground mb-3">
                    Want Your Detailed Smile Report?
                  </h3>
                  <p className="text-primary-foreground/80 mb-8 max-w-md mx-auto">
                    Enter your mobile number and we'll send you a comprehensive analysis with personalized recommendations.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="relative">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">
                        +91
                      </div>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="Enter your mobile number"
                        className="w-full h-14 pl-14 pr-4 rounded-xl bg-white text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-white/50 shadow-soft"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      variant="default"
                      size="lg"
                      className="w-full bg-white text-primary hover:bg-white/90"
                      disabled={isLoading || phone.length < 10}
                    >
                      {isLoading ? (
                        "Sending..."
                      ) : (
                        <>
                          Get My Smile Report
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>

                  <p className="text-xs text-primary-foreground/60 mt-4">
                    We respect your privacy. Your number will only be used to send your report.
                  </p>
                </>
              ) : (
                <div className="py-8 animate-scale-in">
                  <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-primary-foreground mb-3">
                    Thank You!
                  </h3>
                  <p className="text-primary-foreground/80">
                    Your detailed smile report will be sent to your phone shortly. Our dental expert will reach out within 24 hours.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadCapture;
