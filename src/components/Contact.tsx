import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Car } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentLocation, bookTarget } from "@/context/LocationContext";
import { LocationToggle } from "@/components/LocationToggle";

export function Contact() {
  const loc = useCurrentLocation();
  const dropT = bookTarget(loc, "dropOff");
  const mobileT = bookTarget(loc, "mobile");

  return (
    <section
      id="contact"
      className="relative py-24 bg-ink text-ink-foreground overflow-hidden"
    >
      {/* Bold accent glow */}
      <div className="absolute -top-1/3 left-1/2 -translate-x-1/2 w-[60rem] h-[60rem] bg-primary/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 max-w-3xl text-center relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
        >
          Ready to Book?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black tracking-tight mb-4"
        >
          Let's get your ride <span className="text-primary">spotless.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-ink-muted text-lg mb-8 max-w-xl mx-auto"
        >
          Book online in minutes, or reach out directly — we're happy to answer any
          questions before you commit.
        </motion.p>

        {/* Location picker */}
        <div className="flex flex-col items-center gap-2 mb-8">
          <LocationToggle variant="onDark" />
          {loc.comingSoon && (
            <p className="text-sm text-primary font-semibold">
              {loc.name} is launching soon — call {loc.phoneDisplay} to book.
            </p>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-12"
        >
          {loc.comingSoon ? (
            <Button
              size="lg"
              className="rounded-full h-14 px-8 text-base font-bold uppercase tracking-wider shadow-lg shadow-primary/40"
              onClick={() => { window.location.href = loc.phoneHref; }}
            >
              <Phone className="w-4 h-4 mr-2" />
              Call to Book — {loc.name}
            </Button>
          ) : (
            <>
              <Button
                size="lg"
                className="rounded-full h-14 px-8 text-base font-bold uppercase tracking-wider shadow-lg shadow-primary/40"
                onClick={() => window.open(dropT.href, "_blank")}
              >
                <MapPin className="w-4 h-4 mr-2" />
                Book Drop-Off
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full h-14 px-8 text-base font-bold uppercase tracking-wider bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white"
                onClick={() => window.open(mobileT.href, "_blank")}
              >
                <Car className="w-4 h-4 mr-2" />
                Book Mobile
              </Button>
            </>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-ink-muted"
        >
          <a
            href={loc.phoneHref}
            className="flex items-center gap-2 hover:text-white transition-colors font-semibold"
          >
            <Phone className="w-4 h-4 text-primary" />
            {loc.phoneDisplay}
          </a>
          <span className="hidden sm:block text-white/20">|</span>
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-primary" />
            Drop-Off: {loc.dropOffAddress}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
