import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    num: "01",
    title: "Book Online",
    desc: "Select your service, choose a date, and let us know where the vehicle will be located."
  },
  {
    num: "02",
    title: "We Come To You",
    desc: "Our fully-equipped mobile detailing unit arrives at your home or office with water and power."
  },
  {
    num: "03",
    title: "Spotless Car",
    desc: "Relax while we meticulously detail your vehicle. Walk out to a showroom-quality finish."
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-card border-y border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tight"
          >
            How It <span className="text-primary">Works</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex flex-col items-center text-center relative"
            >
              {/* Connector line for desktop */}
              {index !== steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-primary/50 to-transparent"></div>
              )}
              
              <div className="w-24 h-24 rounded-full bg-background border border-primary/30 flex items-center justify-center text-4xl font-black text-primary mb-6 shadow-[0_0_15px_rgba(4,146,219,0.2)]">
                {step.num}
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-wide mb-3">{step.title}</h3>
              <p className="text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
