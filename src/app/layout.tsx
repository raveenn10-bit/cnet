import type { Metadata } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/700.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource-variable/montserrat";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/500.css";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/400-italic.css";
import "@fontsource/poppins/600-italic.css";
import "@fontsource/oswald/500.css";
import "@fontsource/caveat/600.css";
import "@fontsource/caveat/700.css";
import "@fontsource/oswald/600.css";
import "@fontsource/oswald/700.css";
import "./globals.css";
import { COMPANY } from "@/config/company";
import { siteGraph } from "@/config/seo";
import { SmoothScroll } from "@/components/SmoothScroll";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";


export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.domain),
  title: {
    default: `${COMPANY.legalName} | ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.legalName}`,
  },
  description:
    "C.NET HOLDINGS (PVT) LTD. — A diversified international business group connecting education, wellness, travel, engineering and construction across Colombo, London, UAE, and Toronto.",
  alternates: { canonical: "/" },
  applicationName: "C.NET Holdings",
  keywords: [
    "C.NET Holdings", "CNET Holdings Sri Lanka", "holding company Sri Lanka", "Colombo business group",
    "Charleston British Campus", "IGCSE classes Sri Lanka", "Edexcel Cambridge online classes",
    "Future Mind Life Centre", "online counselling Sri Lanka", "Dr. Chaan Wickramasinghe",
    "Travel Lanka Tours", "Sri Lanka tours", "C.NET Engineering & Construction Homes", "house construction Sri Lanka",
  ],
  authors: [{ name: COMPANY.legalName, url: COMPANY.domain }],
  creator: COMPANY.legalName,
  publisher: COMPANY.legalName,
  category: "business",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.legalName} | Connect. Innovate. Grow.`,
    description: "A diversified international holding company in education, wellness, travel and engineering — Colombo, Sri Lanka.",
    images: ["/images/hero-desktop.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: { url: "/apple-touch-icon.png", sizes: "180x180" },
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: COMPANY.domain,
    siteName: COMPANY.legalName,
    title: `${COMPANY.legalName} | Connecting Opportunities. Building a Better Tomorrow.`,
    description:
      "A diversified international business group connecting education, wellness, travel, engineering and construction.",
    images: [{ url: "/images/hero-desktop.webp", width: 1376, height: 768, alt: COMPANY.legalName }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-LK">
      <body className="min-h-screen bg-offwhite font-sans text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraph()) }}
        />
        <SmoothScroll />
        {children}
        <WhatsAppWidget />
        {/* New Year 2027 fireworks: 1 Jan 2027, 00:00 to 18:00 only. */}
        <script async src="/newyear-2027.js" data-tz="+05:30" data-colors="#ffd166,#ff8a2b,#3f8cff,#4cc9f0,#ffb066" />
      </body>
    </html>
  );
}
