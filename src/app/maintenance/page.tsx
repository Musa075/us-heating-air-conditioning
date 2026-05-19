import { constructMetadata } from "@/lib/seo";
import MaintenanceSection from "@/components/sections/MaintenanceSection";
import EmergencyCTA from "@/components/sections/EmergencyCTA";

export const metadata = constructMetadata({
  title: "Comfort Club Maintenance Plan | US Heating and Air Conditioning",
  description: "Join the Comfort Club for priority scheduling, discounts, and preventative maintenance on your HVAC system.",
});

export default function MaintenancePage() {
  return (
    <>
      <div className="bg-navy py-12 text-center relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white">Maintenance Plans</h1>
        </div>
      </div>
      
      <MaintenanceSection />
      
      <EmergencyCTA />
    </>
  );
}
