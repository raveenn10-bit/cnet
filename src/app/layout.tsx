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

const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.legalName,
  url: COMPANY.domain,
  email: COMPANY.email,
  telephone: "+94712669669",
  slogan: COMPANY.tagline,
  areaServed: ["Sri Lanka", "United Kingdom", "United Arab Emirates", "Canada"],
  founder: {
    "@type": "Person",
    name: COMPANY.ceo.name,
    jobTitle: COMPANY.ceo.title,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-offwhite font-sans text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_LD) }}
        />
        <SmoothScroll />
        {children}
        <WhatsAppWidget />
      </body>
    </html>
  );
}
