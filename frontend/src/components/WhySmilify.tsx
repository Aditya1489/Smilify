import { Sparkles, Shield, UserCheck, Heart, BadgeCheck, Wallet, Stethoscope } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Smile Insights",
    description: "Get instant analysis of potential dental concerns using our advanced AI technology.",
  },
  {
    icon: BadgeCheck,
    title: "Verified Partner Dentists",
    description: "Every dentist in our network is thoroughly verified for credentials and patient reviews.",
  },
  {
    icon: UserCheck,
    title: "One Dedicated Doctor",
    description: "Unlike large chains, you get one dedicated dentist who knows your complete history.",
  },
  {
    icon: Heart,
    title: "Pain-Free, Patient-First",
    description: "Modern techniques and a gentle approach ensure your comfort is always the priority.",
  },
  {
    icon: Wallet,
    title: "Transparent & Fair Pricing",
    description: "No hidden fees, no surprises. Know exactly what you'll pay before any treatment.",
  },
  {
    icon: Shield,
    title: "Your Data, Protected",
    description: "Your photos and information are encrypted and never shared without your consent.",
  },
];

const WhySmilify = () => {
  return (
    <section id="why-smilify" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center max-w-6xl mx-auto">
          {/* Left side - Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium mb-4">
              The Smilify Difference
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-foreground mb-6">
              Why Choose{" "}
              <span className="text-gradient">Smilify Dentist?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Smilify — where smiles are simplified. We combine cutting-edge AI technology with a network of trusted dental professionals to make quality dental care accessible, comfortable, and transparent.
            </p>

            {/* Highlight boxes */}
            <div className="space-y-4">
              <div className="bg-secondary/50 rounded-2xl p-6 border border-primary/10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <UserCheck className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      All Specialists, One Dedicated Doctor
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Patients are assigned a single dedicated dentist for every visit, so they never have to repeat their case history — unlike large dental chains where doctors often change.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-secondary/50 rounded-2xl p-6 border border-primary/10">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Stethoscope className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">
                      Expert Care, Thoughtfully Assigned
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      If your dental needs require specialized attention, we connect you with the most suitable specialist—so your treatment is always in expert hands, from start to finish.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Features grid */}
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-soft transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
                  <feature.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2 text-sm">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhySmilify;
