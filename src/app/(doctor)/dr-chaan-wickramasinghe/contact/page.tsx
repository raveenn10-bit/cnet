import type { Metadata } from "next";
import { AlertTriangle, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { DOCTOR, DOCTOR_BASE, waLink } from "@/config/doctor";
import { Reveal } from "@/components/motion";
import { BookingRequest } from "@/components/doctor/BookingRequest";
import { DrEyebrow, DrPageHero } from "@/components/doctor/ui";

export const metadata: Metadata = {
  title: { absolute: "Contact & Book | Dr. Chaan Wickramasinghe" },
  description: "Book a consultation with Dr. Chaan Wickramasinghe. Call or WhatsApp +94 71 266 9669 or email chaanwickramasinghe@gmail.com. Colombo 7, Sri Lanka and online worldwide.",
  alternates: { canonical: `${DOCTOR_BASE}/contact` },
};

export default function DrContact() {
  const cards = [
    { icon: Phone, label: "Call", value: DOCTOR.phone.display, href: DOCTOR.phone.href },
    { icon: MessageCircle, label: "WhatsApp", value: DOCTOR.phone.display, href: waLink(), external: true },
    { icon: Mail, label: "Email", value: DOCTOR.email, href: `mailto:${DOCTOR.email}` },
    { icon: MapPin, label: "Location", value: DOCTOR.location },
  ];
  return (
    <>
      <DrPageHero eyebrow="Contact" title="Book your consultation" intro="Reach out by phone, WhatsApp or email — or send a booking request below and you'll be contacted to confirm a time." image="/images/wellness-4.webp" />

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
          {cards.map((c) => {
            const inner = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-dr-mint text-dr-teal"><c.icon className="h-5 w-5" /></span>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-dr-teal">{c.label}</p>
                <p className="mt-1 break-words text-lg font-medium text-dr-ink">{c.value}</p>
              </>
            );
            return c.href ? (
              <a key={c.label} href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="rounded-3xl border border-dr-line bg-white p-7 transition hover:-translate-y-1 hover:border-dr-teal/40">{inner}</a>
            ) : (
              <div key={c.label} className="rounded-3xl border border-dr-line bg-white p-7">{inner}</div>
            );
          })}
        </div>
      </section>

      <section id="book" className="scroll-mt-28 pb-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <div>
            <DrEyebrow>Appointment request</DrEyebrow>
            <h2 className="mt-5 font-display text-4xl font-medium text-dr-ink md:text-5xl">Tell us a little about your visit</h2>
            <p className="mt-5 leading-relaxed text-dr-ink/75">Your request opens in WhatsApp so it reaches the practice directly. Sessions are available online worldwide and in person in Colombo, in Sinhala or English.</p>
            <div className="mt-8 flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-900">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />
              <p><strong>In an emergency</strong>, don&apos;t wait for an appointment. Call <a href="tel:1990" className="font-semibold underline">1990</a> or go to the nearest hospital. Sri Lanka National Mental Health Helpline: <a href="tel:1926" className="font-semibold underline">1926</a>.</p>
            </div>
          </div>
          <Reveal className="rounded-[28px] border border-dr-line bg-white p-7 md:p-10">
            <BookingRequest />
          </Reveal>
        </div>
      </section>
    </>
  );
}
