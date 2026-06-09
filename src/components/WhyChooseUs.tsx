import React from "react";
import { motion } from "framer-motion";
import { Star, Clock, MapPin, Leaf } from "lucide-react";

const features = [
  {
    icon: <Star className="w-6 h-6 text-primary" />,
    title: "Satisfaction Guarantee",
    desc: "We don't leave until you're completely satisfied with your vehicle's finish."
  },
  {
    icon: <Clock className="w-6 h-6 text-primary" />,
    title: "Years of Experience",
    desc: "Trained, insured, and deeply passionate about proper auto care."
  },
  {
    icon: <MapPin className="w-6 h-6 text-primary" />,
    title: "100% Mobile",
    desc: "We bring our own spot-free water and power. Total convenience."
  },
  {
    icon: <Leaf className="w-6 h-6 text-primary" />,
    title: "Eco-Friendly Products",
    desc: "Safe for your car, safe for your family, safe for the environment."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight">
              Why Choose <br/><span className="text-primary">Splash Bros</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              We aren't your average corner car wash. We use premium microfibers, pH-balanced soaps, and advanced techniques to ensure your paint is treated with the utmost respect. No swirl marks, no cut corners.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold tracking-tight mb-1.5">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-square bg-card/30 relative flex items-center justify-center p-8">
              <div className="absolute inset-0 border-2 border-primary/20 translate-x-4 translate-y-4"></div>
              <img
                src="/images/gallery-4.webp"
                alt="Detailer machine-polishing a car to a deep gloss finish"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover relative z-10 filter grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
