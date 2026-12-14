import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/config/company";
import { DOCTOR, DOCTOR_BASE, SERVICES } from "@/config/doctor";

export function DoctorFooter() {
  return (
    <footer className="bg-dr-ink text-white/75">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="brand-name text-2xl text-white">{DOCTOR.name}</p>
            <p className="mt-2 text-sm text-dr-gold">{DOCTOR.title}</p>
            <p className="mt-5 text-sm leading-relaxed">{DOCTOR.tagline}</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Pages</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {DOCTOR.nav.map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Services</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {SERVICES.map((s) => (
                <li key={s.slug}><Link href={`${DOCTOR_BASE}/services#${s.slug}`} className="hover:text-white">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">Contact</h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-dr-gold" /><a href={DOCTOR.phone.href} className="hover:text-white">{DOCTOR.phone.display}</a></li>
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-dr-gold" /><a href={`mailto:${DOCTOR.email}`} className="break-all hover:text-white">{DOCTOR.email}</a></li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-dr-gold" />{DOCTOR.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm leading-relaxed">
          <strong className="text-white">Not an emergency service.</strong> If you or someone else is in immediate danger, call{" "}
          <a href="tel:1990" className="font-semibold text-white underline">1990</a> or go to the nearest hospital. Sri Lanka National Mental Health Helpline:{" "}
          <a href="tel:1926" className="font-semibold text-white underline">1926</a>.
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {DOCTOR.name} · Part of <Link href="/" className="brand-name text-white/70 hover:text-white">{COMPANY.shortName}</Link></p>
          <a href={COMPANY.developerCredit.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{COMPANY.developerCredit.label}</a>
        </div>
      </div>
    </footer>
  );
}
