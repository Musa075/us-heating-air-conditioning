"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AboutPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-6">
                Your Local <span className="text-primary">Family-Owned</span> Experts
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                At US Heating and Air Conditioning, we treat our customers like family. For years, we've been the trusted name in Lewis Center for honest, high-quality HVAC services.
              </p>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Our technicians are fully licensed, continuously trained, and deeply committed to ensuring your home is a haven of comfort, no matter the season.
              </p>
              
              <div className="flex space-x-4">
                <Button render={<Link href="/about" />} size="lg" className="bg-navy hover:bg-navy/90 text-white font-bold px-8">
                  Our Story
                </Button>
                <div className="flex -space-x-4">
                  {/* Decorative avatars for trust */}
                  {[1, 2, 3].map((i) => (
                    <div key={i} className={`w-12 h-12 rounded-full border-2 border-white bg-slate-200 z-${40-i*10} overflow-hidden`}>
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 50}&backgroundColor=b6e3f4`} 
                        alt="Team Member"
                        width={48}
                        height={48}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                  <div className="w-12 h-12 rounded-full border-2 border-white bg-primary text-white flex items-center justify-center font-bold z-0 text-sm">
                    +15
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]"
            >
              <Image
                src="/images/hero-home.png"
                alt="Our Team in Lewis Center"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-navy/20 mix-blend-multiply" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
