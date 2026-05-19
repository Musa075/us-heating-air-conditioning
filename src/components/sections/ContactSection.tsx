"use client";

import { siteData } from "@/lib/siteData";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Mail, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="py-24 bg-soft-bg relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-4">
            Contact <span className="text-primary">US Heating</span>
          </h2>
          <p className="text-lg text-slate-600">
            Need service right away or looking for a quote? Fill out the form or give us a call. We're here to help.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
          
          {/* Contact Info Side */}
          <div className="w-full lg:w-1/3 bg-navy text-white p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold font-heading mb-8">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-primary mr-4 shrink-0" />
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Call Us (24/7)</p>
                    <a href={`tel:${siteData.phoneNumeric}`} className="text-lg font-bold hover:text-primary transition-colors">
                      {siteData.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-primary mr-4 shrink-0" />
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Location</p>
                    <p className="text-lg">{siteData.address}</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-primary mr-4 shrink-0" />
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Email</p>
                    <a href={`mailto:${siteData.email}`} className="text-lg hover:text-primary transition-colors">
                      {siteData.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-primary mr-4 shrink-0" />
                  <div>
                    <p className="text-sm text-slate-400 font-medium">Hours</p>
                    <p className="text-lg">{siteData.hours.weekdays}</p>
                    <p className="text-accent font-semibold">{siteData.hours.weekend}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="w-full lg:w-2/3 p-10 lg:p-14">
            <h3 className="text-2xl font-bold font-heading text-navy mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-semibold text-slate-700">Full Name</label>
                  <Input id="name" placeholder="John Doe" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-slate-700">Phone Number</label>
                  <Input id="phone" type="tel" placeholder="(614) 555-0123" className="bg-slate-50 border-slate-200 focus-visible:ring-primary h-12" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-semibold text-slate-700">Service Needed</label>
                <select id="service" className="flex h-12 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                  <option value="">Select a service...</option>
                  <option value="repair">AC or Furnace Repair</option>
                  <option value="install">New System Installation</option>
                  <option value="maintenance">Maintenance / Tune-up</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-semibold text-slate-700">How can we help?</label>
                <Textarea id="message" placeholder="Please describe your issue..." className="min-h-[120px] bg-slate-50 border-slate-200 focus-visible:ring-primary" />
              </div>

              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary/90 text-white font-bold h-14 text-lg">
                Request Service
              </Button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
