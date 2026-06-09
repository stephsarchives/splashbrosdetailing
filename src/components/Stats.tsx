import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, MapPin, ThumbsUp, Sparkles } from "lucide-react";

const trustSignals = [
  { icon: MapPin, label: "Locally Owned", sub: "& Operated" },
  { icon: ShieldCheck, label: "Fully Insured", sub: "Your vehicle is protected" },
  { icon: ThumbsUp, label: "Satisfaction", sub: "Guaranteed" },
  { icon: Sparkles, label: "Mobile & Drop-Off", sub: "We work how you want" },
];

export function Stats() {
  return (
    <section className="py-12 md:py-16 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.08)_0%,transparent_70%)]" />
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto">
          {trustSignals.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center"
              >
                <div className="mb-3 w-12 h-12 flex items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20">
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-lg md:text-xl font-black text-white uppercase tracking-tight leading-tight">
                  {item.label}
                </div>
                <p className="text-white/70 text-xs md:text-sm font-medium mt-0.5">
                  {item.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
