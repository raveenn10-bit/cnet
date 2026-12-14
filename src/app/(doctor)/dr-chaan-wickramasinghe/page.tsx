import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarCheck, Check, Globe2, Languages, Lock, MessageCircle, Phone, ShieldCheck, Compass, Leaf, MessageCircleHeart, Stethoscope, Users, Video } from "lucide-react";
import { COMPANY } from "@/config/company";
import { CONDITIONS, DOCTOR, DOCTOR_BASE, FAQS, PRINCIPLES, SERVICES, STEPS, waLink } from "@/config/doctor";
import { FadeIn, Reveal, Stagger, StaggerItem } from "@/components/motion";
import { DrCta, DrEyebrow, DrFaq } from "@/components/doctor/ui";

const URL = `${COMPANY.domain}${DOCTOR_BASE}`;
const DESC =
  "Dr. Chaan Wickramasinghe – Consultant Psychiatrist & Counsellor in Colombo, Sri Lanka. Confidential care for stress, anxiety, depression, trauma and family challenges, in person and online worldwide.";

export const metadata: Metadata = {
  title: { absolute: "Dr. Chaan Wickramasinghe | Consultant Psychiatrist & Counsellor, Colombo – Online Worldwide" },
  description: DESC,
  keywords: ["Dr. Chaan Wickramasinghe", "Dr Chaan Wickramasinghe", "psychiatrist Colombo", "psychiatrist Sri Lanka", "counsellor Sri Lanka", "online counselling Sri Lanka", "Sinhala counselling online", "life coach Sri Lanka", "NLP practitioner Sri Lanka"],
  alternates: { canonical: DOCTOR_BASE },
  openGraph: { type: "profile", url: URL, title: "Dr. Chaan Wickramasinghe – Consultant Psychiatrist & Counsellor", description: DESC, images: [DOCTOR.portrait] },
};

const ICONS = { Stethoscope, MessageCircleHeart, Users, Video, Compass, Leaf } as const;

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Physician", "MedicalBusiness"],
      "@id": `${URL}#practice`,
      name: DOCTOR.name,
      description: DESC,
      url: URL,
      image: `${COMPANY.domain}${DOCTOR.portrait}`,
      telephone: "+94712669669",
      email: DOCTOR.email,
      medicalSpecialty: "Psychiatric",
      address: { "@type": "PostalAddress", streetAddress: "Flower Road", addressLocality: "Colombo 7", addressCountry: "LK" },
      areaServed: DOCTOR.serving,
      availableLanguage: ["Sinhala", "English"],
      parentOrganization: { "@id": `${COMPANY.domain}/#organization` },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function DrHome() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />

      {/* HERO */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pt-44">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-dr-mint blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-10">
          <div>
            <FadeIn><DrEyebrow>Consultant Psychiatrist &amp; Counsellor · Colombo</DrEyebrow></FadeIn>
            <FadeIn delay={0.1}>
              <h1 className="mt-6 font-display text-[3.2rem] font-medium leading-[0.98] text-dr-ink md:text-[5.2rem]">
                A calmer mind.<br /><span className="italic text-dr-teal">A fuller life.</span>
              </h1>
            </FadeIn>
            <FadeIn delay={0.2}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-dr-ink/75">
                Confidential, compassionate care from <strong className="brand-name text-dr-ink">{DOCTOR.name}</strong> for stress, anxiety,
                depression, trauma and relationship challenges — in person in Colombo and online, wherever you are in the world.
              </p>
            </FadeIn>
            <FadeIn delay={0.3} className="mt-9 flex flex-wrap gap-3">
              <Link href={`${DOCTOR_BASE}/contact#book`} className="dr-btn"><CalendarCheck className="h-4 w-4" /> Book a consultation</Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="dr-btn-outline"><MessageCircle className="h-4 w-4" /> WhatsApp {DOCTOR.phone.display}</a>
            </FadeIn>
            <FadeIn delay={0.4} className="mt-10 grid max-w-xl grid-cols-2 gap-4 text-sm text-dr-ink/75 sm:grid-cols-4">
              {[
                [Lock, "Confidential"],
                [Globe2, "Online worldwide"],
                [Languages, "Sinhala & English"],
                [ShieldCheck, "No referral needed"],
              ].map(([Icon, label]) => {
                const I = Icon as typeof Lock;
                return (
                  <span key={label as string} className="flex items-center gap-2"><I className="h-4 w-4 text-dr-teal" />{label as string}</span>
                );
              })}
            </FadeIn>
          </div>

          <FadeIn delay={0.2} className="relative mx-auto w-full max-w-[460px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[36px] rounded-tr-[120px] shadow-[0_40px_80px_-40px_rgba(11,43,51,0.55)]">
              <Image src={DOCTOR.portrait} alt={`${DOCTOR.name}, Consultant Psychiatrist & Counsellor`} fill priority sizes="(min-width:1024px) 460px, 90vw" className="object-cover object-[35%_center]" />
            </div>
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
              <p className="text-xs uppercase tracking-[0.18em] text-dr-teal">Serving clients in</p>
              <p className="mt-1 text-sm font-semibold text-dr-ink">Sri Lanka · UK · Canada · Australia</p>
            </div>
            <div className="absolute -right-2 top-8 hidden rounded-2xl bg-dr-teal px-4 py-3 text-white shadow-xl sm:block">
              <p className="text-xs text-white/75">Sessions</p>
              <p className="text-sm font-semibold">Online &amp; in person</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CONDITIONS */}
      <section className="border-y border-dr-line bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal><h2 className="font-display text-3xl font-medium text-dr-ink md:text-4xl">Support for the things that weigh on you</h2></Reveal>
          <Stagger className="mt-8 flex flex-wrap gap-3">
            {CONDITIONS.map((c) => (
              <StaggerItem key={c}>
                <span className="inline-flex items-center gap-2 rounded-full border border-dr-line bg-dr-ivory px-4 py-2 text-[15px] text-dr-ink">
                  <Check className="h-4 w-4 text-dr-teal" />{c}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <DrEyebrow>Services</DrEyebrow>
              <Reveal><h2 className="mt-5 max-w-2xl font-display text-4xl font-medium leading-tight text-dr-ink md:text-6xl">Care that brings mind, body and life back into balance</h2></Reveal>
            </div>
            <Link href={`${DOCTOR_BASE}/services#all-services`} className="flex items-center gap-2 font-semibold text-dr-teal hover:gap-3">All services <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => {
              const Icon = ICONS[s.icon as keyof typeof ICONS];
              return (
                <StaggerItem key={s.slug}>
                  <Link href={`${DOCTOR_BASE}/services#${s.slug}`} className="group flex h-full flex-col rounded-3xl border border-dr-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-dr-teal/40 hover:shadow-[0_30px_60px_-35px_rgba(11,43,51,0.45)]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-dr-mint text-dr-teal transition-colors group-hover:bg-dr-teal group-hover:text-white"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-6 text-xl font-semibold text-dr-ink">{s.title}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-dr-ink/70">{s.short}</p>
                    <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-dr-teal">Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="bg-dr-ink py-24 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <Reveal className="relative aspect-[4/5] max-w-md overflow-hidden rounded-[32px]">
            <Image src={DOCTOR.clinicalPortrait} alt={`${DOCTOR.name} at Future Mind Life Centre`} fill sizes="(min-width:1024px) 440px, 90vw" className="object-cover" />
          </Reveal>
          <div>
            <DrEyebrow light>Meet your doctor</DrEyebrow>
            <Reveal><h2 className="brand-name mt-5 text-4xl md:text-5xl">{DOCTOR.name}</h2></Reveal>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              Dr. Chaan combines modern psychiatric knowledge with counselling, life coaching and holistic healing — an integrated approach
              that helps people overcome emotional, psychological and personal challenges and live a balanced, meaningful life.
            </p>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {DOCTOR.roles.slice(0, 4).map((r) => (
                <li key={r} className="flex items-center gap-3 text-white/85"><span className="h-1.5 w-1.5 rounded-full bg-dr-gold" />{r}</li>
              ))}
            </ul>
            <Link href={`${DOCTOR_BASE}/about`} className="dr-btn-light mt-10">Read full profile <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <DrEyebrow>Approach</DrEyebrow>
          <Reveal><h2 className="mt-5 max-w-3xl font-display text-4xl font-medium leading-tight text-dr-ink md:text-5xl">Every person is different. So is every care plan.</h2></Reveal>
          <Stagger className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-dr-line bg-dr-line sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p, i) => (
              <StaggerItem key={p.title} className="bg-white p-8">
                <span className="font-display text-4xl italic text-dr-gold">0{i + 1}</span>
                <h3 className="mt-4 text-lg font-semibold text-dr-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-dr-ink/70">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-dr-mint/60 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <DrEyebrow>How it works</DrEyebrow>
          <Reveal><h2 className="mt-5 font-display text-4xl font-medium text-dr-ink md:text-5xl">Booking is simple</h2></Reveal>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.title} className="relative rounded-3xl bg-white p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dr-teal text-sm font-semibold text-white">{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-dr-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-dr-ink/70">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`${DOCTOR_BASE}/consultations`} className="dr-btn-outline">Online &amp; in-person sessions</Link>
            <a href={DOCTOR.phone.href} className="dr-btn"><Phone className="h-4 w-4" /> Call {DOCTOR.phone.display}</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <DrEyebrow>Questions</DrEyebrow>
            <h2 className="mt-5 font-display text-4xl font-medium text-dr-ink md:text-5xl">Frequently asked</h2>
            <p className="mt-5 leading-relaxed text-dr-ink/70">Can&apos;t find your answer? Call or WhatsApp {DOCTOR.phone.display}.</p>
          </div>
          <DrFaq items={FAQS.slice(0, 5)} />
        </div>
      </section>

      <DrCta />
    </>
  );
}
