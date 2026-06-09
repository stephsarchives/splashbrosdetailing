import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

// Auto-import every optimized photo in src/assets/gallery. Drop new .webp
// files in that folder (run `node scripts/optimize-images.mjs`) and they
// appear here automatically — no code change needed.
const photoModules = import.meta.glob<string>("../assets/gallery/*.webp", {
  eager: true,
  import: "default",
});
const photos = Object.keys(photoModules)
  .sort()
  .map((key) => photoModules[key]);

export function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  function prev() {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }

  function next() {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
  }

  // Keyboard controls while the lightbox is open.
  useEffect(() => {
    if (lightboxIdx === null) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxIdx(null);
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx]);

  return (
    <section id="gallery" className="py-24 bg-card border-y border-white/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight"
          >
            Our <span className="text-primary">Work</span>
          </motion.h2>
          <p className="text-muted-foreground text-lg">
            Real results from real jobs — every photo is from an actual Splash Bros detail.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-6xl mx-auto">
          {photos.map((src, idx) => (
            <motion.button
              key={idx}
              type="button"
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              className="relative group overflow-hidden cursor-pointer aspect-square bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`View detail photo ${idx + 1} of ${photos.length} larger`}
              data-testid={`gallery-img-${idx}`}
            >
              <img
                src={src}
                alt={`Splash Bros detail job ${idx + 1}`}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxIdx(null)}
            data-testid="gallery-lightbox"
          >
            <button
              aria-label="Close photo viewer"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={() => setLightboxIdx(null)}
              data-testid="gallery-lightbox-close"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              aria-label="Previous photo"
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              aria-label="Next photo"
              className="absolute right-14 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              onClick={(e) => { e.stopPropagation(); next(); }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            <motion.img
              key={lightboxIdx}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              src={photos[lightboxIdx]}
              alt={`Splash Bros detail job ${lightboxIdx + 1}`}
              className="max-w-full max-h-[90vh] object-contain"
              onClick={(e) => e.stopPropagation()}
            />

            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/40 text-xs uppercase tracking-widest">
              {lightboxIdx + 1} / {photos.length}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
