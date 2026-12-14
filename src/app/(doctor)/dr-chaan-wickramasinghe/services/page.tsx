import type { Metadata } from "next";
import Link from "next/link";
import { CalendarCheck, Check, Compass, Leaf, MessageCircleHeart, Stethoscope, Users, Video } from "lucide-react";
import { ALL_SERVICES, CONDITIONS, DOCTOR_BASE, SERVICES } from "@/config/doctor";
import { Reveal } from "@/components/motion";
import { DrCta, DrPageHero } from "@/components/doctor/ui";

export const metadata: Metadata = {
  title: { absolute: "Services | Dr. Chaan Wickramasinghe – Psychiatry, Counselling & Coaching" },
  description: "Psychiatric care, psychological counselling, child, couple and family counselling, online counselling worldwide, life coaching, NLP and holistic healing with Dr. Chaan Wickramasinghe.",
  alternates: { canonical: `${DOCTOR_BASE}/services` },
};

const ICONS = { Stethoscope, MessageCircleHeart, Users, Video, Compass, Leaf } as const;

export default function DrServices() {
  return (
    <>
      <DrPageHero eyebrow="Services" title="Care for every part of your wellbeing" intro="From clinical psychiatric care to counselling, coaching and mindfulness — each plan is personal, confidential and built around you." image="/images/wellness-1.webp" />
      <section className="py-24">
        <div className="mx-auto max-w-6xl space-y-6 px-6 lg:px-10">
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon as keyof typeof ICONS];
            return (
              <Reveal key={s.slug}>
                <article id={s.slug} className="scroll-mt-32 grid gap-8 rounded-[28px] border border-dr-line bg-white p-8 md:grid-cols-[auto_1fr_1fr] md:p-10">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-dr-mint text-dr-teal"><Icon className="h-6 w-6" /></span>
                  <div>
                    <p className="font-display text-xl italic text-dr-gold">0{i + 1}</p>
                    <h2 className="mt-1 text-2xl font-semibold text-dr-ink md:text-3xl">{s.title}</h2>
                    <p className="mt-4 leading-relaxed text-dr-ink/75">{s.short}</p>
                  </div>
                  <div className="flex flex-col justify-between gap-6">
                    <ul className="space-y-3">
                      {s.points.map((p) => <li key={p} className="flex gap-3 text-dr-ink/85"><Check className="mt-1 h-4 w-4 shrink-0 text-dr-teal" />{p}</li>)}
                    </ul>
                    <Link href={`${DOCTOR_BASE}/contact#book`} className="dr-btn-outline self-start"><CalendarCheck className="h-4 w-4" /> Book this service</Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
          <Reveal>
            <div id="all-services" className="scroll-mt-32 rounded-[28px] bg-dr-ink p-8 text-white md:p-12">
              <h2 className="font-display text-3xl font-medium md:text-5xl">Complete list of services</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
                {ALL_SERVICES.map((x) => <li key={x} className="flex gap-3 text-white/85"><Check className="mt-1 h-4 w-4 shrink-0 text-dr-gold" />{x}</li>)}
              </ul>
              <h3 className="mt-12 text-sm font-semibold uppercase tracking-[0.18em] text-dr-gold">Conditions treated</h3>
              <p className="mt-4 leading-relaxed text-white/80">{CONDITIONS.join(" · ")}</p>
            </div>
          </Reveal>
          <p className="pt-4 text-sm text-dr-ink/60">Outcomes differ from person to person. Your plan is agreed together after your first consultation.</p>
        </div>
      </section>
      <DrCta />
    </>
  );
}
