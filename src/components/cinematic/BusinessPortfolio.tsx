"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";

const SOFT = [0.22, 1, 0.36, 1] as const;

/** One interactive portfolio: logo selector + feature panel (replaces the repeated company cards / panels). */
export function BusinessPortfolio() {
  const [i, setI] = useState(0);
  const b = BUSINESS_DIVISIONS[i];

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
      {/* selector */}
      <div role="tablist" aria-label="C.NET companies" className="grid grid-cols-2 gap-3 lg:col-span-4 lg:grid-cols-1">
        {BUSINESS_DIVISIONS.map((d, n) => {
          const on = n === i;
          return (
            <button
              key={d.slug}
              type="button"
              role="tab"
              aria-selected={on}
              aria-controls="portfolio-panel"
              onClick={() => setI(n)}
              onMouseEnter={() => setI(n)}
              className={`group relative flex flex-col items-start gap-3 rounded-2xl border p-3 text-left transition-all duration-300 sm:flex-row sm:items-center sm:gap-4 lg:p-4 ${
                on ? "border-champagne bg-white/[0.07]" : "border-white/10 hover:border-white/25 hover:bg-white/[0.04]"
              }`}
            >
              <span className="relative h-12 w-20 shrink-0 overflow-hidden rounded-xl bg-white lg:h-14">
                <Image src={d.brandLogo} alt="" fill sizes="80px" className="object-contain p-1" />
              </span>
              <span className="hidden min-w-0 sm:block">
                <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne">{d.number}</span>
                <span className="brand-name mt-0.5 block font-heading text-sm font-semibold leading-snug text-white lg:text-base">{d.name}</span>
              </span>
              <span className="text-[11px] font-semibold leading-snug text-white sm:hidden">{d.name.replace("C.NET ", "")}</span>
              {on && <motion.span layoutId="pf-bar" className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-champagne" />}
            </button>
          );
        })}
      </div>

      {/* panel */}
      <div id="portfolio-panel" role="tabpanel" className="relative overflow-hidden rounded-[28px] bg-ink lg:col-span-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={b.slug}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: SOFT }}
            className="grid grid-cols-1 md:grid-cols-2"
          >
            <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[520px]">
              <Image src={b.coverImage} alt={b.coverAlt} fill sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-ink/30" />
              <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne backdrop-blur">
                {b.industry}
              </span>
            </div>
            <div className="flex flex-col p-7 sm:p-9">
              <h3 className="brand-name font-heading text-2xl font-semibold leading-tight text-white sm:text-3xl">{b.name}</h3>
              <p className="mt-4 text-sm leading-relaxed text-white/70">{b.overview}</p>
              <ul className="mt-6 space-y-2.5">
                {b.services.slice(0, 4).map((s) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-white/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-champagne" /> {s}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-white/45">+ {Math.max(b.services.length - 4, 0)} more services</p>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Link href={getBusinessHref(b)} className="cta-primary !min-h-[48px]">
                  Visit Website <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href={`${b.internalPath}/contact`} className="cta-outline !min-h-[48px]">
                  Enquire
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
