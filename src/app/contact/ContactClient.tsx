"use client";

import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/data";

const hours = [
  { day: "Monday – Friday", time: "7:00am – 6:00pm" },
  { day: "Saturday", time: "7:00am – 4:00pm" },
  { day: "Sunday", time: "8:00am – 1:00pm" },
  { day: "Public Holidays", time: "8:00am – 12:00pm" },
];

export default function ContactClient() {
  return (
    <>
      {/* Header */}
      <section className="pt-28 pb-16 bg-surface-DEFAULT">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <span className="font-sans text-brand-red text-xs tracking-[0.3em] uppercase font-600 block mb-4">
              Get In Touch
            </span>
            <h1 className="font-serif text-4xl md:text-5xl text-brand-cream font-bold leading-[1.1] mb-4">
              Find Us. Call Us.
              <br />
              <span className="text-brand-red italic">Chat Us.</span>
            </h1>
            <div className="gold-line" />
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact info */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-2 space-y-8"
            >
              {/* WhatsApp CTA */}
              <div className="card-surface p-6 border-l-2 border-brand-red">
                <h2 className="font-serif text-brand-cream text-xl font-bold mb-2">
                  Order via WhatsApp
                </h2>
                <p className="font-sans text-brand-cream/55 text-sm leading-relaxed mb-5">
                  The fastest way to order. Tap below and send us your order.
                  We respond within minutes.
                </p>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                  aria-label="Chat on WhatsApp"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>

              {/* Details */}
              <div className="space-y-5">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    content: (
                      <p className="font-sans text-brand-cream/55 text-sm leading-relaxed">
                        123 Main Road<br />Johannesburg South, 2190
                      </p>
                    ),
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    content: (
                      <a
                        href="tel:+27810001234"
                        className="font-sans text-brand-cream/55 hover:text-brand-gold text-sm transition-colors duration-200"
                      >
                        081 000 1234
                      </a>
                    ),
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    content: (
                      <a
                        href="mailto:orders@primecuts.co.za"
                        className="font-sans text-brand-cream/55 hover:text-brand-gold text-sm transition-colors duration-200"
                      >
                        orders@primecuts.co.za
                      </a>
                    ),
                  },
                ].map(({ icon: Icon, label, content }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-9 h-9 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-brand-red" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="font-sans text-brand-cream text-sm font-600 mb-1">{label}</div>
                      {content}
                    </div>
                  </div>
                ))}

                <div className="flex items-start gap-4">
                  <div className="w-9 h-9 bg-brand-red/10 border border-brand-red/20 flex items-center justify-center flex-shrink-0">
                    <Clock size={16} className="text-brand-red" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="font-sans text-brand-cream text-sm font-600 mb-2">Opening Hours</div>
                    <div className="space-y-2">
                      {hours.map((h) => (
                        <div key={h.day} className="flex justify-between gap-4 text-sm font-sans">
                          <span className="text-brand-cream/55">{h.day}</span>
                          <span className="text-brand-cream/80 font-500 flex-shrink-0">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-3"
            >
              <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[350px] overflow-hidden border border-white/10">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d28735.555!2d28.0473!3d-26.2041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1e950c68f0406a51%3A0x238ac9d9b1d34041!2sJohannesburg%2C%20South%20Africa!5e0!3m2!1sen!2sza!4v1600000000000"
                  width="100%"
                  height="100%"
                  style={{
                    border: 0,
                    filter: "invert(90%) hue-rotate(180deg) contrast(0.85)",
                    minHeight: "350px",
                  }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PrimeCuts Butchery location map"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
