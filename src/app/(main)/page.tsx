import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown, Lightbulb, ShieldCheck, Award, Handshake, Globe2 } from "lucide-react";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS } from "@/config/businesses";
import { BusinessStack } from "@/components/BusinessStack";
import {
  Counter,
  Eyebrow,
  FadeIn,
  HeroLines,
  ImageReveal,
  Marquee,
  Parallax,
  Reveal,
  SplitText,
  Stagger,
  StaggerItem,
} from "@/components/motion";

const VALUE_ICONS = [Lightbulb, ShieldCheck, Award, Handshake, Globe2];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-navy-dark pb-16 pt-36 text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-desktop.webp"
            alt="C.NET Holdings corporate skyline"
            fill
            priority
            sizes="100vw"
            className="kenburns hidden object-cover sm:block"
          />
          <Image
            src="/images/hero-mobile.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="kenburns object-cover sm:hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-navy/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/80 to-transparent" />
        </div>
        <div className="logo-aurora pointer-events-none absolute -right-[10%] top-[8%] h-[80vmin] w-[80vmin] rounded-full mix-blend-screen" />

        <div className="container-x relative">
          <FadeIn>
            <span className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-logo backdrop-blur-md">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-logo" />
              {COMPANY.legalName}
            </span>
          </FadeIn>
          <HeroLines
            className="display mt-8 text-[3.4rem] sm:text-8xl lg:text-[9.5rem]"
            lines={[
              "Connect.",
              <span key="i" className="italic text-gold-gradient">Innovate.</span>,
              "Grow.",
            ]}
          />
          <div className="mt-10 flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <FadeIn delay={0.8}>
              <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                A diversified international business group connecting education, wellness, travel,
                engineering and construction — across Sri Lanka, the United Kingdom, the UAE and Canada.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/businesses" className="btn-gold">
                  Explore Our Businesses <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/about" className="btn-ghost">
                  Our Story
                </Link>
              </div>
            </FadeIn>
            <FadeIn delay={1} className="hidden lg:block">
              <div className="flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-white/60">
                <span className="relative h-14 w-px overflow-hidden bg-white/20">
                  <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-logo" />
                </span>
                Scroll to discover
                <ArrowDown className="h-4 w-4" />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-navy/10 bg-logo-deep py-5 font-heading text-2xl italic text-white sm:text-3xl">
        <Marquee
          items={[
            "Education & Professional Development",
            "Psychology & Wellness",
            "Travel & Hospitality",
            "Engineering & Construction",
            "Dream · Learn · Explore",
          ]}
        />
      </section>

      {/* INTRO STATEMENT */}
      <section className="relative overflow-hidden bg-offwhite py-28 sm:py-36">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow>Who We Are</Eyebrow>
            <SplitText
              as="h2"
              stagger={0.035}
              className="display mt-8 text-4xl text-navy sm:text-5xl lg:text-6xl"
              text="One group. Four specialist businesses. A single promise — to be your trusted partner for a better tomorrow."
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-slate-600">
                {COMPANY.shortName} brings together learning, wellbeing, exploration and infrastructure under
                one governance standard. Every division is led with the same principles of integrity,
                excellence and international connectivity.
              </p>
              <Link href="/about" className="btn-dark mt-8">
                About the Group <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <div className="relative lg:col-span-5">
            <ImageReveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-editorial">
              <Parallax className="absolute inset-0" speed={0.12}>
                <Image src="/images/corporate-1.webp" alt="C.NET Holdings corporate team" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
              </Parallax>
            </ImageReveal>
            <Reveal delay={0.4} direction="left" className="absolute -bottom-10 -left-4 w-56 rounded-3xl bg-navy p-6 text-white shadow-editorial sm:-left-10">
              <p className="font-heading text-6xl text-logo">
                <Counter to={4} />
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/70">Countries of presence</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative bg-navy py-20 text-white">
        <div className="bg-logo absolute inset-x-0 top-0 h-[3px]" />
        <div className="bg-logo absolute inset-x-0 bottom-0 h-[3px]" />
        <Stagger className="container-x grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {[
            { n: 4, s: "", l: "Business divisions" },
            { n: 4, s: "", l: "International hubs" },
            { n: BUSINESS_DIVISIONS.reduce((a, b) => a + b.services.length, 0), s: "+", l: "Specialist services" },
            { n: 5, s: "", l: "Core values" },
          ].map((x) => (
            <StaggerItem key={x.l} className="border-l border-white/15 pl-6">
              <p className="font-heading text-6xl text-logo sm:text-7xl">
                <Counter to={x.n} suffix={x.s} />
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-white/60">{x.l}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* BUSINESSES */}
      <section className="bg-[#EEF1F5] py-28">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Eyebrow>Our Businesses</Eyebrow>
              <SplitText
                as="h2"
                className="display mt-6 max-w-3xl text-5xl text-navy sm:text-6xl lg:text-7xl"
                text="Four worlds, one standard of excellence."
              />
            </div>
            <Reveal>
              <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                Scroll through each division — then tap <strong>Explore</strong> to enter its dedicated website.
              </p>
            </Reveal>
          </div>
          <BusinessStack />
        </div>
      </section>

      {/* VALUES */}
      <section className="relative overflow-hidden bg-offwhite py-28">
        <div className="container-x">
          <div className="text-center">
            <Eyebrow>Our Values</Eyebrow>
            <SplitText
              as="h2"
              className="display mx-auto mt-6 max-w-3xl text-5xl text-navy sm:text-6xl"
              text="The principles behind every partnership."
            />
          </div>
          <Stagger className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {COMPANY.values.map((v, i) => {
              const Icon = VALUE_ICONS[i % VALUE_ICONS.length];
              return (
                <StaggerItem key={v.title}>
                  <div className="group h-full cursor-default rounded-3xl border border-navy/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#27AAE1]/60 hover:shadow-editorial">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-logo-deep text-white shadow-lg transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-6 font-heading text-2xl font-semibold text-navy">{v.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{v.description}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* LEADERSHIP QUOTE */}
      <section className="grain on-dark relative overflow-hidden bg-navy-dark py-28 text-white">
        <div className="orb pointer-events-none absolute -right-20 top-10 h-96 w-96 rounded-full bg-[#27AAE1]/30" />
        <div className="container-x relative grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          <ImageReveal className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[28px] lg:col-span-4">
            <Image src={COMPANY.ceo.portraitPath} alt={`${COMPANY.ceo.name}, ${COMPANY.ceo.title}`} fill sizes="400px" className="object-cover object-top" />
          </ImageReveal>
          <div className="lg:col-span-8">
            <Eyebrow>Leadership & Mission</Eyebrow>
            <SplitText
              as="p"
              stagger={0.04}
              className="mt-8 font-heading text-3xl italic leading-snug text-white sm:text-5xl"
              text="Our mission: to be your trusted partner for a better tomorrow — connecting people with opportunity across four sectors and four countries."
            />
            <Reveal delay={0.3} className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-logo" />
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-white/50">Led by</p>
                <p className="font-semibold">{COMPANY.ceo.name}</p>
                <p className="text-xs uppercase tracking-[0.22em] text-logo">{COMPANY.ceo.title}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GLOBAL TEASER */}
      <section className="bg-offwhite py-28">
        <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-2">
          <div>
            <Eyebrow>Global Presence</Eyebrow>
            <SplitText as="h2" className="display mt-6 text-5xl text-navy sm:text-6xl" text="Rooted in Colombo. Connected to the world." />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600">
                From our Colombo headquarters we coordinate partnerships across London, the UAE and Toronto —
                bridging opportunity for students, clients, travellers and investors.
              </p>
            </Reveal>
            <Stagger className="mt-10 grid grid-cols-2 gap-4">
              {COMPANY.locations.map((l) => (
                <StaggerItem key={l.id}>
                  <div className="rounded-2xl border border-navy/10 bg-white p-5">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-logo-deep">{l.regionLabel}</p>
                    <p className="mt-1 font-heading text-2xl font-semibold text-navy">{l.city}</p>
                    <p className="text-xs text-slate-500">{l.country}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2}>
              <Link href="/global-presence" className="btn-dark mt-10">
                View the Map <ArrowUpRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-square overflow-hidden rounded-[28px] shadow-editorial">
            <Parallax className="absolute inset-0" speed={0.1}>
              <Image src="/images/global-connectivity.webp" alt="Global connectivity network" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
            </Parallax>
          </ImageReveal>
        </div>
      </section>
    </>
  );
}
