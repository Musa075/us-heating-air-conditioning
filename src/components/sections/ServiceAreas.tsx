"use client";

import { siteData } from "@/lib/siteData";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

export default function ServiceAreas() {
  return (
    <section className="py-24 bg-soft-bg border-t border-slate-200">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-4">
            Proudly Serving <span className="text-primary">Our Community</span>
          </h2>
          <p className="text-lg text-slate-600">
            We provide top-rated heating and cooling services across Central Ohio. Find out if we serve your area.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {siteData.serviceAreas.map((city, index) => {
              const citySlug = city.toLowerCase().replace(/\s+/g, '-');
              return (
                <motion.div
                  key={city}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link 
                    href={`/service-areas/${citySlug}`}
                    className="flex items-center space-x-2 bg-white p-4 rounded-xl shadow-sm hover:shadow-md hover:border-primary/50 border border-transparent transition-all group"
                  >
                    <MapPin className="w-5 h-5 text-accent group-hover:text-primary transition-colors" />
                    <span className="font-semibold text-slate-700 group-hover:text-navy transition-colors">{city}</span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
