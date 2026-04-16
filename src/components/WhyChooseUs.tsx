"use client";

import { motion } from "framer-motion";
import { Award, Leaf, Clock, Truck, Shield, Flame } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "25+ Years of Mastery",
    body: "Three generations of butchery expertise. We know meat like no one else.",
  },
  {
    icon: Leaf,
    title: "Locally Sourced",
    body: "Partnered with trusted South African farms. Karoo lamb. Free-range poultry.",
  },
  {
    icon: Clock,
    title: "Fresh Cut Daily",
    body: "Nothing sits overnight. Every cut is prepared fresh every single morning.",
  },
  {
    icon: Truck,
    title: "Same-Day Orders",
    body: "Order via WhatsApp before 10am. Collect or deliver same day.",
  },
  {
    icon: Shield,
    title: "Quality Guaranteed",
    body: "Not happy? We make it right. No questions asked.",
  },
  {
    icon: Flame,
    title: "Braai Ready",
    body: "Pre-marinated, pre-cut, pre-prepared. All you need is fire.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-surface-DEFAULT relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-noise opacity-50 pointer-events-none" aria-hidden="true" />

      {/* Red accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-brand-red to-transparent opacity-60" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl mb-16"
        >
          <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 mb-4 block">
            Why Triptiek
          </span>
          <h2 className="section-heading mb-4">
            Not Just a Butchery.
            <br />
            <span className="text-brand-red italic">A Standard.</span>
          </h2>
          <div className="gold-line mb-4" />
          <p className="font-sans text-brand-cream/55 text-base leading-relaxed">
            We do not cut corners. We cut meat. And we do it better than anyone in Vanderbijlpark.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {reasons.map((reason, i) => {
            const Icon = reason.icon;
            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{
                  delay: i * 0.08,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="bg-surface-DEFAULT hover:bg-surface-card transition-colors duration-300 group p-7 md:p-8"
              >
                <div className="w-11 h-11 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center mb-5 group-hover:bg-brand-red/20 group-hover:border-brand-red/40 transition-all duration-300">
                  <Icon
                    size={20}
                    className="text-brand-red group-hover:scale-110 transition-transform duration-300"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-serif text-brand-cream text-lg font-bold mb-2">
                  {reason.title}
                </h3>
                <p className="font-sans text-brand-cream/50 text-sm leading-relaxed">
                  {reason.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
