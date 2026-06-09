import React from "react";
import { motion } from "framer-motion";
import { Check, Anchor, Sailboat, Ship, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";

const BOAT_BOOKING_LINK = siteConfig.booking.boat;

const boatPackages: {
  size: string;
  length: string;
  price: string;
  icon: LucideIcon;
  popular?: boolean;
  features: string[];
}[] = [
  {
    size: "Small",
    length: "Under 18 ft",
    price: "$200",
    icon: Sailboat,
    features: [
      "Full exterior hand wash",
      "Hull scrub & rinse",
      "Deck & cockpit wipe-down",
      "Window & windshield cleaning",
      "Interior vacuum & wipe",
    ],
  },
  {
    size: "Mid-Size",
    length: "18 – 25 ft",
    price: "$350",
    icon: Ship,
    popular: true,
    features: [
      "Full exterior hand wash",
      "Hull scrub & rinse",
      "Deck & cockpit deep clean",
      "Window & windshield cleaning",
      "Interior vacuum & shampoo",
      "Vinyl & upholstery treatment",
    ],
  },
  {
    size: "Large",
    length: "25 ft & up",
    price: "$500",
    icon: Anchor,
    features: [
      "Full exterior hand wash",
      "Hull scrub & rinse",
      "Full deck & cockpit deep clean",
      "Window & windshield cleaning",
      "Interior vacuum & shampoo",
      "Vinyl & upholstery treatment",
      "Cabin cleaning (if applicable)",
    ],
  },
];

export function BoatDetail() {
  return (
    <section id="boats" className="py-24 bg-muted/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 mb-5"
          >
            <Anchor className="w-3.5 h-3.5" />
            Now Available
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tight mb-4"
          >
            Boat <span className="text-primary">Detailing</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-xl mx-auto mb-4"
          >
            The same attention to detail we give your car — applied to your boat. Priced by size, no surprises.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-sm text-primary font-semibold"
          >
            A $25 deposit is required to secure your appointment.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {boatPackages.map((pkg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="h-full"
            >
              <Card
                className={`h-full flex flex-col rounded-2xl bg-card relative transition-all duration-300 ${
                  pkg.popular
                    ? "border-primary border-2 shadow-xl shadow-primary/10"
                    : "border-border shadow-sm hover:shadow-lg"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-md shadow-primary/30 whitespace-nowrap">
                    Most Common
                  </div>
                )}

                <CardHeader className="text-center pb-6 pt-10 border-b border-border">
                  <div className="mx-auto mb-4 w-14 h-14 flex items-center justify-center rounded-full bg-primary/10 ring-1 ring-primary/20">
                    <pkg.icon className="w-7 h-7 text-primary" />
                  </div>
                  <CardTitle className="text-2xl font-black uppercase tracking-wide">
                    {pkg.size}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">{pkg.length}</p>
                  <div className="mt-5">
                    <span className="text-5xl font-black">{pkg.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2 italic">
                    Price may vary based on condition
                  </p>
                </CardHeader>

                <CardContent className="flex-1 pt-6">
                  <ul className="space-y-3">
                    {pkg.features.map((f, i) => (
                      <li key={i} className="flex items-start text-sm">
                        <Check className="w-4 h-4 text-primary mr-3 shrink-0 mt-0.5" />
                        <span className="text-foreground/80">{f}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>

                <CardFooter>
                  <Button
                    className="w-full rounded-full h-12 font-bold uppercase tracking-wider"
                    variant={pkg.popular ? "default" : "outline"}
                    onClick={() => window.open(BOAT_BOOKING_LINK, "_blank")}
                  >
                    Book Now — $25 Deposit
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          Have questions about your specific boat?{" "}
          <a href="tel:6029350547" className="text-primary hover:underline font-semibold">
            Call or text 602-935-0547
          </a>{" "}
          before booking.
        </motion.p>
      </div>
    </section>
  );
}
