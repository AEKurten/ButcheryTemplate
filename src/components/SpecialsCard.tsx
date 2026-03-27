"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Timer, AlertCircle } from "lucide-react";
import type { Special } from "@/lib/data";
import { buildWhatsAppLink } from "@/lib/data";

function useCountdown(validUntil: string) {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    function compute() {
      const diff = new Date(validUntil).getTime() - Date.now();
      if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
      return {
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      };
    }
    setTimeLeft(compute());
    const id = setInterval(() => setTimeLeft(compute()), 1000);
    return () => clearInterval(id);
  }, [validUntil]);

  return timeLeft;
}

function TimeUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="font-serif text-brand-gold text-xl font-bold tabular-nums w-8 text-center">
        {String(value).padStart(2, "0")}
      </span>
      <span className="font-sans text-brand-cream/40 text-[9px] tracking-widest uppercase mt-0.5">
        {label}
      </span>
    </div>
  );
}

type Props = {
  special: Special;
  index?: number;
  featured?: boolean;
};

export default function SpecialsCard({ special, index = 0, featured = false }: Props) {
  const { d, h, m, s } = useCountdown(special.validUntil);
  const discount = Math.round(
    ((special.originalPrice - special.salePrice) / special.originalPrice) * 100
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        delay: (index % 3) * 0.1,
        duration: 0.55,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`group card-surface overflow-hidden flex flex-col ${
        featured ? "md:flex-row" : ""
      }`}
    >
      {/* Image */}
      <div
        className={`relative overflow-hidden bg-surface-elevated flex-shrink-0 ${
          featured ? "md:w-1/2 aspect-[4/3] md:aspect-auto" : "aspect-[16/9]"
        }`}
      >
        <Image
          src={special.image}
          alt={special.title}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 50vw" : "(max-width: 640px) 100vw, 33vw"}
          className="object-cover transition-transform duration-500 ease-spring group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-card-overlay" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="tag-gold">{special.badge}</span>
          <span className="tag-badge">-{discount}%</span>
        </div>

        {special.isLimitedStock && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-brand-black/85 border border-brand-red/30 px-2.5 py-1.5">
            <AlertCircle size={11} className="text-brand-red" aria-hidden="true" />
            <span className="font-sans text-[10px] text-brand-cream/70 tracking-widest uppercase font-500">
              Limited Stock
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-4">
        <div>
          <h3 className={`font-serif text-brand-cream font-bold leading-tight mb-2 ${featured ? "text-2xl md:text-3xl" : "text-xl"}`}>
            {special.title}
          </h3>
          <p className="font-sans text-brand-cream/55 text-sm leading-relaxed">
            {special.description}
          </p>
        </div>

        {/* Countdown */}
        <div className="flex items-center gap-3 bg-surface-elevated px-4 py-3 border border-white/5">
          <Timer size={14} className="text-brand-gold flex-shrink-0" aria-hidden="true" />
          <span className="font-sans text-brand-cream/50 text-xs tracking-wider uppercase mr-1">
            Ends in
          </span>
          <div className="flex items-center gap-2" aria-label={`${d} days ${h} hours ${m} minutes ${s} seconds remaining`}>
            <TimeUnit value={d} label="days" />
            <span className="text-brand-cream/30 font-bold">:</span>
            <TimeUnit value={h} label="hrs" />
            <span className="text-brand-cream/30 font-bold">:</span>
            <TimeUnit value={m} label="min" />
            <span className="text-brand-cream/30 font-bold">:</span>
            <TimeUnit value={s} label="sec" />
          </div>
        </div>

        {/* Pricing */}
        <div className="flex items-center justify-between mt-auto">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-brand-cream text-3xl font-bold">
                R{special.salePrice}
              </span>
              <span className="font-sans text-brand-cream/30 text-base line-through">
                R{special.originalPrice}
              </span>
            </div>
            <span className="font-sans text-brand-gold text-xs font-500">
              You save R{special.originalPrice - special.salePrice}
            </span>
          </div>

          <a
            href={buildWhatsAppLink(special.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            aria-label={`Order ${special.title} via WhatsApp`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-3.5 h-3.5"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Order Now
          </a>
        </div>
      </div>
    </motion.article>
  );
}
