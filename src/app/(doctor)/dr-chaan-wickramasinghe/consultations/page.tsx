import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, Check, Video } from "lucide-react";
import { DOCTOR, DOCTOR_BASE, STEPS } from "@/config/doctor";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { DrCta, DrEyebrow, DrFaq, DrPageHero } from "@/components/doctor/ui";

export const metadata: Metadata = {
  title: { absolute: "Consultations | Online & In-Person – Dr. Chaan Wickramasinghe" },
  description: "Book an online video consultation from anywhere in the world or an in-person session in Colombo with Dr. Chaan Wickramasinghe. Sinhala and English.",
  alternates: { canonical: `${DOCTOR_BASE}/consultations` },
};

const MODES = [
  { icon: Video, title: "Online video consultation", text: "Secure video sessions from home, wherever you live.", points: ["UK, Canada, Australia, Middle East & Sri Lanka", "Flexible across time zones", "Sinhala or English", "A quiet, private space is all you need"] },
  { icon: Building2, title: "In person in Colombo", text: "A calm, private consultation room in Colombo 7.", points: ["Face-to-face assessment", "Individual, couple and family sessions", "Comfortable, discreet setting", "Appointments confirmed in advance"] },
];
const EXPECT = ["A relaxed conversation about what brings you here", "Questions about your health, sleep, work and relationships", "Time for your own questions — nothing is rushed", "A clear, agreed plan for next steps"];

export default function DrConsultations() {
  return (
    <>
      <DrPageHero eyebrow="Consultations" title="Support that fits your life" intro="Choose a secure online session from anywhere in the world, or meet in person in Colombo." image="/images/wellness-3.webp" />

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-2 lg:px-10">
          {MODES.map((m) => (
            <Reveal key={m.title} className="rounded-[28px] border border-dr-line bg-white p-9">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-dr-teal text-white"><m.icon className="h-6 w-6" /></span>
              <h2 className="mt-6 text-2xl font-semibold text-dr-ink">{m.title}</h2>
              <p className="mt-3 text-dr-ink/70">{m.text}</p>
              <ul className="mt-6 space-y-3">
                {m.points.map((p) => <li key={p} className="flex gap-3 text-dr-ink/85"><Check className="mt-1 h-4 w-4 shrink-0 text-dr-teal" />{p}</li>)}
              </ul>
              <Link href={`${DOCTOR_BASE}/contact#book`} className="dr-btn mt-8">Request this session</Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-dr-mint/60 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <DrEyebrow>Step by step</DrEyebrow>
          <Stagger className="mt-10 grid gap-6 md:grid-cols-4">
            {STEPS.map((s, i) => (
              <StaggerItem key={s.title} className="rounded-3xl bg-white p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-dr-teal text-sm font-semibold text-white">{i + 1}</span>
                <h3 className="mt-5 text-lg font-semibold text-dr-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-dr-ink/70">{s.text}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <DrEyebrow>Your first session</DrEyebrow>
            <h2 className="mt-5 font-display text-4xl font-medium text-dr-ink md:text-5xl">What to expect</h2>
            <ul className="mt-8 space-y-4 text-lg text-dr-ink/80">
              {EXPECT.map((e) => <li key={e} className="flex gap-3"><Check className="mt-1.5 h-5 w-5 shrink-0 text-dr-teal" />{e}</li>)}
            </ul>
            <p className="mt-8 rounded-2xl bg-white p-5 text-dr-ink/75">Bring a short list of your concerns, any current medicines and previous reports if you have them. Questions before booking? Call <a href={DOCTOR.phone.href} className="font-semibold text-dr-teal">{DOCTOR.phone.display}</a>.</p>
          </div>
          <Reveal className="relative aspect-[5/4] overflow-hidden rounded-[32px]">
            <Image src="/images/wellness-2.webp" alt="Calm, private consultation space" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="pb-8">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="mb-8 font-display text-4xl font-medium text-dr-ink">Frequently asked questions</h2>
          <DrFaq />
        </div>
      </section>

      <DrCta />
    </>
  );
}
