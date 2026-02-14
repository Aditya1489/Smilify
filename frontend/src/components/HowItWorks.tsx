import { Upload, Scan, UserCheck } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Your Smile Photos",
    description: "Take 2-3 photos of your teeth from different angles — front view, left and right sides.",
    step: "01",
  },
  {
    icon: Scan,
    title: "AI Scans for Concerns",
    description: "Our advanced AI analyzes your photos to identify possible dental concerns in seconds.",
    step: "02",
  },
  {
    icon: UserCheck,
    title: "Connect with Expert Dentists",
    description: "Get personalized insights and connect with our verified partner dentists for proper care.",
    step: "03",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
            Simple Process
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground">
            Get dental insights in three simple steps — no clinic visits required.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[calc(50%+4rem)] w-[calc(100%-8rem)] h-0.5 bg-gradient-to-r from-primary/30 to-primary/10" />
              )}

              <div className="relative bg-card rounded-3xl p-8 shadow-soft hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 border border-border/50 group-hover:border-primary/20">
                {/* Step number */}
                <span className="absolute -top-3 -right-3 w-10 h-10 rounded-xl bg-primary text-primary-foreground font-display font-bold text-sm flex items-center justify-center shadow-elevated">
                  {step.step}
                </span>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display font-semibold text-xl text-foreground mb-3">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
