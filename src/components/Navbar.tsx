"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { COMPANY } from "@/config/company";
import { BrandLogo } from "./BrandLogo";
import { MAIN_NAV } from "@/config/nav";


const EASE = [0.22, 1, 0.36, 1] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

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

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`flex items-center justify-between px-5 py-3.5 transition-all duration-500 sm:px-8 lg:px-12 ${
            scrolled || pathname.startsWith("/privacy") || pathname.startsWith("/terms") ? "border-b border-white/10 bg-ink/85 backdrop-blur-xl" : "border-b border-transparent"
          }`}
        >
          <Link href="/" aria-label="C.NET Holdings Home" className="cursor-pointer">
            <BrandLogo variant="light" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {MAIN_NAV.map((l) => (
              <div key={l.href} className="group/dd relative">
              <Link
                href={l.href}
                className="group relative flex cursor-pointer items-center gap-1 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors hover:text-white"
              >
                <span className="relative">{l.label}</span>
                {isActive(l.href) ? (
                  <motion.span layoutId="nav-line" className="bg-shine absolute inset-x-4 -bottom-0.5 h-[2px]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                ) : (
                  <span className="absolute inset-x-4 -bottom-0.5 h-px origin-left scale-x-0 bg-white/60 transition-transform duration-500 group-hover:scale-x-100" />
                )}
                {l.href === "/businesses" && <ChevronDown className="relative h-3 w-3 transition-transform group-hover/dd:rotate-180" />}
              </Link>
              {l.href === "/businesses" && (
                <div className="invisible absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-4 opacity-0 transition-all duration-300 group-hover/dd:visible group-hover/dd:opacity-100">
                  <div className="grid grid-cols-2 gap-2 rounded-3xl border border-white/10 bg-ink/95 p-3 shadow-2xl backdrop-blur-xl">
                    {BUSINESS_DIVISIONS.map((b) => (
                      <Link key={b.slug} href={getBusinessHref(b)} className="group/item flex items-center gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.07]">
                        <span className="relative h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-white p-1">
                          <Image src={b.brandLogo} alt="" fill sizes="64px" className="object-contain p-1" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-white">{b.name}</span>
                          <span className="block truncate text-[11px] text-white/50">{b.industry}</span>
                        </span>
                        <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-white/40 transition group-hover/item:text-white" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/contact" className="cta-primary hidden !min-h-[44px] !px-5 sm:inline-flex">
              Enquire <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 overflow-y-auto bg-ink px-6 pb-10 pt-28 text-white lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {MAIN_NAV.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: EASE }}
                >
                  <Link
                    href={l.href}
                    className={`flex items-baseline justify-between border-b border-white/10 py-4 font-heading text-4xl ${
                      isActive(l.href) ? "text-gold" : "text-white"
                    }`}
                  >
                    {l.label}
                    <span className="font-sans text-xs text-white/40">0{i + 1}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="mt-10 grid grid-cols-2 gap-3"
            >
              {BUSINESS_DIVISIONS.map((b) => (
                <Link
                  key={b.slug}
                  href={getBusinessHref(b)}
                  className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-3 text-xs"
                >
                  <Image
                    src={b.logoPath}
                    alt=""
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-md object-contain p-0.5"
                    style={{ backgroundColor: b.logoBg }}
                  />
                  {b.name}
                </Link>
              ))}
            </motion.div>
            <p className="mt-10 text-xs text-white/50">{COMPANY.tagline}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
