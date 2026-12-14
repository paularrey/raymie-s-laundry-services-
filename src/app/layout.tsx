import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FloatingWidgets } from "@/components/layout/floating-widgets";
import { site } from "@/lib/site";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: site.description,
  url: site.url,
  telephone: site.phoneHref,
  image: `${site.url}/images/og-brand.jpg`,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address,
    addressLocality: "Makurdi",
    addressRegion: "Benue State",
    addressCountry: "NG",
  },
  priceRange: "₦₦",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  areaServed: { "@type": "City", name: "Makurdi" },
  sameAs: site.socials.map((s) => s.href).filter((h) => !h.startsWith("TODO")),
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Laundry Services in Makurdi | Raymie's — Wash, Dry & Deliver 24/7",
    template: `%s | ${site.name}`,
  },
  description:
    "Raymie's Laundry Services in Makurdi — free pickup & delivery, wash & fold, dry cleaning, ironing and express laundry. Open 24/7 across Makurdi, Benue State. Book on WhatsApp in 2 minutes.",
  applicationName: site.name,
  keywords: [
    "laundry services in Makurdi",
    "laundry in Makurdi",
    "best laundry in Makurdi",
    "wash and fold Makurdi",
    "dry cleaning Makurdi",
    "pickup and delivery laundry Makurdi",
    "ironing service Makurdi",
    "express laundry Makurdi",
    "24/7 laundry",
    "laundry service",
    "wash and fold",
    "dry cleaning",
    "pickup and delivery laundry",
    "ironing service",
    site.name,
  ],
  icons: {
    icon: [{ url: "/logo-badge.svg", sizes: "any", type: "image/svg+xml" }],
    apple: "/logo.jpeg",
  },
  openGraph: {
    type: "website",
    locale: "en_NG",
    url: site.url,
    siteName: site.name,
    title: "Laundry Services in Makurdi | Raymie's — Wash, Dry & Deliver 24/7",
    description:
      "Free pickup & delivery laundry in Makurdi — wash & fold, dry cleaning, ironing and express service. Open 24/7. Book on WhatsApp.",
    images: [
      {
        url: "/images/og-brand.jpg",
        width: 1200,
        height: 630,
        alt: "Raymie's Laundry Services, Makurdi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Laundry Services in Makurdi | Raymie's",
    description:
      "Free pickup & delivery laundry in Makurdi — wash & fold, dry cleaning, ironing and express. Open 24/7.",
    images: ["/images/og-brand.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: "-BUPppN3LCeOJVx7XEaUjHNbOUeMygrVSWWVpYJgbaQ",
    other: { "google-adsense-account": "ca-pub-9742734809647193" },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-lime-700 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <FloatingWidgets />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9742734809647193"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
