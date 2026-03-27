"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { specials } from "@/lib/data";
import SpecialsCard from "./SpecialsCard";

export default function FeaturedSpecials() {
  const featured = specials[0];
  const rest = specials.slice(1, 4);

  return (
    <section className="py-20 md:py-28 bg-surface-DEFAULT relative overflow-hidden">
      {/* Decorative glow */}
      <div
        className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-red/5 blur-[120px] rounded-full pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12"
        >
          <div>
            <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 mb-4 block">
              Limited Time
            </span>
            <h2 className="section-heading mb-3">This Week&apos;s Specials</h2>
            <div className="gold-line" />
          </div>
          <Link href="/specials" className="btn-outline flex-shrink-0">
            All Specials
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </motion.div>

        {/* Layout: featured large + 3 smaller */}
        <div className="space-y-4">
          {/* Featured */}
          <SpecialsCard special={featured} index={0} featured />

          {/* Rest */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {rest.map((s, i) => (
              <SpecialsCard key={s.id} special={s} index={i + 1} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
