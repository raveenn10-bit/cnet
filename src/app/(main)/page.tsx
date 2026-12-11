import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Building2, Globe2 } from "lucide-react";
import { BlobPortrait } from "@/components/BlobPortrait";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { CinematicHero } from "@/components/cinematic/CinematicHero";
import { ScrubText } from "@/components/cinematic/ScrubText";
import { PortfolioPanels } from "@/components/cinematic/PortfolioPanels";
import { Principles } from "@/components/cinematic/Principles";
import { Counter, Marquee, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

function SectionLabel({ n, children, dark = false }: { n: string; children: React.ReactNode; dark?: boolean }) {
  return (
    <Reveal direction="none" className={`label-idx flex items-center gap-4 ${dark ? "text-champagne" : "text-champagne-dark"}`}>
      <span>({n})</span>
      <span className="bg-shine h-px w-10" />
      <span className={dark ? "text-white/70" : "text-ink/60"}>{children}</span>
    </Reveal>
  );
}

export default function HomePage() {
  const totalServices = BUSINESS_DIVISIONS.reduce((a, b) => a + b.services.length, 0);

  return (
    <>
      <CinematicHero />

      {/* COMPANY CARDS (logo buttons) */}
      <section className="relative bg-ink py-16 text-white sm:py-20">
        <div className="bg-shine absolute inset-x-0 top-0 h-[2px]" />
        <div className="container-x">
          <Reveal direction="none" className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="label-idx text-champagne">Our Companies</span>
              <p className="mt-3 font-heading text-3xl font-medium sm:text-5xl">Purpose-led businesses</p>
            </div>
            <Link href="/businesses" className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-champagne hover:gap-3">
              View all companies <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_DIVISIONS.map((b) => (
              <StaggerItem key={b.slug}>
                <Link
                  href={getBusinessHref(b)}
                  aria-label={`Visit ${b.name}`}
                  className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white text-ink shadow-[0_20px_50px_-25px_rgba(0,0,0,0.6)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_60px_-20px_rgba(247,147,30,0.45)]"
                >
                  <span className="relative block aspect-[16/10] overflow-hidden">
                    <Image src={b.coverImage} alt={b.coverAlt} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <span className="absolute bottom-3 left-3 rounded-xl bg-white p-1.5 shadow-lg">
                      <span className="relative block h-12 w-24">
                        <Image src={b.brandLogo} alt="" fill sizes="96px" className="object-contain" />
                      </span>
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col p-5">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]" style={{ color: b.accentHex }}>{b.industry}</span>
                    <span className="mt-2 font-heading text-xl font-semibold leading-tight">{b.name}</span>
                    <span className="mb-5 mt-2 line-clamp-2 text-sm text-slate-500">{b.shortDescription}</span>
                    <span
                      className="mt-auto inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-all group-hover:gap-3"
                      style={{ backgroundImage: `linear-gradient(120deg, ${b.gradFrom}, ${b.gradTo})` }}
                    >
                      Visit Site <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 01 — STATEMENT */}
      <section className="relative bg-ivory py-28 sm:py-40">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <SectionLabel n="01">The Group</SectionLabel>
          </div>
          <div className="lg:col-span-9">
            <ScrubText
              className="font-heading text-[2.1rem] font-medium leading-[1.12] text-ink sm:text-5xl lg:text-[3.6rem]"
              text="C.NET Holdings is a family of specialist companies united by one promise — to be your *trusted *partner *for *a *better *tomorrow. We educate, heal, connect and build, with international standards and a long-term view."
            />
            <Reveal delay={0.1} className="mt-14 flex flex-wrap items-center gap-6">
              <Link href="/about" className="cta-outline cta-outline-dark">
                About the Group <ArrowUpRight className="h-4 w-4" />
              </Link>
              <span className="text-sm text-slate-500">Headquartered in Colombo, Sri Lanka</span>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FIGURES */}
      <section className="relative overflow-hidden bg-ink py-20 text-white">
        <div className="bg-shine absolute inset-x-0 top-0 h-[2px]" />
        <Stagger className="container-x grid grid-cols-2 lg:grid-cols-4">
          {[
            { n: 4, s: "", l: "Portfolio companies" },
            { n: 4, s: "", l: "International hubs" },
            { n: totalServices, s: "+", l: "Specialist services" },
            { n: 4, s: "", l: "Industries served" },
          ].map((x, i) => (
            <StaggerItem key={x.l} className={`py-6 pr-4 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-8" : ""} ${i % 2 === 1 ? "border-l border-white/10 pl-6 lg:pl-8" : ""}`}>
              <p className="font-heading text-6xl font-medium sm:text-8xl">
                <Counter to={x.n} suffix={x.s} className="text-shine" />
              </p>
              <p className="mt-3 label-idx text-white/55">{x.l}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* 02 — PORTFOLIO */}
      <section className="bg-ink pb-28 pt-24 text-white">
        <div className="container-x">
          <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <SectionLabel n="02" dark>Our Portfolio</SectionLabel>
              <SplitText
                as="h2"
                className="mt-6 max-w-3xl font-heading text-5xl font-medium leading-[1] sm:text-6xl lg:text-7xl"
                text="Four companies. One standard."
              />
            </div>
            <Reveal className="max-w-sm text-sm leading-relaxed text-white/60">
              Hover to explore each company — then step into its dedicated website.
            </Reveal>
          </div>
          <PortfolioPanels />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-shine py-5 font-heading text-2xl italic text-white sm:text-3xl">
        <Marquee items={["Education", "Psychology & Wellness", "Travel & Hospitality", "Engineering & Construction", "Connect · Innovate · Grow"]} />
      </section>

      {/* 03 — PRINCIPLES */}
      <section className="bg-ivory py-28">
        <div className="container-x">
          <SectionLabel n="03">How We Operate</SectionLabel>
          <SplitText
            as="h2"
            className="mt-6 max-w-3xl font-heading text-5xl font-medium leading-[1] text-ink sm:text-6xl lg:text-7xl"
            text="Principles that guide every company."
          />
          <div className="mt-16">
            <Principles />
          </div>
        </div>
      </section>

      {/* 04 — LEADERSHIP */}
      <section className="bg-bo6 relative overflow-hidden py-24 text-white sm:py-28">
        <div className="container-x relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel n="04" dark>Leadership</SectionLabel>
            <Reveal>
              <span className="mt-6 inline-block rounded-full bg-white/15 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur">
                Founder &amp; {COMPANY.ceo.title}
              </span>
            </Reveal>
            <SplitText as="h2" className="mt-5 font-heading text-[2.4rem] font-bold leading-[1.05] sm:text-6xl" text={COMPANY.ceo.name} />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
                Committed to connecting people with opportunity. {COMPANY.ceo.name} leads C.NET Holdings across
                education, psychology and wellness, travel and engineering — and, as a Consultant Psychiatrist &amp;
                Counsellor, life coach and NLP trainer, personally guides clients in Sri Lanka, the UK, Canada and Australia.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about#leadership" className="inline-flex min-h-[52px] items-center gap-3 rounded-full bg-white px-7 text-[11px] font-bold uppercase tracking-[0.22em] text-azure-deep transition-all hover:gap-5">
                  Read Profile <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/businesses/future-mind-life-centre" className="cta-outline">
                  Book a Session
                </Link>
              </div>
            </Reveal>
          </div>
          <Reveal direction="left" className="lg:col-span-6">
            <BlobPortrait
              src={COMPANY.ceo.portraitPath}
              alt={`${COMPANY.ceo.name}, ${COMPANY.ceo.title}`}
              blobFront="linear-gradient(135deg, #FFB347, #F7931E 55%, #E8590C)"
              blobBack="linear-gradient(135deg, #0B3D91, #1565C0 60%, #2E8BEA)"
              accent="#F7931E"
              stats={[
                { icon: Building2, value: "4", label: "Companies" },
                { icon: Globe2, value: "4", label: "Countries" },
              ]}
            />
          </Reveal>
        </div>
      </section>

      {/* 05 — GLOBAL */}
      <section className="relative overflow-hidden bg-ivory py-28">
        <div className="container-x grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel n="05">Global Presence</SectionLabel>
            <SplitText as="h2" className="mt-6 font-heading text-5xl font-medium leading-[1] text-ink sm:text-6xl" text="Rooted in Colombo. Connected to the world." />
            <Reveal delay={0.15}>
              <Link href="/global-presence" className="cta-outline cta-outline-dark mt-10">
                View Global Map <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <Stagger className="grid grid-cols-1 border-t border-ink/10 sm:grid-cols-2 lg:col-span-7">
            {COMPANY.locations.map((l, i) => (
              <StaggerItem key={l.id}>
                <div className={`group relative h-full border-b border-ink/10 py-8 sm:px-6 ${i % 2 === 0 ? "sm:border-r" : ""}`}>
                  <span className="bg-shine absolute left-0 top-0 h-[2px] w-0 transition-all duration-700 group-hover:w-full" />
                  <p className="label-idx text-champagne-dark">{l.regionLabel}</p>
                  <p className="mt-3 flex items-center gap-2 font-heading text-4xl font-medium text-ink">
                    <MapPin className="h-5 w-5 text-azure" /> {l.city}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">{l.country}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* 06 — PARTNER CTA */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0">
          <Image src="/images/journey-dream.webp" alt="" fill sizes="100vw" className="object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
        </div>
        <div className="container-x relative grid grid-cols-1 gap-5 py-28 md:grid-cols-2">
          {[
            { t: "For Clients", h: "Find the right C.NET company for you.", c: "Explore Companies", href: "/businesses" },
            { t: "For Partners & Investors", h: "Grow with a diversified international group.", c: "Start a Conversation", href: "/contact" },
          ].map((x, i) => (
            <Reveal key={x.t} delay={i * 0.15}>
              <Link href={x.href} className="border-shine group flex h-full flex-col justify-between gap-16 rounded-[24px] bg-ink/50 p-8 backdrop-blur-md transition-colors hover:bg-ink/70 sm:p-12">
                <span className="label-idx text-champagne">{x.t}</span>
                <div>
                  <p className="font-heading text-4xl font-medium leading-tight sm:text-5xl">{x.h}</p>
                  <span className="mt-8 inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-champagne transition-all group-hover:gap-5">
                    {x.c} <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
