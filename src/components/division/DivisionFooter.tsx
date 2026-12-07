import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail, Phone, MapPin, Facebook } from "lucide-react";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref, getDivisionContact, type BusinessDivision } from "@/config/businesses";
import { DIVISION_CONTENT } from "@/config/divisionContent";
import { Reveal, SplitText } from "../motion";

export function DivisionFooter({ d }: { d: BusinessDivision }) {
  const c = DIVISION_CONTENT[d.slug];
  const base = d.internalPath;
  const others = BUSINESS_DIVISIONS.filter((b) => b.slug !== d.slug);
  const ct = getDivisionContact(d);
  return (
    <footer className="relative overflow-hidden text-white" style={{ backgroundColor: d.accentHex }}>
      <div className="orb pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full opacity-30" style={{ backgroundColor: d.highlightHex }} />
      <div className="container-x relative flex flex-col justify-between gap-10 border-b border-white/15 py-20 lg:flex-row lg:items-end">
        <SplitText as="h2" text={c.ctaTitle} className="font-heading font-medium leading-[1] max-w-3xl text-5xl sm:text-6xl lg:text-7xl" />
        <Reveal delay={0.3}>
          <Link
            href={`${base}/contact`}
            className="inline-flex min-h-[52px] cursor-pointer items-center gap-3 px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5"
            style={{ backgroundColor: d.highlightHex, color: d.onHighlightHex }}
          >
            {c.ctaLabel} <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>

      <div className="container-x relative grid grid-cols-1 gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="block w-56 overflow-hidden rounded-2xl bg-white p-2">
            <Image src={d.brandLogo} alt={`${d.name} logo`} width={448} height={299} className="h-auto w-full" />
          </span>
          <p className="mt-5 font-heading text-2xl">{d.name}</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/65">{d.shortDescription}</p>
          <p className="mt-4 text-xs text-white/50">A division of {COMPANY.legalName}</p>
        </div>
        <div className="lg:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: d.highlightHex }}>Explore</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {[
              ["Home", base],
              ["About", `${base}/about`],
              ["Services", `${base}/services`],
              ["Gallery", `${base}/gallery`],
              ["Contact", `${base}/contact`],
            ].map(([l, h]) => (
              <li key={h}><Link href={h} className="hover:text-white">{l}</Link></li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: d.highlightHex }}>C.NET Group</h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            <li><Link href="/" className="hover:text-white">C.NET Holdings</Link></li>
            {others.map((o) => (
              <li key={o.slug}><Link href={getBusinessHref(o)} className="hover:text-white">{o.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 text-sm text-white/70 lg:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: d.highlightHex }}>Contact</h3>
          <a href={`mailto:${ct.email}`} className="flex items-start gap-3 break-all hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0" /> {ct.email}</a>
          <a href={ct.phones[0].href} className="flex items-center gap-3 hover:text-white"><Phone className="h-4 w-4 shrink-0" /> {ct.phones[0].display}</a>
          {ct.facebookUrl && (
            <a href={ct.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-white"><Facebook className="h-4 w-4 shrink-0" /> Facebook</a>
          )}
          <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> {COMPANY.offices[0]}</p>
        </div>
      </div>
      <div className="container-x relative flex flex-col gap-2 border-t border-white/15 py-6 text-xs text-white/50 md:flex-row md:justify-between">
        <p>© {new Date().getFullYear()} {d.name} · {COMPANY.legalName}</p>
        <a href={COMPANY.developerCredit.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{COMPANY.developerCredit.label}</a>
      </div>
      <div className="relative overflow-hidden border-t border-white/10" aria-hidden>
        <p className="container-x select-none whitespace-nowrap py-5 text-center font-heading text-[9vw] font-semibold leading-none tracking-[-0.02em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.12)]">
          {c.shortName.toUpperCase()}
        </p>
      </div>
    </footer>
  );
}
