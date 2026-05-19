"use client";

import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { motion } from "framer-motion";

export default function Testimonials() {
  const reviews = [
    {
      name: "Sarah Jenkins",
      date: "2 weeks ago",
      text: "US Heating came out to fix our AC in the middle of a heatwave. The technician was polite, explained the issue clearly, and had it running in under an hour. Highly recommend!",
      rating: 5,
    },
    {
      name: "Mark Thompson",
      date: "1 month ago",
      text: "We had a new furnace and heat pump installed. The crew was professional, laid down drop cloths to protect our floors, and the new system is incredibly quiet and efficient.",
      rating: 5,
    },
    {
      name: "Emily Davis",
      date: "3 months ago",
      text: "Joined the Comfort Club last year and it's been great. They catch small issues before they become big problems. Trustworthy local company.",
      rating: 5,
    },
    {
      name: "Robert Wilson",
      date: "4 months ago",
      text: "Fast response when our heater died in January. Pricing was fair and transparent. Will definitely use them again for any HVAC needs.",
      rating: 5,
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-navy mb-4">
              What Our <span className="text-primary">Customers Say</span>
            </h2>
            <p className="text-lg text-slate-600">
              Don't just take our word for it. Read why homeowners in Lewis Center trust us for their heating and cooling needs.
            </p>
          </motion.div>
        </div>

        <div className="max-w-5xl mx-auto px-12 relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {reviews.map((review, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                  <div className="p-1">
                    <Card className="h-full bg-slate-50 border-none shadow-sm hover:shadow-md transition-shadow">
                      <CardContent className="p-6 flex flex-col h-full">
                        <div className="flex space-x-1 mb-4">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                          ))}
                        </div>
                        <p className="text-slate-700 italic mb-6 flex-grow">"{review.text}"</p>
                        <div>
                          <p className="font-bold text-navy">{review.name}</p>
                          <p className="text-sm text-slate-500">{review.date}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-12 bg-white text-navy hover:bg-slate-100 hover:text-primary border-slate-200" />
            <CarouselNext className="-right-12 bg-white text-navy hover:bg-slate-100 hover:text-primary border-slate-200" />
          </Carousel>
        </div>
      </div>
    </section>
  );
}
