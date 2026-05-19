import { constructMetadata } from "@/lib/seo";
import Image from "next/image";
import EmergencyCTA from "@/components/sections/EmergencyCTA";

export const metadata = constructMetadata({
  title: "About Us | US Heating and Air Conditioning",
  description: "Learn about our family-owned HVAC business serving Lewis Center and Central Ohio with honesty and excellence.",
});

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <section className="bg-navy py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">About US Heating</h1>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">Your trusted family-owned HVAC partner in Lewis Center, OH.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="prose prose-lg max-w-none text-slate-600">
            <h2 className="text-3xl font-heading font-bold text-navy mb-6">Our Story</h2>
            <p className="mb-6">
              US Heating and Air Conditioning was founded on a simple principle: to provide the highest quality heating and cooling services with unwavering honesty and integrity. As a family-owned business operating right here in Lewis Center, we understand that our customers are also our neighbors.
            </p>
            <p className="mb-8">
              For over 15 years, we have been dedicated to keeping Central Ohio homes and businesses comfortable year-round. Our team of highly trained, licensed technicians is passionate about their craft and committed to delivering solutions that not only fix the immediate problem but also improve the long-term efficiency and health of your home.
            </p>

            <div className="grid md:grid-cols-2 gap-8 my-12">
              <div className="relative h-[300px] rounded-xl overflow-hidden shadow-lg">
                <Image src="/images/hero-home.png" alt="Our Team" fill className="object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <h3 className="text-2xl font-heading font-bold text-navy mb-4">Our Mission</h3>
                <p className="mb-4">
                  To deliver premium HVAC services that prioritize our customers' comfort, safety, and budget. We strive to build long-lasting relationships through transparency, reliability, and superior craftsmanship.
                </p>
                <ul className="list-disc pl-5 space-y-2 text-slate-700 font-medium">
                  <li>Honest, upfront pricing</li>
                  <li>100% satisfaction guarantee</li>
                  <li>Continuous technician training</li>
                  <li>Community-focused approach</li>
                </ul>
              </div>
            </div>
            
            <h2 className="text-3xl font-heading font-bold text-navy mb-6">Certifications & Trust</h2>
            <p>
              We don't just say we're the best; we have the credentials to back it up. Our technicians are NATE-certified, ensuring they have the highest level of training in the HVAC industry. We are fully licensed, bonded, and insured in the state of Ohio. When you choose US Heating and Air Conditioning, you are choosing peace of mind.
            </p>
          </div>
        </div>
      </section>

      <EmergencyCTA />
    </>
  );
}
