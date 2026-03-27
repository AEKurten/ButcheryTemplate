"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/data";

export default function CategoryGrid() {
  return (
    <section className="py-20 md:py-28 bg-brand-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-14"
        >
          <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 mb-4 block">
            Our Range
          </span>
          <h2 className="section-heading mb-4">Shop by Category</h2>
          <div className="gold-line mx-auto mb-4" />
          <p className="font-sans text-brand-cream/55 text-base max-w-md mx-auto">
            From dry-aged beef to house-made boerewors. Freshly cut daily.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{
                delay: i * 0.07,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={i === 0 ? "col-span-2 md:col-span-1" : ""}
            >
              <Link
                href={`/products?category=${cat.id}`}
                className="group relative block aspect-[4/3] overflow-hidden bg-surface-elevated focus-visible:outline-offset-4"
                aria-label={`Browse ${cat.name} — ${cat.tagline}`}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-spring group-hover:scale-108"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/30 to-transparent transition-opacity duration-300 group-hover:from-brand-black/95" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-4">
                  <span className="font-sans text-brand-gold text-[10px] tracking-[0.25em] uppercase font-500 mb-1">
                    {cat.tagline}
                  </span>
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-brand-cream text-xl md:text-2xl font-bold">
                      {cat.name}
                    </h3>
                    <motion.div
                      initial={{ x: -8, opacity: 0 }}
                      whileHover={{ x: 0, opacity: 1 }}
                      className="w-8 h-8 bg-brand-red flex items-center justify-center flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all duration-200"
                      aria-hidden="true"
                    >
                      <ArrowRight size={14} className="text-brand-cream" />
                    </motion.div>
                  </div>
                  <span className="font-sans text-brand-cream/40 text-xs mt-1">
                    {cat.count} products
                  </span>
                </div>

                {/* Hover border */}
                <div className="absolute inset-0 border border-brand-gold/0 group-hover:border-brand-gold/20 transition-all duration-300" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-center mt-10"
        >
          <Link href="/products" className="btn-outline">
            View All Products
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
