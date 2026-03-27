"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingBag, AlertCircle } from "lucide-react";
import type { Product } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/data";

type Props = {
  product: Product;
  index?: number;
};

export default function ProductCard({ product, index = 0 }: Props) {
  const [selectedWeight, setSelectedWeight] = useState(product.weightOptions[0]);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay: (index % 4) * 0.08,
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -4 }}
      className="group card-surface overflow-hidden cursor-pointer transition-shadow duration-300 hover:shadow-card-hover flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-surface-elevated">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-card-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className="tag-badge text-[10px]">{product.badge}</span>
          )}
          {discount && (
            <span className="tag-gold text-[10px]">-{discount}%</span>
          )}
        </div>

        {product.isLimitedStock && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-brand-black/80 border border-brand-red/40 px-2 py-1">
            <AlertCircle size={10} className="text-brand-red" aria-hidden="true" />
            <span className="font-sans text-[10px] text-brand-cream/70 tracking-wider uppercase">
              Limited
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1 gap-3">
        <div>
          <h3 className="font-serif text-brand-cream text-lg font-bold leading-tight mb-1">
            {product.name}
          </h3>
          <p className="font-sans text-brand-cream/50 text-sm leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Weight Options */}
        <div className="flex flex-wrap gap-1.5">
          {product.weightOptions.map((w) => (
            <button
              key={w}
              onClick={() => setSelectedWeight(w)}
              className={`px-2.5 py-1 text-xs font-sans font-500 tracking-wide border transition-all duration-150 cursor-pointer focus-visible:outline-offset-2 ${
                selectedWeight === w
                  ? "border-brand-gold bg-brand-gold/10 text-brand-gold"
                  : "border-white/10 text-brand-cream/50 hover:border-white/25 hover:text-brand-cream/75"
              }`}
            >
              {w}
            </button>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-brand-cream text-2xl font-bold">
                R{product.price}
              </span>
              {product.originalPrice && (
                <span className="font-sans text-brand-cream/30 text-sm line-through">
                  R{product.originalPrice}
                </span>
              )}
            </div>
            <span className="font-sans text-brand-cream/40 text-xs">{product.priceUnit}</span>
          </div>

          <a
            href={buildWhatsAppLink(`${product.name} (${selectedWeight})`)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-brand-red hover:bg-brand-red-light text-brand-cream px-4 py-2.5 text-xs font-sans font-600 tracking-wider uppercase transition-all duration-200 hover:shadow-red cursor-pointer focus-visible:outline-offset-2"
            aria-label={`Order ${product.name} via WhatsApp`}
          >
            <ShoppingBag size={13} aria-hidden="true" />
            Order
          </a>
        </div>
      </div>
    </motion.article>
  );
}
