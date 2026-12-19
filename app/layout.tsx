import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans, Montserrat } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/MotionProvider";
import { legal, site } from "@/lib/data/site";
import "./globals.css";

// Nadpisy: výrazný grotesk s osobností. Text a UI: klidný, čitelný sans.
const display = Bricolage_Grotesque({
  subsets: ["latin", "latin-ext"],
  variable: "--font-display",
  display: "swap",
});

const sans = Instrument_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});

// Používá se už jen pro značku „X" na stránce 404.
const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["800"],
  variable: "--font-montserrat",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Nexari — Tvorba webových stránek a webových aplikací",
    template: "%s — Nexari",
  },
  description: site.description,
  keywords: [
    "tvorba webových stránek",
    "tvorba webových aplikací",
    "vývoj webů",
    "vývoj webových aplikací",
    "webdesign",
    "firemní web na míru",
  ],
  authors: [{ name: site.founder }],
  creator: site.founder,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: "Nexari — Tvorba webových stránek a webových aplikací",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexari — Tvorba webových stránek a webových aplikací",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    other: {
      "seznam-wmt": "36G6wO8RgZhtTmC8aFx3DfXsNSu0QGEH",
      "msvalidate.01": "A348DD9360E9A39A598282757C2BF554",
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    url: site.url,
    email: site.email,
    telephone: site.phone,
    description: site.description,
    areaServed: "CZ",
    address: {
      "@type": "PostalAddress",
      streetAddress: legal.addressLine1,
      addressLocality: legal.addressLine2,
      addressCountry: "CZ",
    },
    founder: {
      "@type": "Person",
      name: legal.ownerName,
    },
    serviceType: ["Tvorba webových stránek", "Vývoj webových aplikací", "Automatizace procesů přes Make"],
  };

  return (
    <html lang="cs" className={`${display.variable} ${sans.variable} ${montserrat.variable}`}>
      <body className="bg-bg-base font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-md bg-dodger px-4 py-2 text-sm font-semibold text-prussian-dark transition-transform focus:translate-y-0"
        >
          Přeskočit na obsah
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
