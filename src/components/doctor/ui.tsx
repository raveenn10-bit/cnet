import Image from "next/image";
import Link from "next/link";
import { CalendarCheck, MessageCircle } from "lucide-react";
import { DOCTOR_BASE, FAQS, waLink } from "@/config/doctor";
import { FadeIn, Reveal } from "@/components/motion";

export function DrEyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] ${light ? "text-dr-gold" : "text-dr-teal"}`}>
      <span className={`h-px w-8 ${light ? "bg-dr-gold" : "bg-dr-teal"}`} /> {children}
    </p>
  );
}

export function DrPageHero({ eyebrow, title, intro, image }: { eyebrow: string; title: React.ReactNode; intro: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-dr-ink pb-20 pt-40 text-white md:pb-28 md:pt-48">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-dr-ink via-dr-ink/90 to-dr-ink/40" />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <FadeIn><DrEyebrow light>{eyebrow}</DrEyebrow></FadeIn>
        <FadeIn delay={0.1}><h1 className="mt-6 max-w-3xl font-display text-5xl font-medium leading-[1.02] md:text-7xl">{title}</h1></FadeIn>
        <FadeIn delay={0.2}><p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/80">{intro}</p></FadeIn>
      </div>
    </section>
  );
}

export function DrCta({ title = "Take the first step towards feeling better.", text = "Book a confidential consultation online or in person in Colombo." }: { title?: string; text?: string }) {
  return (
    <section className="px-6 py-20 lg:px-10">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[28px] bg-dr-teal px-8 py-12 text-white md:flex-row md:items-center md:px-14">
        <div>
          <h2 className="font-display text-3xl font-medium md:text-5xl">{title}</h2>
          <p className="mt-3 max-w-xl text-white/80">{text}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href={`${DOCTOR_BASE}/contact#book`} className="dr-btn-light"><CalendarCheck className="h-4 w-4" /> Book appointment</Link>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="dr-btn-ghost"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
        </div>
      </Reveal>
    </section>
  );
}

export function DrFaq({ items = FAQS }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-dr-line rounded-3xl border border-dr-line bg-white">
      {items.map((f) => (
        <details key={f.q} className="group px-6 py-5 md:px-8">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium text-dr-ink">
            {f.q}
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-dr-mint text-dr-teal transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="mt-3 max-w-3xl leading-relaxed text-dr-ink/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
