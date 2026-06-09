import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

import p1 from "@assets/17849247564554176_1776634036561.jpg";
import p2 from "@assets/17900072181147903_1776634068369.jpg";
import p3 from "@assets/18102384514613820_1776634212337.jpg";
import p4 from "@assets/17997055634687113_1776634470267.jpg";
import p5 from "@assets/17891929311220928_1776634354114.jpg";
import p6 from "@assets/17898449628313118_1776634368149.jpg";
import p7 from "@assets/18061694108572843_1776634560722.jpg";
import p8 from "@assets/17905655007123785_1776634402368.jpg";
import p9 from "@assets/18054739802635167_1776634534146.jpg";
import p10 from "@assets/18040749869679084_1776634142152.jpg";
import p11 from "@assets/18075762761076729_1776634190312.jpg";
import p12 from "@assets/17903347602145651_1776634377000.jpg";
import p13 from "@assets/17927418671997902_1776634078212.jpg";
import p14 from "@assets/17873353311305073_1776633902977.jpg";
import p15 from "@assets/18103320331568356_1776634004719.jpg";
import p16 from "@assets/17943151104074703_1776634433986.jpg";
import p17 from "@assets/18027693884739593_1776634495767.jpg";
import p18 from "@assets/18283475395287039_1776634255703.jpg";
import p19 from "@assets/18059242415208199_1776634545518.jpg";
import p20 from "@assets/18034223759717473_1776634517082.jpg";
import p21 from "@assets/18293228758264212_1776634671937.jpg";
import p22 from "@assets/18304067557264646_1776634684153.jpg";
import p23 from "@assets/18378437605196732_1776634697138.jpg";
import p24 from "@assets/18054293279337147_1776634740278.jpg";
import p25 from "@assets/18061256837223460_1776634745522.jpg";
import p26 from "@assets/18088693366767204_1776634765629.jpg";
import p27 from "@assets/18115105846576273_1776634790792.jpg";
import p28 from "@assets/18415792687188433_1776634811620.jpg";

const photos = [p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13, p14, p15, p16, p17, p18, p19, p20, p21, p22, p23, p24, p25, p26, p27, p28];

export function Gallery() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  function prev() {
    setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
  }

  function next() {
    setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
  }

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
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.03 }}
              className="relative group overflow-hidden cursor-pointer aspect-square bg-background"
              onClick={() => setLightboxIdx(idx)}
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
            </motion.div>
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
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
              onClick={() => setLightboxIdx(null)}
              data-testid="gallery-lightbox-close"
            >
              <X className="w-5 h-5" />
            </button>

            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
              onClick={(e) => { e.stopPropagation(); prev(); }}
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              className="absolute right-14 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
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
