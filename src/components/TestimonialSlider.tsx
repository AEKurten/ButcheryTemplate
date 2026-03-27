"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(() => {
      setCurrent((c) => (c + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(id);
  }, [autoplay]);

  const prev = () => {
    setAutoplay(false);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };

  const next = () => {
    setAutoplay(false);
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const t = testimonials[current];

  return (
    <section className="py-20 md:py-28 bg-brand-black relative overflow-hidden">
      {/* Background decoration */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-brand-red/3 blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 mb-4 block">
            Testimonials
          </span>
          <h2 className="section-heading mb-3">What Our Customers Say</h2>
          <div className="gold-line mx-auto" />
        </motion.div>

        {/* Testimonial */}
        <div className="relative min-h-[200px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto"
            >
              {/* Stars */}
              <div className="flex justify-center gap-1 mb-6" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-brand-gold text-brand-gold" aria-hidden="true" />
                ))}
              </div>

              {/* Quote mark */}
              <div className="font-serif text-brand-red/20 text-[120px] leading-none absolute -top-4 left-1/2 -translate-x-1/2 select-none pointer-events-none" aria-hidden="true">
                &ldquo;
              </div>

              <p className="font-serif text-brand-cream text-xl md:text-2xl leading-relaxed italic relative z-10 mb-8">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex flex-col items-center">
                <span className="font-sans text-brand-cream font-600 text-base">{t.name}</span>
                <span className="font-sans text-brand-cream/40 text-sm mt-1">{t.location}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 border border-white/10 hover:border-brand-gold text-brand-cream/50 hover:text-brand-gold flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-offset-4"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>

          {/* Dots */}
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {testimonials.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => { setAutoplay(false); setCurrent(i); }}
                className={`transition-all duration-300 cursor-pointer focus-visible:outline-offset-4 ${
                  i === current
                    ? "w-6 h-1.5 bg-brand-gold"
                    : "w-1.5 h-1.5 bg-white/20 hover:bg-white/40"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 border border-white/10 hover:border-brand-gold text-brand-cream/50 hover:text-brand-gold flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-offset-4"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
