import { Metadata } from "next";
import { siteData } from "@/lib/siteData";
import ServicesGrid from "@/components/sections/ServicesGrid";
import TrustBar from "@/components/sections/TrustBar";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata({
  title: `Our Services | ${siteData.name}`,
  description: `Explore the comprehensive HVAC services offered by ${siteData.name}. We provide AC repair, furnace installation, maintenance, and more in ${siteData.serviceAreas[0]} and surrounding areas.`,
});

export default function ServicesPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-navy text-white pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our HVAC Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive heating, cooling, and indoor air quality solutions tailored for your home and business.
          </p>
        </div>
      </section>

      <TrustBar />

      <ServicesGrid />

      <EmergencyCTA />
    </div>
  );
}
