import Image from "next/image";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS } from "@/config/businesses";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { BusinessPortfolio } from "@/components/cinematic/BusinessPortfolio";
import { Principles } from "@/components/cinematic/Principles";
import { GlobalPresenceMap } from "@/components/GlobalPresenceMap";
import { Counter, Reveal } from "@/components/motion";

function SectionLabel({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <p className={`label-idx flex items-center gap-4 ${dark ? "text-champagne" : "text-champagne-dark"}`}>
      <span>{n}</span>
      <span className="h-px w-10 bg-current opacity-60" />
      <span className={dark ? "text-white/70" : "text-ink/60"}>{children}</span>
    </p>
  );
}

export default function HomePage() {
  const totalServices = BUSINESS_DIVISIONS.reduce((a, b) => a + b.services.length, 0);
  const figures = [
    { n: BUSINESS_DIVISIONS.length, s: "", l: "Portfolio companies" },
    { n: COMPANY.locations.length, s: "", l: "International hubs" },
    { n: totalServices, s: "+", l: "Specialist services" },
    { n: BUSINESS_DIVISIONS.length, s: "", l: "Industries served" },
  ];

  return (
    <>
      <CinematicHero />

      {/* 01 — THE GROUP */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel n="01">The Group</SectionLabel>
            <Reveal>
              <h2 className="mt-7 font-heading text-3xl font-semibold leading-[1.12] text-ink sm:text-4xl lg:text-[2.9rem]">
                A family of specialist companies united by one promise:{" "}
                <span className="text-champagne-dark">to be your trusted partner for a better tomorrow.</span>
              </h2>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/65">
                We educate, heal, connect and build, with international standards and a long-term view. Headquartered in
                Colombo, connected to the United Kingdom, the UAE and Canada.
              </p>
              <Link href="/about" className="cta-outline cta-outline-dark mt-9">
                About the Group <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <dl className="grid grid-cols-2 self-end border-t border-ink/10 lg:col-span-5">
            {figures.map((x, i) => (
              <div key={x.l} className={`border-b border-ink/10 py-7 ${i % 2 ? "border-l pl-6" : "pr-6"}`}>
                <dd className="font-heading text-5xl font-semibold tracking-tight text-ink sm:text-6xl">
                  <Counter to={x.n} suffix={x.s} />
                </dd>
                <dt className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-ink/55">{x.l}</dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 02 — PORTFOLIO (single interactive showcase) */}
      <section id="portfolio" className="relative bg-ink py-24 text-white sm:py-32">
        <div className="container-x">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <SectionLabel n="02" dark>Business Portfolio</SectionLabel>
              <h2 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.05] sm:text-5xl">
                Four companies. One standard of excellence.
              </h2>
            </div>
            <Link href="/businesses" className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-champagne hover:gap-3">
              All companies <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <BusinessPortfolio />
        </div>
      </section>

      {/* 03 — PRINCIPLES */}
      <Principles />

      {/* 04 — LEADERSHIP */}
      <section className="bg-ivory py-24 sm:py-32">
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[28px] border border-champagne/70" aria-hidden />
              <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#0057B8] to-ink">
                <Image
                  src={COMPANY.ceo.portraitPath}
                  alt={`${COMPANY.ceo.name}, ${COMPANY.ceo.title}`}
                  fill
                  sizes="(min-width:1024px) 40vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>
          <div className="lg:col-span-7 lg:pl-8">
            <SectionLabel n="04">Leadership</SectionLabel>
            <Reveal>
              <blockquote className="mt-8 font-serif text-3xl italic leading-snug text-ink sm:text-[2.4rem]">
                &ldquo;Committed to connecting people with opportunity.&rdquo;
              </blockquote>
              <p className="mt-8 font-heading text-2xl font-semibold text-ink">{COMPANY.ceo.name}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-champagne-dark">
                Founder &amp; {COMPANY.ceo.title}
              </p>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-ink/65">
                {COMPANY.ceo.name} leads C.NET Holdings across education, psychology and wellness, travel and engineering.
                As a Consultant Psychiatrist &amp; Counsellor, life coach and NLP practitioner, he personally guides clients in Sri
                Lanka, the UK, Canada and Australia.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/dr-chaan-wickramasinghe" className="cta-primary">
                  Read Profile <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/businesses/future-mind-life-centre/contact" className="cta-outline cta-outline-dark">
                  Book a Session
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 05 — GLOBAL PRESENCE (interactive map) */}
      <GlobalPresenceMap />

      <FaqSection />

      {/* 06 — CTA */}
      <section className="relative overflow-hidden bg-ink text-white">
        <Image src="/images/journey-dream.webp" alt="" fill sizes="100vw" className="object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="container-x relative flex flex-col items-start justify-between gap-10 py-24 lg:flex-row lg:items-end">
          <div>
            <SectionLabel n="06" dark>Work With Us</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-4xl font-semibold leading-[1.05] sm:text-5xl">
              Find the right C.NET company, or grow with a diversified international group.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/businesses" className="cta-primary">
              Explore Companies <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href="/contact" className="cta-outline">
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
