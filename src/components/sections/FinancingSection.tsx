"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Calculator, CreditCard, Percent } from "lucide-react";

export default function FinancingSection() {
  return (
    <section className="py-24 bg-soft-bg">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />
              <div className="mb-8">
                <h3 className="text-2xl font-heading font-bold text-navy mb-2">Estimate Your Payment</h3>
                <p className="text-slate-500">Flexible options tailored to your budget.</p>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Percent className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-lg">0% APR Available</h4>
                    <p className="text-slate-600">On qualifying new system installations.</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Calculator className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-lg">Low Monthly Payments</h4>
                    <p className="text-slate-600">Spread the cost over time comfortably.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0">
                    <CreditCard className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-bold text-navy text-lg">Quick Approval</h4>
                    <p className="text-slate-600">Paperless application with fast decisions.</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="w-full lg:w-1/2 order-1 lg:order-2 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-6">
                Don't Let Cost Stop Your <span className="text-primary">Comfort</span>
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                A new high-efficiency HVAC system is a major investment. We've partnered with leading financial institutions to offer flexible financing options so you can get the comfort you deserve today.
              </p>
              <Button render={<Link href="/financing" />} size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold h-14 px-8 text-lg rounded-full">
                View Financing Options
              </Button>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
