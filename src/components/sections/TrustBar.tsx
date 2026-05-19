import { Star, ShieldCheck, CreditCard, Clock, MapPin } from "lucide-react";

export default function TrustBar() {
  const items = [
    { icon: Star, text: "4.7 Star Rated" },
    { icon: ShieldCheck, text: "Licensed & Insured" },
    { icon: CreditCard, text: "Financing Available" },
    { icon: Clock, text: "Same-Day Service" },
    { icon: MapPin, text: "Locally Trusted" },
  ];

  return (
    <section className="bg-white border-b py-6 relative z-20 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-6">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-center space-x-2 text-slate-600">
                <Icon className="w-6 h-6 text-accent" />
                <span className="font-semibold text-sm md:text-base">{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
