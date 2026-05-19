"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteData } from "@/lib/siteData";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-[600px] md:h-[700px] lg:h-[800px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-home.png"
          alt="Premium HVAC Installation"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-navy/70 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="inline-block bg-accent text-white font-semibold px-4 py-1.5 rounded-full text-sm mb-6 uppercase tracking-wider">
            24/7 Emergency Service Available
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Reliable Heating & Cooling Experts in <span className="text-primary">Lewis Center</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-8 max-w-2xl">
            Fast HVAC repairs, expert installations, and year-round comfort solutions. Your trusted local partner for optimal indoor climate.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button render={<Link href="/contact" />} size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-full">
              Schedule Service
            </Button>
            <Button render={<a href={`tel:${siteData.phoneNumeric}`} />} size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white border-white font-bold h-14 px-8 text-lg rounded-full backdrop-blur">
              Call {siteData.phone}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
