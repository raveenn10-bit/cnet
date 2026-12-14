import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { COMPANY } from "@/config/company";
import { DOCTOR, DOCTOR_BASE, PRINCIPLES } from "@/config/doctor";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { DrCta, DrEyebrow, DrPageHero } from "@/components/doctor/ui";

export const metadata: Metadata = {
  title: { absolute: "About Dr. Chaan Wickramasinghe | Consultant Psychiatrist & Counsellor" },
  description: "Profile of Dr. Chaan Wickramasinghe – Consultant Psychiatrist & Counsellor, life coach and NLP practitioner, leading Future Mind Life Centre and C.NET Holdings, Colombo.",
  alternates: { canonical: `${DOCTOR_BASE}/about` },
};

const MISSION = ["Overcome mental and emotional barriers", "Discover your true potential", "Live a balanced and meaningful life"];
const SUPPORT = ["Stress, anxiety & depression", "Mood & emotional difficulties", "Relationship & family challenges", "Trauma & PTSD", "Sleep & behavioural problems"];

export default function DrAbout() {
  return (
    <>
      <DrPageHero eyebrow="About" title={<span className="brand-name">{DOCTOR.name}</span>} intro="Consultant Psychiatrist & Counsellor, life coach, NLP practitioner and healer — helping people across Sri Lanka and around the world build healthier minds and happier lives." image="/images/wellness-hero-wide.webp" />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-10">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[32px] lg:sticky lg:top-32 lg:self-start">
            <Image src={DOCTOR.portrait} alt={DOCTOR.name} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[35%_center]" />
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-dr-ink/80">
            <DrEyebrow>Profile</DrEyebrow>
            <h2 className="font-display text-4xl font-medium leading-tight text-dr-ink md:text-5xl">Modern psychiatry, delivered with warmth and understanding.</h2>
            <p>
              <strong className="brand-name text-dr-ink">{DOCTOR.name}</strong> is a dedicated mental health professional who combines modern psychiatric
              knowledge with psychological counselling, life coaching, holistic healing and spiritual wisdom.
            </p>
            <p>
              With years of experience guiding individuals and families through emotional, psychological and personal challenges, he offers an
              integrated approach that looks at the whole person — not just the symptoms. Sessions are personal, one-to-one and strictly confidential.
            </p>
            <p>
              He leads <Link href={DOCTOR.practice.href} className="brand-name text-dr-teal underline-offset-4 hover:underline">{DOCTOR.practice.name}</Link>,
              offering care in person in Colombo and online for clients in Sri Lanka, the United Kingdom, Canada, Australia and the Middle East —
              especially Sri Lankans living overseas who want support from someone who understands their language and culture.
            </p>
            <p>
              He is also the CEO / Managing Director of <Link href="/" className="brand-name text-dr-teal underline-offset-4 hover:underline">{COMPANY.shortName}</Link>,
              a diversified group working across education, wellness, travel and engineering.
            </p>

            <div className="grid gap-6 pt-6 sm:grid-cols-2">
              <div className="rounded-3xl border border-dr-line bg-white p-7">
                <h3 className="text-base font-semibold uppercase tracking-[0.14em] text-dr-teal">Roles</h3>
                <ul className="mt-4 space-y-3 text-base">
                  {DOCTOR.roles.map((r) => <li key={r} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-dr-teal" />{r}</li>)}
                </ul>
              </div>
              <div className="rounded-3xl border border-dr-line bg-white p-7">
                <h3 className="text-base font-semibold uppercase tracking-[0.14em] text-dr-teal">Helps people with</h3>
                <ul className="mt-4 space-y-3 text-base">
                  {SUPPORT.map((r) => <li key={r} className="flex gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-dr-teal" />{r}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dr-ink py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <DrEyebrow light>Mission</DrEyebrow>
          <Reveal><p className="mt-6 max-w-4xl font-display text-3xl italic leading-snug md:text-5xl">&ldquo;Small changes create big transformations.&rdquo;</p></Reveal>
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {MISSION.map((m, i) => (
              <StaggerItem key={m} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <span className="font-display text-3xl italic text-dr-gold">0{i + 1}</span>
                <p className="mt-3 text-lg">{m}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <DrEyebrow>Values in practice</DrEyebrow>
          <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((p) => (
              <StaggerItem key={p.title} className="rounded-3xl bg-white p-7 shadow-[0_20px_50px_-35px_rgba(11,43,51,0.4)]">
                <h3 className="text-lg font-semibold text-dr-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-dr-ink/70">{p.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <DrCta />
    </>
  );
}
