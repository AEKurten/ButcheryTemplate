import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  title: {
    default: "Triptiek Butchery | Premium Cuts. No Compromise.",
    template: "%s | Triptiek Butchery",
  },
  description:
    "Vanderbijlpark's premium butchery. Fresh daily cuts, Karoo lamb, free-range chicken, house-made boerewors. Order via WhatsApp for same-day collection.",
  keywords: [
    "butchery near me",
    "Vanderbijlpark butchery",
    "fresh meat Vanderbijlpark",
    "braai meat",
    "Karoo lamb",
    "boerewors",
    "Triptiek",
  ],
  authors: [{ name: "Triptiek Butchery" }],
  creator: "Triptiek Butchery",
  openGraph: {
    type: "website",
    locale: "en_ZA",
    url: "https://triptiek.co.za",
    siteName: "Triptiek Butchery",
    title: "Triptiek Butchery | Premium Cuts. No Compromise.",
    description:
      "Vanderbijlpark's premium butchery. Fresh daily. Braai ready. Order via WhatsApp.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1558030006-450675393462?w=1200&q=85",
        width: 1200,
        height: 630,
        alt: "Triptiek Butchery — Premium Cuts",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#121212",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-ZA">
      <body className="bg-brand-black text-brand-cream antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-brand-gold focus:text-brand-black focus:px-4 focus:py-2 focus:text-sm focus:font-sans focus:font-600"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
