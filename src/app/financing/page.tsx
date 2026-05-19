import { constructMetadata } from "@/lib/seo";
import FinancingSection from "@/components/sections/FinancingSection";
import EmergencyCTA from "@/components/sections/EmergencyCTA";

export const metadata = constructMetadata({
  title: "HVAC Financing Options | US Heating and Air Conditioning",
  description: "Flexible financing options for your new HVAC system in Lewis Center. Apply today for low monthly payments.",
});

export default function FinancingPage() {
  return (
    <>
      <div className="bg-navy py-12 text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">Financing Options</h1>
        </div>
      </div>
      
      <FinancingSection />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl text-center">
          <h2 className="text-3xl font-heading font-bold text-navy mb-6">How the Process Works</h2>
          <div className="space-y-8 text-left mt-12">
            <div className="flex">
              <div className="w-12 h-12 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">1</div>
              <div>
                <h3 className="text-xl font-bold text-navy mb-2">Get an Estimate</h3>
                <p className="text-slate-600">Schedule a free consultation with one of our comfort advisors. We'll assess your home and provide a detailed, upfront quote for your new system.</p>
              </div>
            </div>
            <div className="flex">
              <div className="w-12 h-12 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">2</div>
              <div>
                <h3 className="text-xl font-bold text-navy mb-2">Apply for Financing</h3>
                <p className="text-slate-600">Fill out a quick and secure paperless application with our lending partners. Approvals are often instant.</p>
              </div>
            </div>
            <div className="flex">
              <div className="w-12 h-12 shrink-0 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl mr-6">3</div>
              <div>
                <h3 className="text-xl font-bold text-navy mb-2">Enjoy Your Comfort</h3>
                <p className="text-slate-600">Once approved, we schedule your installation. You get to enjoy a comfortable, energy-efficient home while making affordable monthly payments.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <EmergencyCTA />
    </>
  );
}
