"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Award, Leaf, Shield, Users } from "lucide-react";
import CTASection from "@/components/CTASection";

const milestones = [
  { year: "1998", event: "Founded by Jan van Niekerk in Johannesburg South." },
  { year: "2003", event: "Expanded to full butchery range including boerewors production." },
  { year: "2010", event: "Partnered with Karoo farms for exclusive lamb sourcing." },
  { year: "2018", event: "Second generation takes over — raises the bar even higher." },
  { year: "2024", event: "Now serving over 500 families every week. Still fresh. Still daily." },
];

const certifications = [
  { icon: Shield, title: "FSSC 22000 Compliant", desc: "Food safety management certified." },
  { icon: Award, title: "Best Butchery 2023", desc: "Joburg Food Awards winner." },
  { icon: Leaf, title: "Halaal Certified", desc: "Full halaal certification on all cuts." },
  { icon: Users, title: "Community Trusted", desc: "500+ loyal weekly customers." },
];

export default function AboutClient() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-16 bg-surface-DEFAULT">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 block mb-4">
              Our Story
            </span>
            <h1 className="font-serif text-4xl md:text-6xl text-brand-cream font-bold leading-[1.1] mb-4">
              Built on Craft.
              <br />
              <span className="text-brand-red italic">Raised on Passion.</span>
            </h1>
            <div className="gold-line" />
          </motion.div>
        </div>
      </section>

      {/* Story section */}
      <section className="py-16 md:py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1551615593-ef5fe247e8f7?w=800&q=85"
                alt="PrimeCuts butchery interior"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 border border-brand-gold/10" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-brand-red/80 -z-10" aria-hidden="true" />
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <h2 className="font-serif text-3xl md:text-4xl text-brand-cream font-bold mb-6 leading-tight">
                25 Years of Getting It Right Every Morning
              </h2>
              <div className="space-y-4 font-sans text-brand-cream/60 text-base leading-relaxed">
                <p>
                  PrimeCuts was born in 1998 when Jan van Niekerk quit his corporate job to do
                  something that mattered. He had grown up watching his father cut meat with
                  precision and pride — and he wanted to carry that tradition forward.
                </p>
                <p>
                  Today, his son Pieter runs the shop. Same values. Higher standards. Every cut
                  is still made fresh by hand, every single morning before 6am.
                </p>
                <p>
                  We source our beef from accredited South African farms, our lamb from the
                  Karoo, and our chicken from free-range local producers. No shortcuts. No
                  compromise. That is the PrimeCuts guarantee.
                </p>
              </div>
              <Link href="/contact" className="btn-primary mt-8 inline-flex">
                Visit Us In Store
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-20 bg-surface-DEFAULT">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2 className="section-heading mb-3">Our Journey</h2>
            <div className="gold-line mx-auto" />
          </motion.div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-white/5" aria-hidden="true" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-6 pl-6 relative"
                >
                  <div className="absolute left-0 top-1.5 w-3 h-3 bg-brand-red flex-shrink-0" aria-hidden="true" />
                  <div>
                    <span className="font-serif text-brand-gold text-xl font-bold block mb-1">
                      {m.year}
                    </span>
                    <p className="font-sans text-brand-cream/60 text-sm leading-relaxed">
                      {m.event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 md:py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="section-heading mb-3">Quality You Can Trust</h2>
            <div className="gold-line mx-auto" />
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {certifications.map((cert, i) => {
              const Icon = cert.icon;
              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="card-surface p-6 text-center hover:border-brand-gold/20 transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-brand-gold/10 border border-brand-gold/20 flex items-center justify-center mx-auto mb-4">
                    <Icon size={18} className="text-brand-gold" aria-hidden="true" />
                  </div>
                  <h3 className="font-serif text-brand-cream text-sm font-bold mb-2">
                    {cert.title}
                  </h3>
                  <p className="font-sans text-brand-cream/40 text-xs leading-relaxed">
                    {cert.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Store images */}
      <section className="py-16 bg-surface-DEFAULT">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading text-center mb-10"
          >
            Inside the Shop
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {[
              "https://images.unsplash.com/photo-1559847844-5315695dadae?w=600&q=80",
              "https://images.unsplash.com/photo-1558030006-450675393462?w=600&q=80",
              "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&q=80",
              "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&q=80",
              "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
              "https://images.unsplash.com/photo-1547928578-bca3b3b5a8e2?w=600&q=80",
            ].map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="relative aspect-square overflow-hidden group"
              >
                <Image
                  src={src}
                  alt={`Store photo ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-black/0 group-hover:bg-brand-black/20 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
