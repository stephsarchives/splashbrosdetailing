import React from "react";
import { motion } from "framer-motion";
import {
  PawPrint,
  Droplets,
  Wind,
  ShieldCheck,
  Layers,
  Paintbrush,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

const addOns: { name: string; price: string; icon: LucideIcon; desc: string }[] = [
  { name: "Pet Hair Removal", price: "$25", icon: PawPrint, desc: "Thorough removal of embedded pet hair" },
  { name: "Deep Stain Treatment", price: "$25", icon: Droplets, desc: "Targeted extraction of set-in stains" },
  { name: "Odor Treatment", price: "$25", icon: Wind, desc: "Knock out smoke, pet & lingering odors" },
  { name: "Interior Protectant", price: "$20", icon: ShieldCheck, desc: "UV protection for plastics, vinyl & trim" },
  { name: "Clay Bar Treatment", price: "$50", icon: Layers, desc: "Removes bonded contaminants for glass-smooth paint" },
  { name: "Trim Restoration", price: "$30", icon: Paintbrush, desc: "Restore faded exterior plastic trim" },
  { name: "Spray Wax", price: "$15", icon: Sparkles, desc: "Extra gloss & a layer of protection" },
];

export function AddOns() {
  return (
    <section id="add-ons" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Make It Yours
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 tracking-tight"
          >
            Popular <span className="text-primary">Add-Ons</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Add any of these to any package. Just mention them in the notes when you
            book, and we'll confirm your total before we start.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {addOns.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: Math.min(i * 0.06, 0.4) }}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card shadow-sm hover:shadow-md transition-shadow p-5"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold tracking-tight leading-tight">{item.name}</h3>
                  <p className="text-sm text-muted-foreground leading-snug">{item.desc}</p>
                </div>
                <div className="text-2xl font-black text-primary whitespace-nowrap">
                  +{item.price}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          Starting prices — heavy cases may vary. We'll always confirm the total with
          you before any work begins.
        </motion.p>
      </div>
    </section>
  );
}
