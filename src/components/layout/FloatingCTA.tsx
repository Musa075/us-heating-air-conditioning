"use client";

import { Phone } from "lucide-react";
import { siteData } from "@/lib/siteData";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show when scrolled down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 md:hidden transition-all duration-300 transform",
        isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0 pointer-events-none"
      )}
    >
      <a
        href={`tel:${siteData.phoneNumeric}`}
        className="flex items-center justify-center w-14 h-14 bg-accent text-white rounded-full shadow-lg hover:bg-accent/90 hover:scale-105 active:scale-95 transition-all focus:outline-none focus:ring-4 focus:ring-accent/30"
        aria-label="Call Now"
      >
        <Phone className="w-6 h-6 animate-pulse" />
      </a>
    </div>
  );
}
