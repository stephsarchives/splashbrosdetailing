import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative w-full h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero.png"
          alt="Gleaming sports car professionally detailed"
          className="w-full h-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/60 bg-gradient-to-t from-background via-background/80 to-transparent" />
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
            className="inline-block border border-primary/40 bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest px-4 py-2 mb-6"
          >
            Mobile & Drop-Off Detailing
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-[1.05] text-balance">
            SHOWROOM SHINE,
            <br className="hidden sm:block" />{" "}
            <span className="text-primary">DELIVERED.</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto font-light">
            Premium mobile and drop-off detailing for cars and boats. Meticulous care, professional products, and a flawless finish without you lifting a finger.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto text-lg h-14 px-8 font-semibold rounded-none tracking-wide uppercase shadow-[0_0_20px_rgba(4,146,219,0.4)] hover:shadow-[0_0_30px_rgba(4,146,219,0.6)] transition-all"
              onClick={() =>
                window.open(
                  "https://cal.com/stephen-davis-tcn1d6/car-detailing-booking-drop-off",
                  "_blank"
                )
              }
              data-testid="hero-book-btn"
            >
              Book Your Detail
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg h-14 px-8 font-semibold rounded-none tracking-wide uppercase bg-transparent text-white border-white/30 hover:bg-white/10"
              onClick={() =>
                document.getElementById("services")?.scrollIntoView({ behavior: "smooth" })
              }
              data-testid="hero-services-btn"
            >
              View Services
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <div className="w-[2px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
