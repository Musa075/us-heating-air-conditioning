"use client";

import { siteData } from "@/lib/siteData";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-soft-bg">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-4">
            Comprehensive <span className="text-primary">HVAC Services</span>
          </h2>
          <p className="text-lg text-slate-600">
            From emergency repairs to full system installations, our expert technicians are equipped to handle all your heating and cooling needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {siteData.services.map((service, index) => {
            // @ts-ignore
            const Icon = LucideIcons[service.icon] || LucideIcons.Wrench;

            return (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-none shadow-md group">
                  <CardHeader>
                    <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                      <Icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-xl font-heading text-navy">{service.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow">
                    <CardDescription className="text-base text-slate-600 mb-6 flex-grow">
                      {service.shortDesc}
                    </CardDescription>
                    <Link href={`/services/${service.slug}`} className="flex items-center text-accent font-semibold hover:text-primary transition-colors mt-auto">
                      Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
