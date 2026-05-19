"use client";

import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function MaintenanceSection() {
  const features = [
    "Priority Scheduling",
    "No Overtime Charges",
    "15% Discount on Repairs",
    "2 Annual Precision Tune-ups",
    "Extended Equipment Lifespan",
    "Lower Utility Bills"
  ];

  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">
                Join the <span className="text-accent">Comfort Club</span>
              </h2>
              <p className="text-lg text-slate-300 mb-8 max-w-lg">
                Protect your investment and enjoy peace of mind with our comprehensive preventative maintenance membership.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-3">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <Button render={<Link href="/maintenance" />} size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-8 text-lg rounded-full">
                Join Comfort Club
              </Button>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl relative"
            >
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent text-white rounded-full flex flex-col items-center justify-center font-bold shadow-xl rotate-12 transform">
                <span className="text-2xl leading-none">SAVE</span>
                <span className="text-sm">BIG!</span>
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4 text-white">Why Maintenance Matters</h3>
              <p className="text-slate-200 mb-6 leading-relaxed">
                Regular maintenance is the key to preventing unexpected breakdowns during extreme weather. Our Comfort Club ensures your system operates at peak efficiency, saving you money on energy bills and costly premature replacements.
              </p>
              <div className="bg-primary/20 p-4 rounded-xl border border-primary/30">
                <p className="font-semibold text-primary-50 text-lg">
                  "Most major HVAC repairs could have been prevented with regular maintenance."
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
