"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const ITEMS = [
  {
    k: "Long-term stewardship",
    d: "We build and hold businesses for the long run, investing in people, facilities and standards that compound value over time.",
    img: "/images/corporate-1.webp",
  },
  {
    k: "Specialist excellence",
    d: "Each company is led by focused expertise in its field, while sharing the group's governance, brand and resources.",
    img: "/images/journey-learn.webp",
  },
  {
    k: "Cross-border connectivity",
    d: "From Colombo to London, the UAE and Toronto, we connect clients, students, travellers and partners to opportunity.",
    img: "/images/journey-dream.webp",
  },
  {
    k: "Integrity & governance",
    d: "Transparent, ethical and accountable. The standard every C.NET company is measured against.",
    img: "/images/journey-grow.webp",
  },
];

/** Two-tone square mark (blue + orange), as on corporate group sites. */
function Mark() {
  return (
    <span className="relative inline-block h-6 w-6 shrink-0" aria-hidden>
      <span className="absolute left-0 top-0 h-[70%] w-[70%] rounded-[3px] bg-[#C9A961]" />
      <span className="absolute bottom-0 right-0 h-[75%] w-[75%] rounded-[3px] bg-[#1565C0] mix-blend-multiply" />
    </span>
  );
}

/** LOLC-style glass panels over a full-bleed image that follows the active panel. */
export function Principles() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative overflow-hidden bg-ink">
      {/* background follows active panel */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false}>
          <motion.div
            key={active}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image src={ITEMS[active].img} alt="" fill sizes="100vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/50" />
      </div>

      <div className="container-x relative py-20 sm:py-28">
        <div className="max-w-2xl text-white">
          <p className="label-idx flex items-center gap-4 text-champagne">
            <span>(03)</span>
            <span className="bg-shine h-px w-10" />
            <span className="text-white/80">Our Philosophy</span>
          </p>
          <h2 className="mt-6 font-heading text-4xl font-medium leading-[1.02] sm:text-6xl">Principles that guide every company.</h2>
        </div>

        <div className="mt-14 grid grid-cols-1 overflow-hidden rounded-[24px] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] md:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => {
            const on = i === active;
            return (
              <button
                key={it.k}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={on}
                className={`group relative flex min-h-[260px] flex-col border-white/30 p-8 text-left transition-colors duration-500 sm:p-10 lg:min-h-[420px] ${
                  i > 0 ? "border-t md:border-t-0 md:[&:nth-child(even)]:border-l lg:border-l" : ""
                } ${i > 1 ? "md:border-t lg:border-t-0" : ""} ${
                  on ? "bg-white text-ink" : "bg-white/55 text-ink backdrop-blur-md hover:bg-white/75"
                }`}
              >
                <span className="flex items-center gap-4">
                  <Mark />
                  <span className="font-heading text-2xl font-medium leading-tight sm:text-[1.7rem]">{it.k}</span>
                </span>
                <span className={`mt-6 text-[15px] leading-relaxed transition-colors ${on ? "text-slate-600" : "text-slate-700"}`}>{it.d}</span>
                <span className="mt-auto pt-8 font-heading text-5xl font-medium text-ink/10">0{i + 1}</span>
                <span className={`bg-shine absolute inset-x-0 bottom-0 h-[3px] origin-left transition-transform duration-700 ${on ? "scale-x-100" : "scale-x-0"}`} />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
