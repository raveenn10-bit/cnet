import type { Metadata } from "next";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact C.NET HOLDINGS (PVT) LTD. and its four business divisions across Colombo, London, UAE and Toronto.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Enquiries & Partnerships"
        lines={["Let's start", <span key="c" className="italic text-gold-gradient">a conversation.</span>]}
        intro="Reach our corporate office, or connect directly with any of our four business divisions. We respond to every enquiry personally."
        image="/images/corporate-1.webp"
      />

      <section className="relative z-10 -mt-16 pb-28">
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Stagger className="space-y-4 lg:col-span-4">
            <StaggerItem>
              <a href={`mailto:${COMPANY.email}`} className="group flex cursor-pointer items-start gap-4 rounded-2xl bg-navy p-6 text-white shadow-editorial transition-transform hover:-translate-y-1">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gold text-navy"><Mail className="h-5 w-5" /></span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-gold">Email</span>
                  <span className="mt-1 block break-all text-sm">{COMPANY.email}</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-editorial">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-muted">Phone</span>
                <ul className="mt-3 space-y-3 text-sm text-navy">
                  {COMPANY.phones.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} className="flex items-center gap-3 hover:text-gold-muted">
                        <Phone className="h-4 w-4 text-gold-muted" /> {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl border border-navy/10 bg-white p-6 shadow-editorial">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-muted">Offices</span>
                <ul className="mt-3 space-y-3 text-sm text-slate-700">
                  {COMPANY.offices.map((o) => (
                    <li key={o} className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-muted" /> {o}</li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
            <StaggerItem>
              <a
                href={buildWhatsAppUrl("Hello C.NET Holdings, I would like to make an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[56px] cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#1F9D55] px-6 text-sm font-semibold text-white transition-transform hover:-translate-y-1"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </StaggerItem>
          </Stagger>
          <Reveal delay={0.15} className="lg:col-span-8">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
