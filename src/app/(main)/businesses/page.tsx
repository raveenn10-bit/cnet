import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, ImageReveal, Parallax, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Our Businesses",
  description:
    "Explore the four divisions of C.NET Holdings — Charleston British Campus, Future Mind Life Centre, Travel Lanka Tours and C.NET Engineering & Construction Homes.",
  alternates: { canonical: "/businesses" },
};

export default function BusinessesPage() {
  return (
    <>
      <PageHero
        index="03"
        eyebrow="Our Portfolio"
        lines={["Four divisions.", <span key="b" className="italic text-gold-gradient">Endless possibility.</span>]}
        intro="Education, wellness, travel and engineering — each with its own dedicated website, team and expertise. Choose a division to explore."
        image="/images/engineering-hero-wide.webp"
      />

      <section className="bg-ivory py-24">
        <div className="container-x space-y-32">
          {BUSINESS_DIVISIONS.map((b, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={b.slug} className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
                <div className={`lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
                  <ImageReveal radius={24} className="relative aspect-[16/11] overflow-hidden rounded-[24px] shadow-editorial">
                    <Parallax className="absolute inset-0" speed={0.12}>
                      <Image src={b.coverImage} alt={b.coverAlt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
                    </Parallax>
                    <span className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-1.5 font-heading text-lg font-semibold text-navy backdrop-blur">
                      {b.number}
                    </span>
                  </ImageReveal>
                </div>
                <div className={`lg:col-span-5 ${flip ? "lg:order-1" : ""}`}>
                  <Reveal>
                    <span className="flex h-16 w-16 items-center justify-center rounded-2xl p-2 shadow-md" style={{ backgroundColor: b.logoBg }}>
                      <Image src={b.logoPath} alt={`${b.name} logo`} width={56} height={56} className="h-full w-full object-contain" />
                    </span>
                  </Reveal>
                  <div className="mt-6">
                    <Eyebrow>{b.industry}</Eyebrow>
                  </div>
                  <SplitText as="h2" className="brand-name mt-4 font-heading font-medium leading-[1] text-4xl text-navy sm:text-5xl" text={b.name} />
                  <Reveal delay={0.15}>
                    <p className="mt-5 text-base leading-relaxed text-slate-600">{b.overview}</p>
                  </Reveal>
                  <Stagger className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {b.services.slice(0, 6).map((s) => (
                      <StaggerItem key={s}>
                        <p className="flex items-center gap-2 text-sm text-slate-700">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: b.accentSecondaryHex }} />
                          {s}
                        </p>
                      </StaggerItem>
                    ))}
                  </Stagger>
                  <Reveal delay={0.2}>
                    <Link
                      href={getBusinessHref(b)}
                      className="mt-8 inline-flex min-h-[52px] cursor-pointer items-center gap-3 rounded-full px-7 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:gap-5 hover:shadow-editorial"
                      style={{ backgroundColor: b.accentHex }}
                    >
                      Explore Website <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
