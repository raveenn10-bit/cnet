import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BUSINESS_DIVISIONS, getBusinessBySlug } from "@/config/businesses";
import { DIVISION_CONTENT } from "@/config/divisionContent";
import { DivisionNav } from "@/components/division/DivisionNav";
import { DivisionFooter } from "@/components/division/DivisionFooter";
import { ScrollProgress } from "@/components/motion";
import { divisionLd } from "@/config/seo";
import { COMPANY } from "@/config/company";

export function generateStaticParams() {
  return BUSINESS_DIVISIONS.map((b) => ({ slug: b.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const b = `/icons/${slug}`;
  return {
    icons: {
      icon: [
        { url: `${b}.ico`, sizes: "any" },
        { url: `${b}-48.png`, sizes: "48x48", type: "image/png" },
        { url: `${b}-192.png`, sizes: "192x192", type: "image/png" },
        { url: `${b}-512.png`, sizes: "512x512", type: "image/png" },
      ],
      shortcut: `${b}.ico`,
      apple: { url: `${b}-apple.png`, sizes: "180x180" },
    },
  };
}

export default async function DivisionLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) notFound();
  const c = DIVISION_CONTENT[d.slug];
  const siteClass = { "charleston-british-campus": "site-charleston", "future-mind-life-centre": "site-futuremind", "travel-lanka-tours": "site-travel", "engineering-construction": "site-engineering" }[d.slug];
  return (
    <div
      className={siteClass}
      style={
        {
          "--accent": d.accentHex,
          "--accent2": d.highlightHex,
          "--tint": d.surfaceTint,
          "--eyebrow": d.accentHex,
          backgroundColor: d.surfaceTint,
        } as React.CSSProperties
      }
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              divisionLd(d),
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "C.NET Holdings", item: COMPANY.domain },
                  { "@type": "ListItem", position: 2, name: "Businesses", item: `${COMPANY.domain}/businesses` },
                  { "@type": "ListItem", position: 3, name: d.name, item: `${COMPANY.domain}${d.internalPath}` },
                ],
              },
            ],
          }),
        }}
      />
      <ScrollProgress color={d.highlightHex} />
      <DivisionNav
        base={d.internalPath}
        name={d.name}
        logo={d.logoPath}
        logoBg={d.logoBg}
        accent={d.accentHex}
        accent2={d.highlightHex}
        onAccent2={d.onHighlightHex}
        ctaLabel={c.ctaLabel}
      />
      <main>{children}</main>
      <DivisionFooter d={d} />
    </div>
  );
}
