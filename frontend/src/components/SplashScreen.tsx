import { useState, useEffect } from "react";
import logo from "@/assets/logo.png";

const SplashScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Preload the logo instantly
    const img = new Image();
    img.src = logo;

    const timer = setTimeout(() => setFadeOut(true), 2800);
    const completeTimer = setTimeout(onComplete, 3400);
    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-all ${
        fadeOut ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
      style={{ transitionDuration: "600ms" }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] animate-pulse" />
      </div>

      {/* Logo + tagline */}
      <div className="relative flex flex-col items-center gap-4">
        <img
          src={logo}
          alt="Smilify"
          fetchPriority="high"
          className="w-52 sm:w-64 md:w-72 h-auto animate-[splash-logo_0.8s_ease-out_forwards]"
        />
        <p className="text-primary font-display font-semibold text-lg sm:text-xl tracking-wide opacity-0 animate-[fade-in_0.5s_ease-out_0.6s_forwards]">
          Your Smile, Simplified ✨
        </p>
        {/* Shimmer line */}
        <div className="w-20 h-0.5 rounded-full bg-gradient-to-r from-transparent via-primary to-transparent animate-[shimmer-bar_1.5s_ease-in-out_infinite]" />
      </div>
    </div>
  );
};

export default SplashScreen;
