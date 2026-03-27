import Link from "next/link";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/specials", label: "Specials" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const categories = [
  { href: "/products?category=beef", label: "Beef" },
  { href: "/products?category=chicken", label: "Chicken" },
  { href: "/products?category=lamb", label: "Lamb" },
  { href: "/products?category=boerewors", label: "Boerewors" },
  { href: "/products?category=pork", label: "Pork" },
  { href: "/products?category=specials", label: "Specials" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-elevated border-t border-white/5" role="contentinfo">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-9 h-9 bg-brand-red flex items-center justify-center flex-shrink-0">
                <span className="font-serif text-brand-cream font-bold text-lg leading-none">P</span>
              </div>
              <div>
                <div className="font-serif text-brand-cream text-lg font-bold leading-tight">
                  PrimeCuts
                </div>
                <div className="font-sans text-brand-gold text-[10px] tracking-[0.25em] uppercase">
                  Butchery
                </div>
              </div>
            </Link>
            <p className="font-sans text-brand-cream/45 text-sm leading-relaxed mb-6">
              Premium cuts. No compromise. Serving Johannesburg since 1998.
              Fresh daily. Braai ready.
            </p>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary text-xs"
              aria-label="Order via WhatsApp"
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

          {/* Navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="font-sans text-brand-cream text-xs tracking-[0.25em] uppercase font-600 mb-5">
              Navigate
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-brand-cream/50 hover:text-brand-cream text-sm transition-colors duration-200 focus-visible:outline-offset-2"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Product categories">
            <h3 className="font-sans text-brand-cream text-xs tracking-[0.25em] uppercase font-600 mb-5">
              Categories
            </h3>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link
                    href={cat.href}
                    className="font-sans text-brand-cream/50 hover:text-brand-cream text-sm transition-colors duration-200 focus-visible:outline-offset-2"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-sans text-brand-cream text-xs tracking-[0.25em] uppercase font-600 mb-5">
              Contact
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-brand-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <span className="font-sans text-brand-cream/50 text-sm leading-relaxed">
                  123 Main Road, Johannesburg South, 2190
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-brand-gold flex-shrink-0" aria-hidden="true" />
                <a
                  href="tel:+27810001234"
                  className="font-sans text-brand-cream/50 hover:text-brand-cream text-sm transition-colors duration-200"
                >
                  081 000 1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-brand-gold flex-shrink-0" aria-hidden="true" />
                <a
                  href="mailto:orders@primecuts.co.za"
                  className="font-sans text-brand-cream/50 hover:text-brand-cream text-sm transition-colors duration-200"
                >
                  orders@primecuts.co.za
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-brand-gold mt-0.5 flex-shrink-0" aria-hidden="true" />
                <div className="font-sans text-brand-cream/50 text-sm space-y-1">
                  <div>Mon–Fri: 7am – 6pm</div>
                  <div>Saturday: 7am – 4pm</div>
                  <div>Sunday: 8am – 1pm</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-sans text-brand-cream/25 text-xs">
            © {new Date().getFullYear()} PrimeCuts Butchery. All rights reserved.
          </p>
          <div className="flex items-center gap-1">
            <span className="font-sans text-brand-cream/25 text-xs">Built for</span>
            <span className="font-serif text-brand-gold/60 text-xs italic ml-1">Johannesburg&apos;s finest</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
