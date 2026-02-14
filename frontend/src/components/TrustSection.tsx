import { Shield, Lock, UserCheck, FileCheck } from "lucide-react";

const trustPoints = [
  {
    icon: Lock,
    title: "Encrypted Data",
    description: "All photos and personal information are encrypted using industry-standard protocols.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description: "Your data is never shared with third parties without your explicit consent.",
  },
  {
    icon: UserCheck,
    title: "Verified Dentists",
    description: "Every partner dentist undergoes thorough verification of credentials and reputation.",
  },
  {
    icon: FileCheck,
    title: "HIPAA Compliant",
    description: "We follow healthcare data protection standards to keep your information safe.",
  },
];

const TrustSection = () => {
  return (
    <section id="trust" className="py-20 md:py-32 bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white/80 text-sm font-medium mb-4">
              Trust & Safety
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl text-white mb-4">
              Your Privacy is Our Priority
            </h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              We take the security of your personal information and dental records seriously.
            </p>
          </div>

          {/* Trust Points Grid */}
          <div className="grid sm:grid-cols-2 gap-6 mb-12">
            {trustPoints.map((point, index) => (
              <div
                key={index}
                className="flex gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0">
                  <point.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">{point.title}</h4>
                  <p className="text-sm text-white/60">{point.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Disclaimer */}
          <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
            <h4 className="font-semibold text-white mb-2">Medical Disclaimer</h4>
            <p className="text-sm text-white/60 leading-relaxed max-w-2xl mx-auto">
              The AI insights provided by Smilify are for informational purposes only and do not constitute a medical diagnosis. Our analysis is meant to help you understand potential dental concerns and is not a substitute for professional dental examination. Please consult a certified dentist for accurate diagnosis and treatment recommendations.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
