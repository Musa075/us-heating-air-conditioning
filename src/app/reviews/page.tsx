import { Metadata } from "next";
import { siteData } from "@/lib/siteData";
import Testimonials from "@/components/sections/Testimonials";
import TrustBar from "@/components/sections/TrustBar";
import EmergencyCTA from "@/components/sections/EmergencyCTA";

export const metadata: Metadata = {
  title: `Customer Reviews | ${siteData.name}`,
  description: `Read what our customers have to say about ${siteData.name}'s heating and cooling services in ${siteData.serviceAreas[0]} and surrounding areas.`,
};

export default function ReviewsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-navy text-white pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Customer Reviews</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Don't just take our word for it. See why homeowners trust {siteData.name} for all their HVAC needs.
          </p>
        </div>
      </section>

      <TrustBar />

      <div className="py-16">
        <Testimonials />
      </div>

      <EmergencyCTA />
    </div>
  );
}
