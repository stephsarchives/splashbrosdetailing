import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Droplet, Car, Check } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const services = [
  {
    title: "Exterior Refresh",
    description: "A thorough exterior hand wash, wheel cleaning, tire dressing, and spray wax for a glossy protective finish.",
    icon: Droplet,
    features: ["Hand Wash & Dry", "Wheel & Tire Cleaning", "Tire Shine", "Exterior Window Cleaning", "Spray Wax"],
    popular: false,
  },
  {
    title: "Complete Detail",
    description: "Our signature package and best value — a complete reset inside and out. This is the one most customers choose.",
    icon: Sparkles,
    features: ["Full Exterior Wash", "Clay Bar Treatment", "Full Interior Deep Clean", "Odor Elimination", "Tire Shine"],
    popular: true,
  },
  {
    title: "Interior Restoration",
    description: "Complete interior rejuvenation. Deep vacuuming, stain removal, leather conditioning, and plastic UV protection.",
    icon: Car,
    features: ["Deep Vacuum", "Steam Cleaning", "Leather Treatment", "Interior Windows", "Odor Removal"],
    popular: false,
  },
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            What We Do
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
          >
            Our <span className="text-primary">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Professional-grade detailing tailored to your vehicle's needs — inside, outside, or both.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="h-full relative"
              >
                {service.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 bg-primary text-primary-foreground px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-md shadow-primary/30 whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <Card
                  className={`h-full rounded-2xl flex flex-col transition-all duration-300 ${
                    service.popular
                      ? "border-primary border-2 shadow-xl shadow-primary/10"
                      : "border-border shadow-sm hover:shadow-lg hover:-translate-y-1"
                  }`}
                >
                  <CardHeader className="pb-4">
                    <div className="mb-4 bg-primary/10 w-14 h-14 flex items-center justify-center rounded-xl">
                      <Icon className="w-7 h-7 text-primary" />
                    </div>
                    <CardTitle className="text-xl font-bold tracking-tight leading-tight">
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-sm mt-2 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <ul className="space-y-2.5">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center text-sm text-foreground/80">
                          <Check className="w-4 h-4 text-primary mr-2.5 shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
