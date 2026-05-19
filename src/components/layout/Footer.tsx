import Link from "next/link";
import { siteData } from "@/lib/siteData";
import { Phone, MapPin, Mail } from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-navy text-slate-300 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div>
            <span className="font-heading font-bold text-2xl text-white block mb-4">
              US<span className="text-primary">Heating</span>
            </span>
            <p className="text-sm mb-6 text-slate-400">
              {siteData.description}
            </p>
            <div className="flex space-x-4">
              {siteData.socials.facebook && (
                <a href={siteData.socials.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">Facebook</span>
                </a>
              )}
              {siteData.socials.instagram && (
                <a href={siteData.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.008 3.752.052 9.613.438 9.961 11.374 9.961 11.374 0 2.43-.007 2.784-.051 3.752-.439 9.613-11.374 9.961-11.374 9.961-2.43 0-2.784-.008-3.752-.052-9.613-.439-9.961-11.374-9.961-11.374 0-2.43.007-2.784.051-3.752.439-9.613 11.374-9.961 11.374-9.961m0 2.315c-2.33 0-2.607.009-3.528.051-6.84.312-7.143 7.825-7.143 7.825 0 2.33.009 2.608.051 3.529.313 6.84 7.825 7.142 7.825 7.142 2.33 0 2.607-.008 3.529-.05 6.84-.313 7.142-7.825 7.142-7.825 0-2.33-.008-2.607-.05-3.528-.313-6.84-7.825-7.143-7.825-7.143m0 3.255a4.43 4.43 0 110 8.86 4.43 4.43 0 010-8.86m0 2.013a2.417 2.417 0 100 4.834 2.417 2.417 0 000-4.834m5.693-5.006a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">Instagram</span>
                </a>
              )}
              {siteData.socials.linkedin && (
                <a href={siteData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>
                  <span className="sr-only">LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link href="/financing" className="hover:text-white transition-colors">Financing</Link></li>
              <li><Link href="/maintenance" className="hover:text-white transition-colors">Comfort Club</Link></li>
              <li><Link href="/reviews" className="hover:text-white transition-colors">Reviews</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              {siteData.services.slice(0, 6).map(service => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className="hover:text-white transition-colors">
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-heading font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-primary mr-3 shrink-0 mt-0.5" />
                <a 
                  href="https://maps.google.com/?q=US+Heating+and+Air+Conditioning+Lewis+Center+OH" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors"
                >
                  {siteData.address}
                </a>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-primary mr-3 shrink-0" />
                <a href={`tel:${siteData.phoneNumeric}`} className="hover:text-white transition-colors">{siteData.phone}</a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-primary mr-3 shrink-0" />
                <a href={`mailto:${siteData.email}`} className="hover:text-white transition-colors">{siteData.email}</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-700/50 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {siteData.name}. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
