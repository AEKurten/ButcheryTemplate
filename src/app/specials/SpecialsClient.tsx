"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { specials } from "@/lib/data";
import SpecialsCard from "@/components/SpecialsCard";
import CTASection from "@/components/CTASection";

export default function SpecialsClient() {
  return (
    <>
      {/* Hero Banner */}
      <section className="relative pt-28 pb-16 bg-surface-DEFAULT overflow-hidden">
        {/* Animated glow */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.05, 0.12, 0.05] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-red rounded-full blur-[150px] pointer-events-none"
          aria-hidden="true"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-5">
              <div className="flex items-center gap-2 bg-brand-red/15 border border-brand-red/25 px-3 py-1.5">
                <Zap size={12} className="text-brand-red" aria-hidden="true" />
                <span className="font-sans text-xs text-brand-cream/70 tracking-widest uppercase font-600">
                  Limited Time Only
                </span>
              </div>
            </div>

            <h1 className="font-serif text-4xl md:text-6xl text-brand-cream font-bold leading-[1.1] mb-4">
              This Week&apos;s
              <br />
              <span className="text-brand-red italic">Hot Deals</span>
            </h1>
            <div className="gold-line mb-5" />
            <p className="font-sans text-brand-cream/55 text-lg leading-relaxed">
              Prices valid while stocks last. Order early — these go fast.
              One tap on WhatsApp is all it takes.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-white/5"
          >
            {[
              { value: `${specials.length}`, label: "Active Deals" },
              { value: "Up to 30%", label: "Savings" },
              { value: "Weekly", label: "New Specials" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="font-serif text-brand-gold text-2xl font-bold">
                  {stat.value}
                </div>
                <div className="font-sans text-brand-cream/40 text-xs tracking-wider uppercase mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Specials Grid */}
      <section className="py-16 md:py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {specials.map((special, i) => (
              <SpecialsCard key={special.id} special={special} index={i} />
            ))}
          </div>

          {/* Note */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="font-sans text-brand-cream/25 text-xs text-center mt-10"
          >
            * Prices subject to change without notice. Specials valid while stocks last.
            WhatsApp orders close at 10am for same-day collection.
          </motion.p>
        </div>
      </section>

      <CTASection />
    </>
  );
}
