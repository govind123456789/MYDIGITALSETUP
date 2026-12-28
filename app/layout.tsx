import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Providers from "./providers";
import { themeScript } from "@/lib/theme";

const geistSans = localFont({
  src: "./fonts/Geist-Variable.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMono-Variable.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  preload: false,
});
const archivo = localFont({
  src: "./fonts/Archivo-Variable.woff2",
  variable: "--font-archivo",
  weight: "100 900",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});
// The main file has no rupee sign, so prices take it from this small one.
const archivoRupee = localFont({
  src: "./fonts/Archivo-Rupee.woff2",
  variable: "--font-archivo-rupee",
  weight: "100 900",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const siteUrl = "https://mydigitalsetups.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "My Digital Setups | E-Commerce Account Management & Website Development Agency",
    template: "%s | My Digital Setups",
  },
  description:
    "My Digital Setups helps Indian businesses grow online with Amazon, Flipkart, Meesho & Myntra account management, website development, SEO, and GST/business registration — serving Meerut, Falna (Rajasthan) & Pan-India.",
  keywords: [
    "e-commerce account management",
    "Amazon seller account management India",
    "Flipkart account management",
    "Meesho account management",
    "marketplace account management agency",
    "website development Meerut",
    "digital marketing Rajasthan",
    "GST registration agency",
  ],
  authors: [{ name: "My Digital Setups" }],
  creator: "My Digital Setups",
  publisher: "My Digital Setups",
  formatDetection: { email: false, address: false, telephone: true },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "My Digital Setups",
    title: "My Digital Setups | E-Commerce Account Management & Website Development Agency",
    description:
      "Amazon, Flipkart, Meesho & Myntra account management, website development, SEO and business registration for Indian sellers — Pan-India service.",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "My Digital Setups" }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og.png"],
    title: "My Digital Setups | E-Commerce Growth Agency",
    description:
      "Amazon, Flipkart, Meesho & Myntra account management, website development, SEO and business registration for Indian sellers.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "My Digital Setups",
  url: siteUrl,
  logo: `${siteUrl}/images/logo-mark.png`,
  image: `${siteUrl}/images/og.png`,
  description:
    "E-commerce account management (Amazon, Flipkart, Meesho, Myntra, Nykaa, Blinkit and more), website development, SEO/SMO, and business registration services (GST, IEC, Trademark, MSME) for sellers across India.",
  email: "mydigitalsetups@gmail.com",
  telephone: "+91-9468810901",
  priceRange: "₹₹",
  areaServed: { "@type": "Country", name: "India" },
  sameAs: [
    "https://www.instagram.com/mydigital_setups",
    "https://www.facebook.com/profile.php?id=61592303164597",
  ],
  location: [
    {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Shyam Plaza, Baghpat Road",
        addressLocality: "Meerut",
        addressRegion: "Uttar Pradesh",
        postalCode: "250002",
        addressCountry: "IN",
      },
      telephone: "+91-7078588977",
    },
    {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Falna",
        addressRegion: "Rajasthan",
        postalCode: "306116",
        addressCountry: "IN",
      },
      telephone: "+91-9468810901",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} ${archivo.variable} ${archivoRupee.variable}`}>
      <head>
        {/* Runs before the first paint, so the page never flashes in the wrong theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="bg-page text-ink font-sans antialiased">
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </Providers>
      </body>
    </html>
  );
}