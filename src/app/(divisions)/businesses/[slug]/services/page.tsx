import type { Metadata } from "next";
import { grad, hl } from "@/config/palette";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { getBusinessBySlug } from "@/config/businesses";
import { BooksSection, UnitsSection } from "@/components/division/extras";
import { Admissions } from "@/components/division/Admissions";
import { Accent, DivisionHero, loadDivision } from "@/components/division/shared";
import { Eyebrow, ImageReveal, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) return {};
  return {
    title: { absolute: `Services | ${d.name}` },
    description: `${d.services.join(", ")}.`,
    alternates: { canonical: `${d.internalPath}/services` },
  };
}

export default async function DivisionServices({ params }: P) {
  const { d, c } = await loadDivision(params);
  return (
    <>
      <DivisionHero
        d={d}
        index="03"
        eyebrow="Our Services"
        lines={["Everything you need,", <Accent key="s" d={d}>in one place.</Accent>]}
        intro={d.shortDescription}
        image={d.gallery[3].src}
        actions={false}
      />

      <section className="py-28">
        <div className="container-x">
          <Eyebrow>{`${d.services.length} Specialist Services`}</Eyebrow>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 max-w-3xl text-5xl sm:text-6xl" text="Explore what we offer." />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {d.services.map((s, i) => (
              <StaggerItem key={s}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white p-8 shadow-editorial transition-all duration-500 hover:-translate-y-2">
                  <span
                    className="absolute inset-x-0 bottom-0 h-0 transition-all duration-500 group-hover:h-full"
                    style={grad(d)}
                    aria-hidden
                  />
                  <span className="relative flex items-center justify-between">
                    <span className="font-heading text-5xl text-slate-200 transition-colors duration-500 group-hover:text-white/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45"
                      style={hl(d)}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                  <h3 className="relative mt-8 font-heading text-2xl font-semibold transition-colors duration-500 group-hover:text-white" style={{ color: d.accentHex }}>
                    {s}
                  </h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-slate-600 transition-colors duration-500 group-hover:text-white/75">
                    {c.serviceDetails[s] ?? d.shortDescription}
                  </p>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="pb-28">
        <div className="container-x grid grid-cols-1 items-center gap-12 overflow-hidden rounded-[24px] text-white lg:grid-cols-2" style={grad(d)}>
          <div className="p-10 sm:p-14">
            <div style={{ ["--eyebrow" as string]: d.highlightHex }}>
              <Eyebrow>Tailored For You</Eyebrow>
            </div>
            <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-4xl sm:text-5xl" text="Not sure which service fits?" />
            <Reveal delay={0.2}>
              <p className="mt-5 text-white/75">Tell us what you need and our team will recommend the right solution.</p>
              <ul className="mt-6 space-y-3 text-sm">
                {c.pillars.slice(0, 3).map((p) => (
                  <li key={p.title} className="flex items-center gap-3">
                    <Check className="h-4 w-4" style={{ color: d.highlightHex }} /> {p.title}
                  </li>
                ))}
              </ul>
              <Link
                href={`${d.internalPath}/contact`}
                className="mt-8 inline-flex min-h-[50px] cursor-pointer items-center gap-2 px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5"
                style={hl(d)}
              >
                {c.ctaLabel} <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <ImageReveal radius={24} className="relative h-full min-h-[320px]">
            <Image src={d.gallery[0].src} alt={d.gallery[0].alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </ImageReveal>
        </div>
      </section>
      <UnitsSection d={d} c={c} />
      {d.slug === "charleston-british-campus" && <Admissions />}
      <BooksSection d={d} c={c} />
    </>
  );
}
