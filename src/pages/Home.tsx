import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Gallery } from "@/components/Gallery";
import { Pricing } from "@/components/Pricing";
import { BoatDetail } from "@/components/BoatDetail";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { Policy } from "@/components/Policy";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";

const navLinks = [
  { label: "Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "Boats", id: "boats" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const BOOKING_LINK = siteConfig.booking.dropOff;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main className="min-h-screen bg-background text-foreground dark">
      {/* Navigation / Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-white/5">
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <div className="text-xl md:text-2xl font-black tracking-tight uppercase">
            SPLASH <span className="text-primary">BROS</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider text-muted-foreground">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => window.open(BOOKING_LINK, "_blank")}
              className="text-primary hover:text-white transition-colors"
            >
              Book Now
            </button>
          </nav>

          {/* Mobile: hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden bg-background border-t border-white/5"
            >
              <nav className="flex flex-col px-6 py-4 gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-left text-sm font-bold uppercase tracking-wider text-muted-foreground hover:text-white transition-colors py-3 border-b border-white/5"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => { window.open(BOOKING_LINK, "_blank"); setMenuOpen(false); }}
                  className="text-left text-sm font-bold uppercase tracking-wider text-primary hover:text-white transition-colors py-3"
                >
                  Book Now
                </button>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <WhyChooseUs />
      <FeaturedWork />
      <Gallery />
      <Pricing />
      <BoatDetail />
      <Reviews />
      <FAQ />
      <Policy />
      <Contact />
      <Footer />

      {/* Spacer so the sticky mobile bar never covers footer content */}
      <div className="h-16 md:hidden" aria-hidden="true" />

      {/* Sticky mobile call-to-action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-background/95 backdrop-blur-md border-t border-white/10 px-3 py-2.5 flex gap-2">
        <a
          href="tel:6029350547"
          className="flex items-center justify-center gap-2 px-4 h-12 border border-white/20 text-white text-sm font-bold uppercase tracking-wider"
          aria-label="Call Splash Bros Detailing"
        >
          <Phone className="w-4 h-4" />
          Call
        </a>
        <button
          onClick={() => window.open(BOOKING_LINK, "_blank")}
          className="flex-1 flex items-center justify-center gap-2 h-12 bg-primary text-white text-sm font-bold uppercase tracking-wider shadow-[0_0_20px_rgba(4,146,219,0.4)]"
          data-testid="sticky-book-btn"
        >
          <CalendarCheck className="w-4 h-4" />
          Book Your Detail
        </button>
      </div>
    </main>
  );
}
