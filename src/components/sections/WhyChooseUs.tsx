"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

export default function WhyChooseUs() {
  const benefits = [
    "Fast Response Times",
    "Experienced Technicians",
    "Honest Pricing",
    "Emergency Availability",
    "High-Efficiency Solutions",
    "Customer Satisfaction Guarantee"
  ];

  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl"
            >
              <Image
                src="/images/hero-ac.png"
                alt="Expert HVAC Technicians"
                fill
                className="object-cover"
              />
            </motion.div>
            
            {/* Floating stat card */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute -bottom-8 -right-8 bg-navy p-6 rounded-xl shadow-xl border-4 border-white hidden md:block"
            >
              <div className="text-4xl font-bold text-white font-heading mb-1">15+</div>
              <div className="text-slate-300 font-medium">Years Experience</div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-6">
                Why Choose <span className="text-accent">US Heating</span>?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                We are Lewis Center's premier choice for heating and cooling. Our commitment to excellence, transparency, and rapid response times ensures your home remains comfortable year-round.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0" />
                    <span className="font-semibold text-slate-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
