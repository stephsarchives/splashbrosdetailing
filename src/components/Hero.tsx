import React from "react";
import { motion } from "framer-motion";
import { Star, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCurrentLocation, bookTarget } from "@/context/LocationContext";
import { LocationToggle } from "@/components/LocationToggle";

export function Hero() {
  const loc = useCurrentLocation();
  const target = bookTarget(loc, "dropOff");

  function handleBook() {
    if (target.newTab) window.open(target.href, "_blank");
    else window.location.href = target.href;
  }

  return (
    <section className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-ink pt-32 pb-12">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.webp"
          alt="Gleaming car professionally detailed to a showroom shine"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        {/* Dark scrim for text legibility + fade into the white section below */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/55 to-black/70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm text-white text-xs font-bold uppercase tracking-widest px-4 py-2 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Car &amp; Boat Detailing · {loc.name}
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-[1.04] text-balance">
            Showroom shine,
            <br className="hidden sm:block" />{" "}
            <span className="text-primary">delivered to you.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto font-light">
            Premium mobile &amp; drop-off detailing for cars and boats. Meticulous
            care, professional products, and a flawless finish — without you lifting
            a finger.
          </p>

          {/* Location picker */}
          <div className="flex flex-col items-center gap-2 mb-8">
            <p className="text-white/60 text-xs uppercase tracking-widest font-bold">Choose your area</p>
            <LocationToggle variant="onDark" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button
              size="lg"
              className="w-full sm:w-auto text-base h-14 px-8 font-bold rounded-full tracking-wide uppercase shadow-lg shadow-primary/40 hover:shadow-xl hover:shadow-primary/50 transition-all"
              onClick={handleBook}
              data-testid="hero-book-btn"
            >
              {target.callToBook ? (
                <>
                  <Phone className="w-4 h-4 mr-2" />
                  Call to Book
                </>
              ) : (
                "Book Your Detail"
              )}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-base h-14 px-8 font-bold rounded-full tracking-wide uppercase bg-white/5 text-white border-white/30 hover:bg-white/15 hover:text-white"
              onClick={() =>
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
              }
              data-testid="hero-services-btn"
            >
              View Services
            </Button>
          </div>

          {/* Trust line */}
          <div className="mt-8 flex items-center justify-center gap-2 text-white/80 text-sm">
            <span className="flex">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              ))}
            </span>
            <span className="font-medium">Locally owned &amp; fully insured</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
