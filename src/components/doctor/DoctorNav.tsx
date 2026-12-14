"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X, CalendarCheck } from "lucide-react";
import { DOCTOR, DOCTOR_BASE } from "@/config/doctor";

export function DoctorNav() {
  const pathname = usePathname() ?? "";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === DOCTOR_BASE ? pathname === href : pathname.startsWith(href));

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* utility bar */}
      <div className={`hidden bg-dr-ink text-[12px] text-white/80 transition-all duration-500 md:block ${scrolled ? "h-0 overflow-hidden opacity-0" : "h-9 opacity-100"}`}>
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 lg:px-10">
          <span>Online consultations worldwide · In person in Colombo, Sri Lanka</span>
          <span className="flex items-center gap-5">
            <a href={DOCTOR.phone.href} className="hover:text-white">{DOCTOR.phone.display}</a>
            <a href={`mailto:${DOCTOR.email}`} className="hover:text-white">{DOCTOR.email}</a>
          </span>
        </div>
      </div>

      <div className={`border-b transition-all duration-500 ${scrolled ? "border-dr-line bg-white/95 shadow-[0_8px_30px_-18px_rgba(14,59,67,0.35)] backdrop-blur-md" : "border-transparent bg-dr-ivory/80 backdrop-blur-sm"}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-3.5 lg:px-10">
          <Link href={DOCTOR_BASE} className="flex items-center gap-3" aria-label={`${DOCTOR.name} – home`}>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-dr-teal text-white">
              <span className="font-display text-lg font-semibold italic">Dr</span>
            </span>
            <span className="leading-tight">
              <span className="brand-name block text-base text-dr-ink sm:text-[1.15rem]">{DOCTOR.name}</span>
              <span className="hidden text-[11px] font-medium uppercase tracking-[0.16em] text-dr-teal sm:block">{DOCTOR.title}</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {DOCTOR.nav.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={isActive(l.href) ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-[14px] font-medium transition-colors ${isActive(l.href) ? "bg-dr-mint text-dr-ink" : "text-dr-ink/75 hover:bg-dr-mint/60 hover:text-dr-ink"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a href={DOCTOR.phone.href} className="flex items-center gap-2 text-[14px] font-semibold text-dr-ink">
              <Phone className="h-4 w-4 text-dr-teal" /> Call
            </a>
            <Link href={`${DOCTOR_BASE}/contact#book`} className="dr-btn">
              <CalendarCheck className="h-4 w-4" /> Book appointment
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-dr-line bg-white text-dr-ink lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="border-b border-dr-line bg-white px-6 pb-6 pt-2 shadow-xl lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile navigation">
              {DOCTOR.nav.map((l) => (
                <Link key={l.href} href={l.href} className={`border-b border-dr-line py-4 text-lg ${isActive(l.href) ? "font-semibold text-dr-teal" : "text-dr-ink"}`}>
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <a href={DOCTOR.phone.href} className="dr-btn-outline justify-center"><Phone className="h-4 w-4" /> Call</a>
              <Link href={`${DOCTOR_BASE}/contact#book`} className="dr-btn justify-center">Book</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
