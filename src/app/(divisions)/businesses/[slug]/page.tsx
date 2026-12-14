import { DivisionFaq } from "@/components/division/DivisionFaq";
import type { Metadata } from "next";
import { grad, hl } from "@/config/palette";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getBusinessBySlug } from "@/config/businesses";
import { COMPANY } from "@/config/company";
import { Accent, DivisionHero, loadDivision } from "@/components/division/shared";
import { BenefitsSection, BooksSection, FounderSection, UnitsSection, VisionMission } from "@/components/division/extras";
import { Admissions } from "@/components/division/Admissions";
import { BookingSection } from "@/components/division/BookingForm";
import { HorizontalGallery } from "@/components/division/HorizontalGallery";
import {
  Counter,
  Eyebrow,
  ImageReveal,
  Marquee,
  Parallax,
  Reveal,
  SplitText,
  Stagger,
  StaggerItem,
} from "@/components/motion";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) return {};
  return {
    title: { absolute: `${d.name} | ${d.industry}` },
    description: d.shortDescription,
    alternates: { canonical: d.internalPath },
    openGraph: { images: [{ url: d.coverImage }] },
  };
}

export default async function DivisionHome({ params }: P) {
  const { d, c } = await loadDivision(params);
  const base = d.internalPath;

  return (
    <>
      <DivisionHero
        d={d}
        index="01"
        full
        eyebrow={`${d.industry}`}
        lines={[c.heroLines[0], <Accent key="h" d={d}>{c.heroLines[1]}</Accent>]}
        intro={c.heroIntro}
      />

      <section className="py-5 font-heading text-2xl italic sm:text-3xl" style={hl(d)}>
        <Marquee items={c.marquee} />
      </section>

      {/* STATEMENT */}
      <section className="py-28 sm:py-36">
        <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Welcome to {c.shortName}</Eyebrow>
            <SplitText as="h2" stagger={0.035} className="font-heading font-medium leading-[1] mt-8 text-4xl sm:text-5xl lg:text-6xl" text={c.statement} />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-600">{c.story[0]}</p>
              <Link
                href={`${base}/about`}
                className="mt-8 inline-flex min-h-[50px] cursor-pointer items-center gap-2 px-7 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-transform hover:-translate-y-0.5"
                style={grad(d)}
              >
                Our Story <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <ImageReveal radius={24} className="relative aspect-[4/5] overflow-hidden rounded-[24px] shadow-editorial">
              <Parallax className="absolute inset-0" speed={0.12}>
                <Image src={d.coverImage} alt={d.coverAlt} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </Parallax>
            </ImageReveal>
            <Reveal delay={0.4} direction="left" className="absolute -bottom-8 -left-4 w-52 rounded-2xl p-6 text-white shadow-editorial sm:-left-10" >
              <div className="absolute inset-0 rounded-2xl" style={grad(d)} />
              <p className="relative font-heading text-6xl" style={{ color: d.highlightHex }}>
                <Counter to={d.services.length} />
              </p>
              <p className="relative mt-1 text-xs uppercase tracking-[0.2em] text-white/70">Specialist services</p>
            </Reveal>
          </div>
        </div>
      </section>

      <UnitsSection d={d} c={c} />
      {d.slug === "charleston-british-campus" && <Admissions />}
      <BookingSection d={d} />
      <FounderSection d={d} c={c} />

      {/* PILLARS */}
      <section className="py-24 text-white" style={grad(d)}>
        <div className="container-x">
          <div style={{ ["--eyebrow" as string]: d.highlightHex }}>
            <Eyebrow>Why Choose Us</Eyebrow>
          </div>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 max-w-3xl text-5xl sm:text-6xl" text="Built around what matters to you." />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.pillars.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="group h-full rounded-2xl border border-white/15 bg-white/[0.04] p-7 backdrop-blur transition-all duration-500 hover:-translate-y-2 hover:bg-white/[0.09]">
                  <span className="font-heading text-5xl" style={{ color: d.highlightHex }}>0{i + 1}</span>
                  <h3 className="mt-6 font-heading text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <BenefitsSection d={d} c={c} />

      {/* SERVICES PREVIEW */}
      <section className="py-28">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>What We Offer</Eyebrow>
              <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-5xl sm:text-6xl" text="Services, crafted with care." />
            </div>
            <Reveal>
              <Link href={`${base}/services`} className="inline-flex items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline" style={{ color: d.accentHex }}>
                View all {d.services.length} services <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Stagger className="mt-14 grid grid-cols-1 border-t border-black/10 md:grid-cols-2">
            {d.services.slice(0, 6).map((s, i) => (
              <StaggerItem key={s} className="md:[&:nth-child(odd)]:border-r md:[&:nth-child(odd)]:border-black/10 md:[&:nth-child(odd)]:pr-8 md:[&:nth-child(even)]:pl-8">
                <Link
                  href={`${base}/services`}
                  className="group flex cursor-pointer items-center justify-between gap-6 border-b border-black/10 py-7 transition-all duration-500 hover:px-4"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-heading text-lg text-slate-400">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-heading text-2xl font-semibold sm:text-3xl" style={{ color: d.accentHex }}>{s}</span>
                  </span>
                  <span
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 transition-all duration-500 group-hover:rotate-45"
                    style={{ color: d.accentHex }}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <HorizontalGallery
        accent={d.accentHex}
        title="A glimpse inside."
        images={[{ src: d.coverImage, alt: d.coverAlt, caption: d.name, video: d.coverVideo }, ...d.gallery]}
      />

      <BooksSection d={d} c={c} />

      {/* PROCESS */}
      <section className="py-28">
        <div className="container-x">
          <Eyebrow>How It Works</Eyebrow>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 max-w-3xl text-5xl sm:text-6xl" text="Four simple steps." />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {c.process.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="relative h-full overflow-hidden rounded-2xl bg-white p-7 shadow-editorial">
                  <span className="absolute -right-3 -top-6 font-heading text-[7rem] leading-none opacity-[0.07]" style={{ color: d.accentHex }}>{i + 1}</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold text-white" style={grad(d)}>{i + 1}</span>
                  <h3 className="mt-6 font-heading text-2xl font-semibold" style={{ color: d.accentHex }}>{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-16 text-center text-xs text-slate-500">
            {d.name} is a division of{" "}
            <Link href="/" className="font-semibold underline-offset-4 hover:underline">{COMPANY.legalName}</Link>
          </Reveal>
        </div>
      </section>

      <DivisionFaq d={d} />
    </>
  );
}
