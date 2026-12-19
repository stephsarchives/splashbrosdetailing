import React, { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, CalendarCheck, Sun } from "lucide-react";
import { Hero } from "@/components/Hero";
import { Services } from "@/components/Services";
import { Stats } from "@/components/Stats";
import { HowItWorks } from "@/components/HowItWorks";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { FeaturedWork } from "@/components/FeaturedWork";
import { Gallery } from "@/components/Gallery";
import { Pricing } from "@/components/Pricing";
import { AddOns } from "@/components/AddOns";
import { BoatDetail } from "@/components/BoatDetail";
import { Reviews } from "@/components/Reviews";
import { FAQ } from "@/components/FAQ";
import { Policy } from "@/components/Policy";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { siteConfig } from "@/config/site";
import { useCurrentLocation, bookTarget } from "@/context/LocationContext";

const navLinks = [
  { label: "Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "Boats", id: "boats" },
  { label: "FAQ", id: "faq" },
  { label: "Contact", id: "contact" },
];

const sale = siteConfig.sale;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const loc = useCurrentLocation();
  const bookT = bookTarget(loc, "dropOff");

  const handleBook = () => {
    if (bookT.newTab) window.open(bookT.href, "_blank");
    else window.location.href = bookT.href;
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  // The header sits over the dark hero at the top (light text), then turns into
  // a solid white bar once you scroll into the light content (dark text).
  const onHero = !scrolled && !menuOpen;

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* Sale announcement bar */}
      {sale.active && (
        <button
          onClick={handleBook}
          className="fixed top-0 inset-x-0 z-[60] h-10 w-full bg-gradient-to-r from-primary via-sky-500 to-primary text-white flex items-center justify-center gap-2 px-4 text-center hover:brightness-110 transition"
          aria-label={`${sale.label}: ${sale.blurb}. ${sale.cta}`}
        >
          <Sun className="w-4 h-4 shrink-0 animate-pulse" />
          <span className="text-[11px] sm:text-sm font-bold uppercase tracking-wide truncate">
            <span className="font-black">{sale.label}</span> — {sale.blurb} ·{" "}
            <span className="underline underline-offset-2">{sale.cta}</span>
          </span>
        </button>
      )}

      {/* Navigation / Header */}
      <header
        className={`fixed ${sale.active ? "top-10" : "top-0"} left-0 right-0 z-50 transition-colors duration-300 ${
          onHero
            ? "bg-transparent border-b border-transparent"
            : "bg-white/90 backdrop-blur-md border-b border-border shadow-sm"
        }`}
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className={`text-xl md:text-2xl font-black tracking-tight uppercase ${
              onHero ? "text-white" : "text-foreground"
            }`}
          >
            SPLASH <span className="text-primary">BROS</span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-wider">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`transition-colors hover:text-primary ${
                  onHero ? "text-white/80" : "text-muted-foreground"
                }`}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={handleBook}
              className="bg-primary text-primary-foreground px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors shadow-sm shadow-primary/30"
            >
              Book Now
            </button>
          </nav>

          {/* Mobile: hamburger */}
          <button
            className={`md:hidden p-2 ${onHero ? "text-white" : "text-foreground"}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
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
              className="md:hidden overflow-hidden bg-white border-t border-border"
            >
              <nav className="flex flex-col px-6 py-4 gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => scrollTo(link.id)}
                    className="text-left text-sm font-bold uppercase tracking-wider text-foreground hover:text-primary transition-colors py-3 border-b border-border"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => { handleBook(); setMenuOpen(false); }}
                  className="mt-3 text-center text-sm font-bold uppercase tracking-wider bg-primary text-primary-foreground rounded-full py-3"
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
      <AddOns />
      <BoatDetail />
      <Reviews />
      <FAQ />
      <Policy />
      <Contact />
      <Footer />

      {/* Spacer so the sticky mobile bar never covers footer content */}
      <div className="h-20 md:hidden" aria-hidden="true" />

      {/* Sticky mobile call-to-action bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-border shadow-[0_-4px_20px_rgba(0,0,0,0.08)] px-3 py-2.5 flex gap-2">
        <a
          href={loc.phoneHref}
          className="flex items-center justify-center gap-2 px-4 h-12 rounded-full border border-border text-foreground text-sm font-bold uppercase tracking-wider"
          aria-label="Call Splash Bros Detailing"
        >
          <Phone className="w-4 h-4 text-primary" />
          Call
        </a>
        <button
          onClick={handleBook}
          className="flex-1 flex items-center justify-center gap-2 h-12 rounded-full bg-primary text-primary-foreground text-sm font-bold uppercase tracking-wider shadow-lg shadow-primary/30"
          data-testid="sticky-book-btn"
        >
          {bookT.callToBook ? (
            <><Phone className="w-4 h-4" /> Call to Book — {loc.short}</>
          ) : (
            <><CalendarCheck className="w-4 h-4" /> Book Your Detail</>
          )}
        </button>
      </div>
    </main>
  );
}
