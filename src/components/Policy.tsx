import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Clock, Calendar, CloudRain, DollarSign, Droplets, Star, XCircle, ShieldAlert, PackageOpen } from "lucide-react";

const sections = [
  {
    icon: <Calendar className="w-5 h-5 text-primary" />,
    title: "Appointments",
    items: [
      "All services are by appointment only",
      "Please be available and ready at your scheduled time",
      "We recommend booking in advance as availability may be limited",
    ],
  },
  {
    icon: <PackageOpen className="w-5 h-5 text-primary" />,
    title: "Before Your Appointment — Empty Your Vehicle",
    highlight: "Please remove ALL personal items from your vehicle before your appointment — including the center console, glovebox, cupholders, door pockets, seats, back seat, floor, and trunk.",
    items: [
      "For interior details, the vehicle must be completely emptied so we can clean every surface thoroughly",
      "Check the center console, glovebox, cupholders, door pockets, under and between the seats, the back seat, and the trunk",
      "Items left behind may cause those areas to be skipped, and can limit the final result",
      "We are not responsible for any personal belongings left in the vehicle (see Liability & Damages)",
    ],
  },
  {
    icon: <Clock className="w-5 h-5 text-primary" />,
    title: "Late Policy",
    highlight: "A 15-minute grace period is allowed. After 15 minutes, your appointment may need to be shortened, rescheduled, or canceled depending on the schedule.",
    items: [
      "15-minute grace period is allowed",
      "After 15 minutes, service may be shortened or rescheduled",
      "If a late arrival interferes with a scheduled appointment, we may need to reschedule your service to avoid delays for other customers",
    ],
  },
  {
    icon: <XCircle className="w-5 h-5 text-primary" />,
    title: "Cancellation & No-Show Policy",
    items: [
      "Please provide at least 24 hours notice for cancellations or rescheduling",
      "No-shows or last-minute cancellations may result in loss of deposit",
      "Repeated last-minute cancellations may result in limited future booking availability",
    ],
  },
  {
    icon: <Droplets className="w-5 h-5 text-primary" />,
    title: "Mobile Service Requirements",
    items: [
      "Access to a water source is required for exterior services",
      "Adequate space to work safely around the vehicle must be available",
    ],
  },
  {
    icon: <CloudRain className="w-5 h-5 text-primary" />,
    title: "Weather Policy",
    items: [
      "Exterior services may be rescheduled due to rain or unsafe weather conditions",
      "Interior services can still be completed in most weather conditions",
      "We will contact you as early as possible if a weather reschedule is needed",
    ],
  },
  {
    icon: <DollarSign className="w-5 h-5 text-primary" />,
    title: "Pricing Policy",
    items: [
      "All prices shown are starting estimates",
      "Final price may vary based on vehicle size and condition",
      "Additional charges may apply for excessive dirt, pet hair, or heavy staining",
    ],
  },
  {
    icon: <ShieldAlert className="w-5 h-5 text-primary" />,
    title: "Liability & Damages",
    highlight: "By booking a service, you acknowledge and agree that Splash Bros Detailing is not responsible for any damage, loss, or issues arising before, during, or after the service.",
    items: [
      "We treat every vehicle with the utmost care, but we are not liable for pre-existing damage, defects, excessive wear, or previously compromised paint, trim, glass, or components",
      "Aftermarket parts, loose or worn trim, emblems, decals, seals, and fragile or improperly installed items may be affected during normal cleaning and are not our responsibility",
      "Please remove all personal belongings before your appointment — we are not responsible for lost, damaged, or forgotten items left in the vehicle",
      "If you have concerns about a specific area of your vehicle, please let us know before we begin",
    ],
  },
  {
    icon: <Star className="w-5 h-5 text-primary" />,
    title: "Satisfaction Guarantee",
    highlight: "If you're not satisfied, we'll make it right.",
    items: [
      "Your satisfaction is our top priority",
      "If something was missed, reach out and we'll come back to address it",
    ],
  },
];

function PolicyItem({ section, index }: { section: typeof sections[0]; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="border border-border bg-card shadow-sm rounded-xl overflow-hidden"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left group"
      >
        <div className="flex items-center gap-3">
          <div className="shrink-0">{section.icon}</div>
          <span className="font-bold uppercase tracking-wide text-sm text-foreground group-hover:text-primary transition-colors">
            {section.title}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-muted-foreground transition-transform duration-200 shrink-0 ${open ? "rotate-180" : ""}`}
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
            <div className="px-6 pb-5 border-t border-border pt-4 space-y-3">
              {section.highlight && (
                <div className="bg-primary/10 border border-primary/20 px-4 py-3 text-sm text-primary font-semibold leading-snug">
                  {section.highlight}
                </div>
              )}
              <ul className="space-y-2">
                {section.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0 mt-2" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Policy() {
  return (
    <section id="policy" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-primary text-sm font-bold uppercase tracking-widest mb-3"
            >
              Splash Bros Detailing
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-black tracking-tight mb-4"
            >
              Service <span className="text-primary">Policy</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-base"
            >
              Please take a moment to review our policies before booking. These help us deliver the best experience for every customer.
            </motion.p>
          </div>

          <div className="space-y-2">
            {sections.map((section, i) => (
              <PolicyItem key={i} section={section} index={i} />
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-xs text-muted-foreground mt-8"
          >
            By booking a service with Splash Bros Detailing, you agree to the policies above.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
