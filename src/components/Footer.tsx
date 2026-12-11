import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight, Facebook } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { BrandLogo } from "./BrandLogo";
import { BackToTop } from "./BackToTop";
import { WhatsAppLogo } from "./WhatsAppWidget";

const GROUP_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/about#leadership" },
  { label: "Global Presence", href: "/global-presence" },
];

const QUICK_LINKS = [
  { label: "Our Companies", href: "/businesses" },
  { label: "Book a Session", href: "/businesses/future-mind-life-centre/contact" },
  { label: "Plan a Trip", href: "/businesses/travel-lanka-tours/contact" },
  { label: "Course Inquiries", href: "/businesses/charleston-british-campus/contact" },
  { label: "Contact Us", href: "/contact" },
];

function Col({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[11px] font-bold uppercase tracking-[0.26em] text-gold">{title}</h3>
      <span className="bg-shine mt-3 block h-[2px] w-8" />
      <div className="mt-6">{children}</div>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const socials = BUSINESS_DIVISIONS.filter((b) => b.facebookUrl);

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="bg-shine absolute inset-x-0 top-0 h-[2px]" />

      {/* Company logos strip */}
      <div className="border-b border-white/10">
        <div className="container-x py-10">
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.3em] text-white/50">The C.NET Group of Companies</p>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BUSINESS_DIVISIONS.map((b) => (
              <Link
                key={b.slug}
                href={getBusinessHref(b)}
                aria-label={b.name}
                className="group flex h-20 items-center justify-center rounded-2xl bg-white px-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-18px_rgba(247,147,30,0.6)] sm:h-24"
              >
                <span className="relative block h-full w-full">
                  <Image src={b.brandLogo} alt={b.name} fill sizes="(min-width:640px) 22vw, 45vw" className="object-contain py-2 transition-transform duration-300 group-hover:scale-105" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Main columns */}
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <BrandLogo variant="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
            {COMPANY.brandMessage} A diversified international group in education, wellness, travel, engineering and
            construction.
          </p>
          <div className="mt-6 space-y-3 text-sm text-white/75">
            {COMPANY.offices.map((o) => (
              <p key={o} className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {o}
              </p>
            ))}
            <a href={COMPANY.phones[0].href} className="flex items-center gap-3 hover:text-gold">
              <Phone className="h-4 w-4 shrink-0 text-gold" /> {COMPANY.phones[0].display}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-3 break-all hover:text-gold">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {COMPANY.email}
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <Col title="The Group">
            <ul className="space-y-3 text-sm text-white/70">
              {GROUP_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-gold">{l.label}</Link>
                </li>
              ))}
            </ul>
          </Col>
        </div>

        <div className="order-last col-span-2 lg:order-none lg:col-span-3">
          <Col title="Our Companies">
            <ul className="space-y-3 text-sm text-white/70">
              {BUSINESS_DIVISIONS.map((b) => (
                <li key={b.slug}>
                  <Link href={getBusinessHref(b)} className="group inline-flex items-center gap-1.5 hover:text-gold">
                    {b.name}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </Col>
        </div>

        <div className="lg:col-span-3">
          <Col title="Quick Links">
            <ul className="space-y-3 text-sm text-white/70">
              {QUICK_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-gold">{l.label}</Link>
                </li>
              ))}
            </ul>
          </Col>
        </div>
      </div>

      {/* Connect band */}
      <div className="border-y border-white/10 bg-white/[0.03]">
        <div className="container-x flex flex-col items-start justify-between gap-6 py-8 md:flex-row md:items-center">
          <div>
            <p className="font-heading text-2xl font-medium sm:text-3xl">Let&apos;s build a better tomorrow, together.</p>
            <p className="mt-1 text-sm text-white/55">Speak to our team about any of our companies.</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={buildWhatsAppUrl("Hello C.NET Holdings, I would like to make an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#25D366] px-6 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:-translate-y-0.5"
            >
              <WhatsAppLogo className="h-5 w-5" /> WhatsApp Us
            </a>
            <Link href="/contact" className="cta-primary !min-h-[48px]">
              Contact Us <ArrowUpRight className="h-4 w-4" />
            </Link>
            {socials.map((b) => (
              <a
                key={b.slug}
                href={b.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${b.name} on Facebook`}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-gold hover:text-gold"
              >
                <Facebook className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="container-x flex flex-col gap-4 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {COMPANY.legalName} All rights reserved.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
          <Link href="/terms-and-conditions" className="hover:text-gold">Terms &amp; Conditions</Link>
          <a href={COMPANY.developerCredit.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
            {COMPANY.developerCredit.label}
          </a>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
