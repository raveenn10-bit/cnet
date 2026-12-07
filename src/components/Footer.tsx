import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { BrandLogo } from "./BrandLogo";
import { MAIN_NAV } from "@/config/nav";
import { Reveal, SplitText } from "./motion";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="bg-shine absolute inset-x-0 top-0 h-[2px]" />
      <div className="orb pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-azure/25" />
      <div className="orb pointer-events-none absolute -right-20 bottom-20 h-80 w-80 rounded-full bg-champagne/15" />

      <div className="container-x relative border-b border-white/10 py-20">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <SplitText
            as="h2"
            text="Let's build a better tomorrow, together."
            className="max-w-3xl font-heading text-5xl font-medium leading-[1] sm:text-6xl lg:text-7xl"
          />
          <Reveal delay={0.3}>
            <Link href="/contact" className="cta-primary">
              Start a Conversation <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </div>

      <div className="container-x relative grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <BrandLogo variant="light" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
            {COMPANY.brandMessage} A diversified international group connecting education, wellness,
            travel, engineering and construction.
          </p>
          <p className="mt-4 font-heading text-xl italic text-gold">{COMPANY.subTagline}</p>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Group</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {MAIN_NAV.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Businesses</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {BUSINESS_DIVISIONS.map((b) => (
              <li key={b.slug}>
                <Link href={getBusinessHref(b)} className="group inline-flex items-center gap-1.5 hover:text-gold">
                  {b.name}
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-4 text-sm text-white/70 lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Contact</h3>
          <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-3 break-all hover:text-gold">
            <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {COMPANY.email}
          </a>
          {COMPANY.phones.slice(0, 2).map((p) => (
            <a key={p.href} href={p.href} className="flex items-center gap-3 hover:text-gold">
              <Phone className="h-4 w-4 shrink-0 text-gold" /> {p.display}
            </a>
          ))}
          {COMPANY.offices.map((o) => (
            <p key={o} className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" /> {o}
            </p>
          ))}
        </div>
      </div>

      <div className="container-x relative flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
        <p>
          © {year} {COMPANY.legalName} All rights reserved.
        </p>
        <div className="flex flex-wrap gap-5">
          <Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link>
          <Link href="/terms-and-conditions" className="hover:text-gold">Terms</Link>
          <a href={COMPANY.developerCredit.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold">
            {COMPANY.developerCredit.label}
          </a>
        </div>
      </div>
      <div className="relative overflow-hidden border-t border-white/5" aria-hidden>
        <p className="container-x select-none whitespace-nowrap py-6 text-center font-heading text-[15vw] font-semibold leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.08)] lg:text-[11.5vw]">
          C.NET HOLDINGS
        </p>
      </div>
    </footer>
  );
}
