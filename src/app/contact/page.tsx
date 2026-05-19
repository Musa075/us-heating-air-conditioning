import { constructMetadata } from "@/lib/seo";
import ContactSection from "@/components/sections/ContactSection";
import Image from "next/image";

export const metadata = constructMetadata({
  title: "Contact Us | US Heating and Air Conditioning",
  description: "Get in touch with US Heating and Air Conditioning for HVAC service, repair, or free estimates in Lewis Center, OH.",
});

export default function ContactPage() {
  return (
    <>
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero-home.png"
            alt="Contact US Heating and Air Conditioning"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-navy/80 mix-blend-multiply" />
        </div>

        <div className="container relative z-10 mx-auto px-4 text-center text-white mt-16">
          <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl mb-4">
            Contact Us
          </h1>
          <p className="text-lg md:text-xl font-medium max-w-2xl mx-auto opacity-90 text-slate-200">
            We are here 24/7 to solve your heating, cooling, and air quality issues.
          </p>
        </div>
      </section>
      
      <ContactSection />
      
      {/* Map Section */}
      <section className="h-[450px] w-full relative">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3048.5756672099706!2d-83.00963329999999!3d40.174000500000005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8838f3e6aa02e489%3A0xba60ae91edee6e07!2sUS%20Heating%20and%20Air%20Conditioning!5e0!3m2!1sen!2s!4v1779173161318!5m2!1sen!2s" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={false} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0"
        ></iframe>
      </section>
    </>
  );
}
