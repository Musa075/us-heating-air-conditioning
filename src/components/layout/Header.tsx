"use client";

import { useState } from "react";
import Link from "next/link";
import { siteData } from "@/lib/siteData";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, Phone, ChevronDown } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center relative overflow-hidden shadow-md group-hover:scale-105 transition-transform duration-200 border border-slate-200/10">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10" />
            <svg className="w-6 h-6 relative z-10" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Flame (Heating) */}
              <path d="M10.5 5C10.5 5 13 8 13 11C13 12.5 12 14 10.5 14C9.2 14 8.7 13 8.3 12.5C7.9 12 7.5 11 7.5 11C7.5 11 7 12.5 7 13.5C7 15 7.8 17 10 17C12.2 17 14 15 14 12.5C14 9.5 10.5 5 10.5 5Z" fill="#F97316" />
              {/* Snowflake/Ice Crystals (Cooling) */}
              <path d="M14 8.5L17.5 12M17.5 12L14 15.5M17.5 12H11" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M18.5 8V9M18.5 15V16" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-heading font-bold text-xl tracking-tight text-navy flex flex-col justify-center leading-none">
            <span className="flex items-center">US<span className="text-primary ml-0.5">Heating</span></span>
            <span className="text-[10px] text-slate-500 font-sans font-semibold tracking-wider mt-0.5 uppercase">
              &amp; Air Conditioning
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          
          <div 
            className="relative"
            onMouseEnter={() => setIsServicesOpen(true)}
            onMouseLeave={() => setIsServicesOpen(false)}
          >
            <button className="hover:text-primary transition-colors cursor-pointer outline-none flex items-center gap-1 py-2 font-medium">
              Services <ChevronDown className="w-4 h-4" />
            </button>
            {isServicesOpen && (
              <div className="absolute left-0 mt-0 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <Link 
                  href="/services" 
                  onClick={() => setIsServicesOpen(false)}
                  className="block px-4 py-2 text-sm font-semibold text-navy hover:bg-slate-50 hover:text-primary transition-colors"
                >
                  All Services
                </Link>
                <div className="border-t border-slate-100 my-1" />
                {siteData.services.map((service) => (
                  <Link 
                    key={service.slug} 
                    href={`/services/${service.slug}`}
                    onClick={() => setIsServicesOpen(false)}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors"
                  >
                    {service.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/financing" className="hover:text-primary transition-colors">Financing</Link>
          <Link href="/maintenance" className="hover:text-primary transition-colors">Maintenance Plans</Link>
          <Link href="/about" className="hover:text-primary transition-colors">About</Link>
          <Link href="/reviews" className="hover:text-primary transition-colors">Reviews</Link>
          <Link href="/contact" className="hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="hidden lg:flex items-center space-x-4">
          <a href={`tel:${siteData.phoneNumeric}`} className="flex items-center text-primary font-bold hover:text-navy transition-colors">
            <Phone className="w-4 h-4 mr-2" />
            {siteData.phone}
          </a>
          <Button render={<Link href="/contact" />} className="bg-accent hover:bg-accent/90 text-white font-bold">
            Schedule Service
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <a href={`tel:${siteData.phoneNumeric}`} className="mr-4 text-primary">
            <Phone className="w-5 h-5" />
          </a>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={
              <Button variant="ghost" size="icon" className="hover:bg-slate-100">
                <Menu className="w-6 h-6 text-navy" />
              </Button>
            } />
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="flex flex-col space-y-4 mt-8">
                <Link href="/" onClick={() => setIsOpen(false)} className="text-lg font-medium">Home</Link>
                <div className="flex flex-col space-y-2">
                  <span className="text-lg font-medium text-slate-500">Services</span>
                  <div className="pl-4 flex flex-col space-y-2 border-l-2 border-slate-100">
                    <Link href="/services" onClick={() => setIsOpen(false)} className="text-base text-slate-600 font-semibold">All Services</Link>
                    {siteData.services.map((service) => (
                      <Link key={service.slug} href={`/services/${service.slug}`} onClick={() => setIsOpen(false)} className="text-base text-slate-600">
                        {service.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link href="/financing" onClick={() => setIsOpen(false)} className="text-lg font-medium">Financing</Link>
                <Link href="/maintenance" onClick={() => setIsOpen(false)} className="text-lg font-medium">Maintenance Plans</Link>
                <Link href="/about" onClick={() => setIsOpen(false)} className="text-lg font-medium">About</Link>
                <Link href="/reviews" onClick={() => setIsOpen(false)} className="text-lg font-medium">Reviews</Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="text-lg font-medium">Contact</Link>
                <Button render={<Link href="/contact" onClick={() => setIsOpen(false)} />} className="mt-4 bg-accent hover:bg-accent/90 text-white font-bold w-full">
                  Schedule Service
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
