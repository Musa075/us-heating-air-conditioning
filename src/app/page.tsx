import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import MaintenanceSection from "@/components/sections/MaintenanceSection";
import FinancingSection from "@/components/sections/FinancingSection";
import Testimonials from "@/components/sections/Testimonials";
import ServiceAreas from "@/components/sections/ServiceAreas";
import EmergencyCTA from "@/components/sections/EmergencyCTA";
import AboutPreview from "@/components/sections/AboutPreview";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesGrid />
      <WhyChooseUs />
      <MaintenanceSection />
      <FinancingSection />
      <Testimonials />
      <ServiceAreas />
      <EmergencyCTA />
      <AboutPreview />
      <ContactSection />
    </>
  );
}
