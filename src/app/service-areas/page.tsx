import { Metadata } from "next";
import Link from "next/link";
import { siteData } from "@/lib/siteData";
import { constructMetadata } from "@/lib/seo";
import TrustBar from "@/components/sections/TrustBar";
import EmergencyCTA from "@/components/sections/EmergencyCTA";

export const metadata: Metadata = constructMetadata({
  title: `Our Service Areas | ${siteData.name}`,
  description: `Find out where ${siteData.name} provides expert heating and cooling services in Central Ohio. We cover Lewis Center, Columbus, Dublin, and more.`,
});

export default function ServiceAreasPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-navy text-white pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our HVAC Service Areas</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Providing reliable heating, cooling, and indoor air quality services across Central Ohio communities.
          </p>
        </div>
      </section>

      <TrustBar />

      <div className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center my-12">
          <h2 className="text-3xl font-heading font-bold text-navy mb-6">Cities We Proudly Serve</h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-12">
            If you are located in or near any of the cities listed below, we are ready to serve you. Click on your city to learn more about our local service offerings.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {siteData.serviceAreas.map((area) => {
              const slug = area.toLowerCase().replace(/ /g, "-");
              return (
                <Link
                  key={area}
                  href={`/service-areas/${slug}`}
                  className="p-6 rounded-xl border border-slate-200 hover:border-primary hover:shadow-lg transition-all duration-300 bg-white font-medium text-navy text-lg text-center flex items-center justify-center min-h-[100px]"
                >
                  {area}
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      <EmergencyCTA />
    </div>
  );
}
