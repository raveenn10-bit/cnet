import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, Target, Eye } from "lucide-react";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, ImageReveal, Parallax, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Corporate overview, vision, mission, values and leadership of C.NET HOLDINGS (PVT) LTD. — a diversified international business group.",
  alternates: { canonical: "/about" },
};

const JOURNEY = [
  { k: "Dream", t: "A vision for connected opportunity", d: "A group founded on the belief that education, wellbeing, travel and infrastructure grow stronger together." },
  { k: "Learn", t: "Building specialist divisions", d: "Each business is developed around dedicated expertise and international quality benchmarks." },
  { k: "Explore", t: "Reaching across borders", d: "Partnerships spanning Sri Lanka, the United Kingdom, the UAE and Canada." },
  { k: "Grow", t: "A better tomorrow", d: "Long-term value for clients, students, travellers, partners and the communities we serve." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Corporate Profile"
        lines={["A group built", <span key="a" className="italic text-gold-gradient">on connection.</span>]}
        intro={`${COMPANY.legalName} unites four distinct sectors — education, psychology and wellness, travel and hospitality, and engineering and construction — under one standard of integrity and excellence.`}
        image="/images/corporate-2.webp"
      />

      {/* OVERVIEW */}
      <section className="bg-offwhite py-28">
        <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-editorial">
            <Parallax className="absolute inset-0" speed={0.1}>
              <Image src="/images/global-connectivity.webp" alt="International business hub skyline" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </Parallax>
          </ImageReveal>
          <div>
            <Eyebrow>Corporate Overview</Eyebrow>
            <SplitText as="h2" className="display mt-6 text-4xl text-navy sm:text-5xl" text="Diversified by design. United by purpose." />
            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-relaxed text-slate-600">
                C.NET HOLDINGS (PVT) LTD. is a diversified corporate holdings group headquartered in Colombo,
                Sri Lanka, with international engagement across London, the UAE and Toronto. Our divisions share
                governance, values and a commitment to service — while each operates with the focus of a specialist.
              </p>
            </Reveal>
            <Stagger className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <StaggerItem>
                <div className="h-full rounded-3xl bg-navy p-7 text-white">
                  <Eye className="h-6 w-6 text-gold" />
                  <h3 className="mt-5 font-heading text-2xl">Vision</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    To serve as a trusted international partner connecting people, learning, wellbeing, travel and
                    infrastructure for a stronger tomorrow.
                  </p>
                </div>
              </StaggerItem>
              <StaggerItem>
                <div className="h-full rounded-3xl border border-navy/10 bg-white p-7">
                  <Target className="h-6 w-6 text-gold-muted" />
                  <h3 className="mt-5 font-heading text-2xl text-navy">Mission</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    To deliver dependable, ethical and forward-looking services across every division while
                    building meaningful international connectivity.
                  </p>
                </div>
              </StaggerItem>
            </Stagger>
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="bg-navy-dark py-28 text-white">
        <div className="container-x">
          <Eyebrow>Our Philosophy</Eyebrow>
          <SplitText as="h2" className="display mt-6 max-w-3xl text-5xl sm:text-6xl" text="Dream. Learn. Explore. Grow." />
          <div className="relative mt-16">
            <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-gold via-gold/30 to-transparent lg:left-0 lg:top-5 lg:h-px lg:w-full lg:bg-gradient-to-r" />
            <Stagger className="grid grid-cols-1 gap-10 lg:grid-cols-4">
              {JOURNEY.map((j, i) => (
                <StaggerItem key={j.k} className="relative pl-14 lg:pl-0 lg:pt-14">
                  <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold bg-navy-dark font-heading text-lg text-gold">
                    {i + 1}
                  </span>
                  <p className="font-heading text-4xl italic text-gold">{j.k}</p>
                  <h3 className="mt-3 text-lg font-semibold">{j.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{j.d}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section id="leadership" className="bg-offwhite py-28">
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-editorial">
              <Image src={COMPANY.ceo.portraitPath} alt={`${COMPANY.ceo.name}, ${COMPANY.ceo.title}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-top" />
            </ImageReveal>
            <div className="absolute -right-3 -top-3 -z-0 h-full w-full rounded-[28px] border border-gold/50" aria-hidden />
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>Executive Leadership</Eyebrow>
            <SplitText as="h2" className="display mt-6 text-5xl text-navy sm:text-6xl" text={COMPANY.ceo.name} />
            <Reveal delay={0.2}>
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.26em] text-gold-muted">
                {COMPANY.ceo.title} · {COMPANY.legalName}
              </p>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600">
                {COMPANY.ceo.name} leads {COMPANY.shortName} across its diversified portfolio in education,
                psychology and wellness, travel and hospitality, and engineering and construction — guiding the
                group&apos;s growth across Sri Lanka, the United Kingdom, the UAE and Canada.
              </p>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-navy">
                <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 hover:text-gold-muted">
                  <Mail className="h-4 w-4 text-gold-muted" /> {COMPANY.email}
                </a>
                <a href={COMPANY.phones[0].href} className="inline-flex items-center gap-2 hover:text-gold-muted">
                  <Phone className="h-4 w-4 text-gold-muted" /> {COMPANY.phones[0].display}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* DIVISIONS */}
      <section className="border-t border-navy/10 bg-white py-28">
        <div className="container-x">
          <Eyebrow>Group Divisions</Eyebrow>
          <SplitText as="h2" className="display mt-6 text-5xl text-navy sm:text-6xl" text="Four businesses. One family." />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
            {BUSINESS_DIVISIONS.map((d) => (
              <StaggerItem key={d.id}>
                <Link
                  href={getBusinessHref(d)}
                  className="group relative flex h-full cursor-pointer items-center gap-6 overflow-hidden rounded-3xl border border-navy/10 bg-offwhite p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:shadow-editorial"
                >
                  <span className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl">
                    <Image src={d.coverImage} alt="" fill sizes="96px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                  <span className="flex-1">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-muted">
                      {d.number} · {d.industry}
                    </span>
                    <span className="mt-1 block font-heading text-2xl font-semibold text-navy">{d.name}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-navy transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
