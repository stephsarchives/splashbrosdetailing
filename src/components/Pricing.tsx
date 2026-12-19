import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, MapPin, Car, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import { regularPrice } from "@/lib/utils";
import { useCurrentLocation, bookTarget } from "@/context/LocationContext";
import { LocationToggle } from "@/components/LocationToggle";

const sale = siteConfig.sale;

type CarPlanName = keyof (typeof siteConfig.locations)["wisconsin"]["carPrices"];

const pricingPlans: {
  name: CarPlanName;
  tagline: string;
  features: string[];
  sizeLabels: string[];
  popular: boolean;
}[] = [
  {
    name: "Exterior Refresh",
    tagline: "Keep the outside looking sharp",
    features: ["Hand Wash & Dry", "Wheel & Tire Cleaning", "Tire Shine", "Spray Wax", "Exterior Window Cleaning"],
    sizeLabels: ["Sedan / Coupe", "SUV / Truck", "Large SUV / 3-Row"],
    popular: false,
  },
  {
    name: "Complete Detail",
    tagline: "Inside & out — the full reset",
    features: ["Everything in Exterior Refresh", "Deep Interior Vacuum", "Shampoo Carpets & Seats", "Interior Deep Clean", "Leather Treatment (if applicable)", "Door Jambs Cleaned"],
    sizeLabels: ["Sedan / Coupe", "SUV / Truck", "Large SUV / 3-Row"],
    popular: true,
  },
  {
    name: "Interior Restoration",
    tagline: "Refresh and restore your cabin",
    features: ["Deep Vacuum", "Steam Cleaning", "Surface Wipe Down", "Leather Treatment", "Interior Windows", "Odor Removal"],
    sizeLabels: ["Sedan / Coupe", "SUV / Truck", "Large SUV / 3-Row"],
    popular: false,
  },
];

export function Pricing() {
  const [serviceType, setServiceType] = useState<"dropoff" | "mobile">("dropoff");
  const loc = useCurrentLocation();
  const target = bookTarget(loc, serviceType === "mobile" ? "mobile" : "dropOff");

  function handleBook() {
    if (target.newTab) window.open(target.href, "_blank");
    else window.location.href = target.href;
  }

  return (
    <section id="pricing" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          {sale.active && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4 shadow-md shadow-primary/30"
            >
              ☀ {sale.label} — {sale.percentOff}% Off
            </motion.div>
          )}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
          >
            Clear <span className="text-primary">Pricing</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg">
            Upfront costs based on vehicle size. Final price confirmed before we start.
          </p>
          <p className="text-sm text-primary mt-3 font-semibold">
            A $25 deposit is required to secure your appointment.
            {serviceType === "mobile" && (
              <span className="block text-muted-foreground font-normal mt-1">
                The {loc.mobileFee} mobile fee is added to your final balance at completion.
              </span>
            )}
          </p>
        </div>

        {/* Location Toggle */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">
            Choose Your Location
          </p>
          <LocationToggle />
          {loc.comingSoon && (
            <motion.div
              key={loc.id}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1 max-w-xl text-center text-sm px-5 py-3 rounded-2xl border border-primary/30 bg-primary/10 text-primary font-semibold"
            >
              {loc.name} is launching soon! Prices below are estimates — call or text{" "}
              <a href={loc.phoneHref} className="underline font-bold">{loc.phoneDisplay}</a>{" "}
              to book your Arizona detail.
            </motion.div>
          )}
        </div>

        {/* Service Type Toggle */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center mb-12 gap-4"
        >
          <p className="text-sm text-muted-foreground uppercase tracking-widest font-bold">
            Choose Your Service Type
          </p>
          <div className="flex gap-1 p-1 rounded-full border border-border bg-muted">
            <button
              onClick={() => setServiceType("dropoff")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                serviceType === "dropoff"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MapPin className="w-4 h-4" />
              Drop-Off
            </button>
            <button
              onClick={() => setServiceType("mobile")}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-200 ${
                serviceType === "mobile"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Car className="w-4 h-4" />
              Mobile — We Come to You
            </button>
          </div>

          {/* Info bar below toggle */}
          <motion.div
            key={serviceType + loc.id}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className={`text-sm px-5 py-2.5 rounded-full border flex items-center gap-2 ${
              serviceType === "mobile"
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-border bg-muted text-muted-foreground"
            }`}
          >
            {serviceType === "dropoff" ? (
              <>
                <MapPin className="w-4 h-4 shrink-0" />
                Drop your vehicle off at <span className="font-semibold text-foreground ml-1">{loc.dropOffAddress}</span>
              </>
            ) : (
              <>
                <Car className="w-4 h-4 shrink-0" />
                <span className="font-semibold">+{loc.mobileFee} mobile fee</span> — we come directly to your driveway
              </>
            )}
          </motion.div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan, idx) => {
            const prices = loc.carPrices[plan.name];
            const displayPrice = serviceType === "mobile" ? prices.mobile : prices.base;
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
                    plan.popular
                      ? "border-primary border-2 shadow-xl shadow-primary/10"
                      : "border-border shadow-sm hover:shadow-lg"
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-md shadow-primary/30 whitespace-nowrap">
                      Most Popular — Best Value
                    </div>
                  )}
                  <CardHeader className="text-center pb-6 pt-10 border-b border-border">
                    <CardTitle className="text-xl font-bold uppercase tracking-wide text-muted-foreground">
                      {plan.name}
                    </CardTitle>
                    <div className="mt-4 mb-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Starting at</p>
                      <div className="flex items-end justify-center gap-2">
                        {sale.active && (
                          <span className="text-2xl font-bold text-muted-foreground line-through decoration-destructive/70 decoration-2 pb-1">
                            {regularPrice(displayPrice, sale.percentOff)}
                          </span>
                        )}
                        <motion.span
                          key={serviceType + plan.name + loc.id}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                          className="text-5xl font-black text-primary"
                        >
                          {displayPrice}
                        </motion.span>
                      </div>
                    </div>
                    {sale.active && (
                      <p className="text-xs font-black text-primary uppercase tracking-wide">
                        You save {sale.percentOff}%
                      </p>
                    )}
                    {serviceType === "mobile" && (
                      <p className="text-xs text-primary/80 font-semibold">incl. {loc.mobileFee} mobile fee</p>
                    )}
                    <p className="text-sm text-primary mt-1">{plan.tagline}</p>
                  </CardHeader>

                  <CardContent className="flex-1 pt-6 space-y-6">
                    {/* Features */}
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start text-sm">
                          <Check className="w-5 h-5 text-primary mr-3 shrink-0" />
                          <span className="text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Vehicle Size Tiers */}
                    <div className="border-t border-border pt-4">
                      <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold mb-3">
                        Pricing by Vehicle Size
                      </p>
                      <ul className="space-y-2">
                        {plan.sizeLabels.map((label, i) => (
                          <li key={i} className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">{label}</span>
                            <span className={`font-semibold ${i === 0 ? "text-primary" : "text-foreground/80"}`}>
                              {i === 0 ? displayPrice : prices.sizes[i - 1]}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>

                  <CardFooter>
                    <Button
                      className="w-full rounded-full h-12 text-md font-bold uppercase tracking-wider"
                      variant={plan.popular ? "default" : "outline"}
                      onClick={handleBook}
                      data-testid={`btn-book-${plan.name.toLowerCase().replace(/\s/g, "-")}`}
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
      </div>
    </section>
  );
}
