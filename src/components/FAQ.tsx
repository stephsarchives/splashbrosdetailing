import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "How long does each service take?",
    a: "Exterior Refresh typically runs 1.5–2 hours. Interior Restoration takes 2–2.5 hours. The Complete Detail (our most popular) runs 3–4 hours depending on vehicle size and condition. We'll give you a precise estimate when you book.",
  },
  {
    q: "What's the difference between Drop-Off and Mobile?",
    a: "Drop-Off means you bring your vehicle to our drop-off location — it's the more affordable option. We serve Waterloo, WI and the Buckeye / Phoenix, AZ area; choose your location at the top of the page to see that area's address and pricing. Mobile means we come directly to your home or workplace, with a small travel fee added to your final balance at completion.",
  },
  {
    q: "Do I need to be home during mobile service?",
    a: "Not necessarily. You just need to make sure we have access to your vehicle and an outdoor water spigot nearby. Many customers leave their car in the driveway before work and come home to a spotless vehicle.",
  },
  {
    q: "Does vehicle size affect the price?",
    a: "Yes — all packages start at a base price for sedans and coupes. SUVs and trucks add $20–30, and large SUVs or 3-row vehicles add $40–50. You can see the full size breakdown on each pricing card. Your final price is confirmed before we begin.",
  },
  {
    q: "How does the $25 deposit work?",
    a: "A $25 deposit is required when you book through Cal.com to secure your time slot. It goes directly toward your final balance — so if your service is $189, you'd only owe $164 at completion (plus the mobile fee if applicable).",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards through Stripe. Cash is also accepted at the time of service. The $25 deposit is collected online at booking — the remaining balance is due at completion.",
  },
  {
    q: "What do you need access to for mobile service?",
    a: "We need access to an outdoor water spigot for any exterior work, and enough space to safely move around the vehicle. Interior-only services can be done in tighter spaces with no water needed.",
  },
  {
    q: "What if it rains on my appointment day?",
    a: "We monitor the weather closely. If rain is expected, we'll reach out as early as possible to reschedule your exterior service at no extra charge. Interior Restoration services can usually still go ahead rain or shine.",
  },
  {
    q: "Can I upgrade or add services when I book?",
    a: "Absolutely. When booking, use the notes field to let us know if you'd like to add anything — like pet hair removal, heavy stain treatment, or an odor bomb. We'll confirm pricing before your appointment.",
  },
];

function FAQItem({ faq, index }: { faq: { q: string; a: string }; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      className="border-b border-border"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="font-bold text-sm md:text-base pr-4 group-hover:text-primary transition-colors">
          {faq.q}
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-muted-foreground transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="text-muted-foreground text-sm leading-relaxed pb-5">{faq.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <section id="faq" className="py-24 bg-muted/40">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
          >
            Got Questions?
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black tracking-tight"
          >
            Frequently <span className="text-primary">Asked</span>
          </motion.h2>
        </div>
        <div>
          {faqs.map((faq, i) => (
            <FAQItem key={i} faq={faq} index={i} />
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-sm text-muted-foreground mt-10"
        >
          Still have questions?{" "}
          <a href="tel:6029350547" className="text-primary hover:underline font-semibold">
            Call or text us at 602-935-0547
          </a>
        </motion.p>
      </div>
    </section>
  );
}
