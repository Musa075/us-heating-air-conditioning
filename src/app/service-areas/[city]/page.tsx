import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { siteData } from "@/lib/siteData";
import { constructMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import ServicesGrid from "@/components/sections/ServicesGrid";

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const city = siteData.serviceAreas.find(
    (area) => area.toLowerCase().replace(/ /g, "-") === resolvedParams.city
  );
  if (!city) return { title: "Location Not Found" };

  return constructMetadata({
    title: `Heating & Cooling Services in ${city}, OH | ${siteData.name}`,
    description: `Need HVAC repair or installation in ${city}, OH? ${siteData.name} offers same-day AC & heating services, professional maintenance, and fast response.`,
  });
}

export function generateStaticParams() {
  return siteData.serviceAreas.map((area) => ({
    city: area.toLowerCase().replace(/ /g, "-"),
  }));
}

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const resolvedParams = await params;
  const city = siteData.serviceAreas.find(
    (area) => area.toLowerCase().replace(/ /g, "-") === resolvedParams.city
  );

  if (!city) {
    notFound();
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-navy text-white pt-28 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">
            Heating & Cooling Services in {city}, OH
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-8">
            Your local choice for fast, honest, and expert HVAC installations and repairs in {city}.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button render={<a href={`tel:${siteData.phoneNumeric}`} />} size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-full border-0">
              Call {siteData.phone}
            </Button>
            <Button render={<Link href="/contact" />} variant="outline" size="lg" className="bg-transparent border-white text-white hover:bg-white hover:text-navy font-bold px-8 py-4 rounded-full">
              Schedule Online
            </Button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Content Column */}
            <div className="lg:col-span-2">
              <h2 className="font-heading font-bold text-3xl text-navy mb-6">
                Premium HVAC Repair, Replacement & Maintenance in {city}
              </h2>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Homeowners and businesses in {city}, OH depend on {siteData.name} for consistent indoor comfort. Whether you are dealing with a mid-summer AC failure or a furnace that won't start in the dead of winter, our locally based technicians are ready to assist.
              </p>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                We combine industry-leading training, NATE-certified expertise, and a community-first approach to provide services that keep your systems running efficiently all year long.
              </p>

              <h3 className="font-heading font-bold text-2xl text-navy mb-6">
                Our Guarantee for {city} Residents
              </h3>
              <ul className="space-y-4 mb-10">
                {[
                  "Prompt arrival with fully equipped service vehicles",
                  "Honest assessments and upfront pricing—no hidden fees",
                  "Friendly technicians who respect your home and property",
                  "100% satisfaction guarantee on all service calls",
                  "Available 24/7 for emergency HVAC needs"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-lg text-slate-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sidebar CTA */}
            <div className="lg:col-span-1">
              <div className="bg-navy text-white rounded-2xl p-8 sticky top-28 shadow-xl border-t-4 border-primary">
                <h3 className="font-heading font-bold text-2xl mb-4">Local service in {city}?</h3>
                <p className="mb-8 text-slate-300 leading-relaxed">
                  Call our local Lewis Center office to dispatch a friendly certified technician to {city} today.
                </p>
                <div className="flex flex-col gap-4">
                  <Button render={<a href={`tel:${siteData.phoneNumeric}`} />} size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-bold text-lg rounded-xl shadow-lg border-0">
                    Call {siteData.phone}
                  </Button>
                  <Button render={<Link href="/contact" />} variant="outline" size="lg" className="w-full bg-transparent border-white text-white hover:bg-white hover:text-navy font-bold text-lg rounded-xl">
                    Book Service
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold text-navy text-center mb-12">
            HVAC Services We Offer in {city}, OH
          </h2>
          <ServicesGrid />
        </div>
      </section>

      <EmergencyCTA />
    </div>
  );
}
