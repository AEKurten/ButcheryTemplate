"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/specials", label: "Specials" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-brand-black/95 backdrop-blur-md border-b border-white/5 shadow-2xl"
            : "bg-gradient-to-b from-brand-black/80 to-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-3 focus-visible:outline-offset-4">
              <div className="w-9 h-9 bg-brand-red flex items-center justify-center flex-shrink-0">
                <span className="font-serif text-brand-cream font-bold text-lg leading-none">P</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-brand-cream text-lg font-bold leading-tight tracking-tight group-hover:text-brand-gold transition-colors duration-200">
                  PrimeCuts
                </span>
                <span className="font-sans text-brand-gold text-[10px] tracking-[0.25em] uppercase leading-none">
                  Butchery
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative font-sans text-sm font-500 tracking-wide px-4 py-2 transition-colors duration-200 focus-visible:outline-offset-4 ${
                      isActive ? "text-brand-gold" : "text-brand-cream/70 hover:text-brand-cream"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute bottom-0 left-4 right-4 h-px bg-brand-gold"
                      />
                    )}
                    {link.label === "Specials" && (
                      <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-brand-red align-middle" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href="tel:+27810001234"
                className="flex items-center gap-2 text-brand-cream/60 hover:text-brand-cream text-sm font-sans transition-colors duration-200 focus-visible:outline-offset-4"
                aria-label="Call us"
              >
                <Phone size={14} />
                <span>081 000 1234</span>
              </a>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary text-xs"
                aria-label="Order via WhatsApp"
              >
                Order Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center text-brand-cream hover:text-brand-gold transition-colors duration-200 cursor-pointer focus-visible:outline-offset-4"
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-brand-black/60 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="fixed right-0 top-0 bottom-0 z-50 w-72 bg-surface-elevated border-l border-white/5 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between p-5 border-b border-white/5">
                <span className="font-serif text-brand-cream text-lg font-bold">Menu</span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-brand-cream/60 hover:text-brand-cream cursor-pointer"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 + 0.1, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center gap-3 px-5 py-3.5 font-sans font-500 text-base transition-colors duration-200 ${
                          isActive
                            ? "text-brand-gold bg-brand-gold/5 border-r-2 border-brand-gold"
                            : "text-brand-cream/70 hover:text-brand-cream hover:bg-white/5"
                        }`}
                      >
                        {link.label}
                        {link.label === "Specials" && (
                          <span className="inline-block w-2 h-2 rounded-full bg-brand-red" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="p-5 border-t border-white/5 space-y-3">
                <a
                  href="tel:+27810001234"
                  className="flex items-center gap-2 text-brand-cream/60 text-sm font-sans"
                >
                  <Phone size={14} />
                  081 000 1234
                </a>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full justify-center"
                >
                  Order via WhatsApp
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
