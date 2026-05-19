import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";
import { siteData } from "@/lib/siteData";
import { constructMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import EmergencyCTA from "@/components/sections/EmergencyCTA";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const service = siteData.services.find((s) => s.slug === resolvedParams.slug);
  if (!service) return { title: "Service Not Found" };

  return constructMetadata({
    title: `${service.name} | ${siteData.name}`,
    description: service.shortDesc || `Professional ${service.name} services in Lewis Center and surrounding Central Ohio areas. Fast response and expert technicians.`,
  });
}

export function generateStaticParams() {
  return siteData.services.map((service) => ({
    slug: service.slug,
  }));
}

// Map service slug to a relevant hero image
function getServiceImage(slug: string) {
  if (slug.includes("ac-")) {
    return "/images/hero-ac.png";
  } else if (slug.includes("furnace") || slug.includes("heat-pump")) {
    return "/images/hero-furnace.png";
  } else if (slug.includes("commercial")) {
    return "/images/hero-commercial.png";
  }
  return "/images/hero-home.png";
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const service = siteData.services.find((s) => s.slug === resolvedParams.slug);

  if (!service) {
    notFound();
  }

  // Get the Lucide icon component if it exists
  const IconComponent = (Icons as any)[service.icon] || Icons.Wrench;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={getServiceImage(service.slug)}
            alt={service.name}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-navy/80 mix-blend-multiply" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center text-white mt-16">
          <div className="inline-flex p-3 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 text-primary mb-4">
            <IconComponent className="w-8 h-8" />
          </div>
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-6">
            {service.name}
          </h1>
          <p className="text-xl md:text-2xl font-medium max-w-3xl mx-auto opacity-90 text-slate-200">
            {service.shortDesc}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Content Column */}
            <div className="lg:col-span-2">
              <h2 className="font-heading font-bold text-3xl text-navy mb-6">
                Professional {service.name} in Lewis Center & Central Ohio
              </h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                At {siteData.name}, we know that an efficient and working HVAC system is crucial to your comfort and health. Our licensed and NATE-certified technicians are trained to handle all details of {service.name.toLowerCase()} with precision.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We pride ourselves on offering honest, quick, and top-tier services to our local communities. Whether you require an emergency repair, a system replacement, or a routine maintenance tune-up, you can rely on us to do the job right the first time.
              </p>

              <h3 className="font-heading font-bold text-2xl text-navy mb-6">
                What to Expect with Our {service.name}
              </h3>
              <ul className="space-y-4 mb-10">
                {[
                  "Licensed, bonded, and NATE-certified technicians",
                  "Fast response and prompt arrival",
                  "Clear, upfront, and transparent pricing",
                  "Top-quality craftsmanship & parts",
                  "Local family-owned service you can trust",
                  "100% satisfaction guarantee"
                ].map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-lg text-slate-800">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="bg-navy text-white rounded-2xl p-8 sticky top-28 shadow-xl border-t-4 border-primary">
                <h3 className="font-heading font-bold text-2xl mb-4">Need {service.name} Service?</h3>
                <p className="mb-8 text-slate-300 leading-relaxed">
                  Don't wait for your comfort to return. Contact our Lewis Center HVAC team to schedule service today.
                </p>
                <div className="flex flex-col gap-4">
                  <Button render={<a href={`tel:${siteData.phoneNumeric}`} />} size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl shadow-lg border-0">
                    Call {siteData.phone}
                  </Button>
                  <Button render={<Link href="/contact" />} variant="outline" size="lg" className="w-full bg-transparent border-white text-white hover:bg-white hover:text-navy font-bold text-lg rounded-xl">
                    Book Online
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy mb-6">
            Ready to Restore Your Peace of Mind?
          </h2>
          <p className="text-xl text-slate-600 mb-10">
            Our team is standing by to provide expert {service.name.toLowerCase()} for your home or business.
          </p>
          <Button render={<Link href="/contact" />} size="lg" className="rounded-full px-8 gap-2 font-bold shadow-xl hover:-translate-y-1 transition-all bg-primary hover:bg-primary/90 text-white border-0">
            <span>Get a Free Estimate <ArrowRight className="inline-block w-5 h-5 ml-2" /></span>
          </Button>
        </div>
      </section>

      <EmergencyCTA />
    </div>
  );
}
