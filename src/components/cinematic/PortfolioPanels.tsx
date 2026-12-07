"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { LoopVideo } from "../LoopVideo";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Expanding cinematic panels (desktop) / stacked cards (mobile) for the four portfolio companies. */
export function PortfolioPanels() {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Desktop accordion */}
      <div className="hidden h-[78vh] min-h-[560px] gap-2 lg:flex">
        {BUSINESS_DIVISIONS.map((b, i) => {
          const open = i === active;
          return (
            <motion.div
              key={b.slug}
              layout
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative cursor-pointer overflow-hidden bg-ink text-white"
              animate={{ flexGrow: open ? 5 : 1 }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ flexBasis: 0 }}
            >
              <Image src={b.coverImage} alt={b.coverAlt} fill sizes="60vw" className="object-cover transition-transform duration-[1.6s] group-hover:scale-105" />
              {b.coverVideo && open && <LoopVideo id={b.coverVideo} />}
              <div className={`absolute inset-0 transition-colors duration-700 ${open ? "bg-gradient-to-t from-ink via-ink/70 to-ink/10" : "bg-ink/70"}`} />
              <div className="absolute inset-x-0 top-0 h-[3px]" style={{ background: open ? "var(--bo-grad)" : "transparent", backgroundSize: "250% 100%", animation: "bo-flow 6s linear infinite" }} />

              {/* collapsed label */}
              <div className={`absolute inset-0 flex flex-col items-center justify-between py-8 transition-opacity duration-500 ${open ? "opacity-0" : "opacity-100"}`}>
                <span className="font-heading text-2xl text-champagne">{b.number}</span>
                <span className="max-h-[60%] overflow-hidden text-[10px] font-semibold uppercase tracking-[0.22em] text-white/80" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>
                  {b.name}
                </span>
                <span className="relative h-10 w-10 overflow-hidden rounded-full bg-white p-1">
                  <Image src={b.logoPath} alt="" fill sizes="40px" className="object-contain p-1" />
                </span>
              </div>

              {/* expanded content */}
              <AnimatePresence>
                {open && (
                  <motion.div
                    className="absolute inset-x-0 bottom-0 p-10 xl:p-12"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0, transition: { delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
                    exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="relative h-14 w-14 overflow-hidden rounded-xl bg-white">
                        <Image src={b.logoPath} alt={`${b.name} logo`} fill sizes="56px" className="object-contain p-1" />
                      </span>
                      <span className="label-idx text-champagne">
                        {b.number} — {b.industry}
                      </span>
                    </div>
                    <h3 className="mt-6 max-w-2xl font-heading text-5xl font-medium leading-none xl:text-6xl">{b.name}</h3>
                    <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75">{b.shortDescription}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {b.services.slice(0, 4).map((s) => (
                        <span key={s} className="border border-white/15 px-3 py-1.5 text-[11px] text-white/75">{s}</span>
                      ))}
                    </div>
                    <Link href={getBusinessHref(b)} className="cta-primary mt-8">
                      Explore Website <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Mobile / tablet stack */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
        {BUSINESS_DIVISIONS.map((b) => (
          <Link key={b.slug} href={getBusinessHref(b)} className="group relative block aspect-[4/5] overflow-hidden bg-ink text-white">
            <Image src={b.coverImage} alt={b.coverAlt} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
            {b.coverVideo && <LoopVideo id={b.coverVideo} />}
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="bg-shine absolute inset-x-0 top-0 h-[3px]" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <div className="flex items-center gap-3">
                <span className="relative h-11 w-11 overflow-hidden rounded-lg bg-white">
                  <Image src={b.logoPath} alt="" fill sizes="44px" className="object-contain p-1" />
                </span>
                <span className="label-idx text-champagne">{b.number}</span>
              </div>
              <h3 className="mt-4 font-heading text-4xl leading-none">{b.name}</h3>
              <p className="mt-3 line-clamp-3 text-sm text-white/70">{b.shortDescription}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-champagne">
                Explore <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
