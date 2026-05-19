"use client";

import Link from "next/link";
import { siteData } from "@/lib/siteData";
import { PhoneCall } from "lucide-react";

export default function EmergencyCTA() {
  return (
    <section className="bg-accent text-white py-12 relative overflow-hidden shadow-inner">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 mix-blend-overlay"></div>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4 uppercase tracking-wide">
          Need Emergency HVAC Service?
        </h2>
        <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto font-medium">
          Our technicians are on standby 24/7 to restore your comfort fast. Don't wait—call us immediately.
        </p>
        <a 
          href={`tel:${siteData.phoneNumeric}`}
          className="inline-flex items-center justify-center bg-white text-accent hover:bg-slate-100 font-bold text-xl px-10 py-5 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <PhoneCall className="w-6 h-6 mr-3 animate-pulse" />
          {siteData.phone}
        </a>
      </div>
    </section>
  );
}
