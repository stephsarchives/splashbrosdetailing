import React from "react";
import { motion } from "framer-motion";
import { Check, Anchor, Sailboat, Ship, Phone, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { regularPrice } from "@/lib/utils";
import { useCurrentLocation, bookTarget } from "@/context/LocationContext";
import boatExterior from "../assets/gallery/boat-exterior-1.webp";
import boatInterior from "../assets/gallery/boat-interior.webp";

const sale = siteConfig.sale;

type BoatSize = keyof (typeof siteConfig.locations)["wisconsin"]["boatPrices"];

const boatPackages: {
  size: BoatSize;
  length: string;
  icon: LucideIcon;
  popular?: boolean;
  features: string[];
}[] = [
  {
    size: "Small",
    length: "Under 18 ft",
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
  const loc = useCurrentLocation();
  const target = bookTarget(loc, "boat");

  function handleBook() {
    if (target.newTab) window.open(target.href, "_blank");
    else window.location.href = target.href;
  }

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
          {loc.comingSoon && (
            <p className="text-sm text-primary font-semibold mt-2">
              Boat detailing in {loc.name} is launching soon — call{" "}
              <a href={loc.phoneHref} className="underline font-bold">{loc.phoneDisplay}</a> to book.
            </p>
          )}
        </div>

        {/* Boat feature imagery */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto mb-16"
        >
          <figure className="relative sm:col-span-2 overflow-hidden rounded-2xl shadow-lg aspect-[16/10]">
            <img
              src={boatExterior}
              alt="Freshly detailed red pontoon boat with a clean, glossy finish"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
            <figcaption className="absolute bottom-0 left-0 p-5 md:p-6">
              <p className="text-white font-black text-xl md:text-2xl tracking-tight leading-tight">
                Pontoons, bowriders &amp; more
              </p>
              <p className="text-white/75 text-sm mt-1">
                The same showroom-level care we give cars — on the water.
              </p>
            </figcaption>
          </figure>
          <figure className="relative overflow-hidden rounded-2xl shadow-lg aspect-[16/10] sm:aspect-auto">
            <img
              src={boatInterior}
              alt="Detailed boat interior with clean, conditioned seating"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <figcaption className="absolute bottom-0 left-0 p-4 text-white text-sm font-bold uppercase tracking-wider">
              Interiors too
            </figcaption>
          </figure>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {boatPackages.map((pkg, idx) => {
            const price = loc.boatPrices[pkg.size];
            return (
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
                    <div className="mt-5 flex items-end justify-center gap-2">
                      {sale.active && (
                        <span className="text-2xl font-bold text-muted-foreground line-through decoration-destructive/70 decoration-2 pb-1">
                          {regularPrice(price, sale.percentOff)}
                        </span>
                      )}
                      <span className="text-5xl font-black text-primary">{price}</span>
                    </div>
                    {sale.active && (
                      <p className="text-xs font-black text-primary uppercase tracking-wide mt-1">
                        {sale.label} · save {sale.percentOff}%
                      </p>
                    )}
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
                      onClick={handleBook}
                    >
                      {target.callToBook ? (
                        <>
                          <Phone className="w-4 h-4 mr-2" />
                          Call to Book
                        </>
                      ) : (
                        "Book Now — $25 Deposit"
                      )}
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          Have questions about your specific boat?{" "}
          <a href={loc.phoneHref} className="text-primary hover:underline font-semibold">
            Call or text {loc.phoneDisplay}
          </a>{" "}
          before booking.
        </motion.p>
      </div>
    </section>
  );
}
