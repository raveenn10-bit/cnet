"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Menu, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

export function DivisionNav({
  base,
  name,
  logo,
  logoBg,
  accent,
  accent2,
  onAccent2,
  ctaLabel,
}: {
  base: string;
  name: string;
  logo: string;
  logoBg: string;
  accent: string;
  accent2: string;
  onAccent2: string;
  ctaLabel: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Home", href: base },
    { label: "About", href: `${base}/about` },
    { label: "Services", href: `${base}/services` },
    { label: "Gallery", href: `${base}/gallery` },
    { label: "Contact", href: `${base}/contact` },
  ];

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 400 && y > last + 4);
      if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      >
        <div
          className="mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500 sm:px-5"
          style={{
            backgroundColor: scrolled ? `${accent}CC` : "transparent",
            borderColor: scrolled ? "rgba(255,255,255,0.12)" : "transparent",
            backdropFilter: scrolled ? "blur(18px) saturate(140%)" : undefined,
            WebkitBackdropFilter: scrolled ? "blur(18px) saturate(140%)" : undefined,
          }}
        >
          <Link href={base} className="flex cursor-pointer items-center gap-3 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl p-1 shadow-md" style={{ backgroundColor: logoBg }}>
              <Image src={logo} alt={`${name} logo`} width={36} height={36} className="h-full w-full object-contain" priority />
            </span>
            <span className="max-w-[9rem] font-heading text-lg font-semibold leading-tight sm:max-w-none">{name}</span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={`${name} navigation`}>
            {links.map((l) => {
              const active = l.href === base ? pathname === base : pathname.startsWith(l.href);
              return (
                <Link key={l.href} href={l.href} className="relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-medium text-white/85 hover:text-white">
                  {active && (
                    <motion.span layoutId="div-pill" className="absolute inset-0 rounded-full bg-white/15 ring-1 ring-white/20" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{l.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/25 px-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/85 transition-colors hover:bg-white/10 md:inline-flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> C.NET Group
            </Link>
            <Link
              href={`${base}/contact`}
              className="hidden min-h-[40px] cursor-pointer items-center rounded-full px-5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-transform hover:-translate-y-0.5 sm:inline-flex"
              style={{ backgroundColor: accent2, color: onAccent2 }}
            >
              {ctaLabel}
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto px-6 pb-10 pt-28 text-white lg:hidden"
            style={{ backgroundColor: accent }}
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            {links.map((l, i) => (
              <motion.div key={l.href} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: EASE }}>
                <Link href={l.href} className="flex items-baseline justify-between border-b border-white/15 py-4 font-heading text-4xl">
                  {l.label}
                  <span className="font-sans text-xs text-white/40">0{i + 1}</span>
                </Link>
              </motion.div>
            ))}
            <Link href="/" className="mt-10 inline-flex items-center gap-2 text-sm text-white/70">
              <ArrowLeft className="h-4 w-4" /> Back to C.NET Holdings
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
