import React from "react";
import { motion } from "framer-motion";
import exterior from "../assets/featured/exterior.webp";
import interiorFront from "../assets/featured/interior-front.webp";
import interiorRear from "../assets/featured/interior-rear.webp";

const shots = [
  {
    src: interiorFront,
    alt: "Spotless detailed front cabin — console, seats and dash",
    caption: "Interior, fully reset",
    className: "md:col-span-7 md:row-span-2 aspect-[4/3] md:aspect-auto",
  },
  {
    src: exterior,
    alt: "Deep glass-like gloss on freshly detailed black paint",
    caption: "Glass-like gloss",
    className: "md:col-span-5 aspect-[4/3]",
  },
  {
    src: interiorRear,
    alt: "Detailed rear seats, vacuumed and conditioned",
    caption: "Every seat, every crevice",
    className: "md:col-span-5 aspect-[4/3]",
  },
];

export function FeaturedWork() {
  return (
    <section id="featured-work" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            A Recent Detail
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tight mb-4"
          >
            The Splash Bros <span className="text-primary">Standard</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            A full interior &amp; exterior detail, start to finish. This is the level of
            finish every vehicle leaves with.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 max-w-5xl mx-auto">
          {shots.map((shot, i) => (
            <motion.figure
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl shadow-sm bg-card ${shot.className}`}
            >
              <img
                src={shot.src}
                alt={shot.alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 p-5 text-white text-sm font-bold uppercase tracking-wider">
                {shot.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
