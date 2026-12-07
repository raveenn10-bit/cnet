"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";

const ITEMS = [
  {
    k: "Long-term stewardship",
    d: "We build and hold businesses for the long run — investing in people, facilities and standards that compound value over time.",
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
    d: "Transparent, ethical and accountable — the standard every C.NET company is measured against.",
    img: "/images/journey-grow.webp",
  },
];

function Item({ i, k, d, onActive }: { i: number; k: string; d: string; onActive: (i: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  return (
    <div ref={ref} className={`border-t border-ink/10 py-14 transition-opacity duration-700 lg:py-20 ${inView ? "opacity-100" : "opacity-35"}`}>
      <span className="font-heading text-xl text-champagne-dark">(0{i + 1})</span>
      <h3 className="mt-4 font-heading text-4xl font-medium leading-tight text-ink sm:text-5xl">{k}</h3>
      <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">{d}</p>
    </div>
  );
}

/** Sticky image that crossfades as each principle scrolls past. */
export function Principles() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[24px] bg-ink">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={active}
              className="absolute inset-0"
              initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.15 }}
              animate={{ clipPath: "inset(0% 0 0 0)", scale: 1 }}
              exit={{ opacity: 0.6 }}
              transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
            >
              <Image src={ITEMS[active].img} alt="" fill sizes="50vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
            <span className="font-heading text-7xl leading-none">0{active + 1}</span>
            <span className="label-idx text-white/70">/ 0{ITEMS.length}</span>
          </div>
          <div className="bg-shine absolute inset-x-0 bottom-0 h-[3px]" />
        </div>
      </div>
      <div className="lg:col-span-6">
        {ITEMS.map((it, i) => (
          <Item key={it.k} i={i} k={it.k} d={it.d} onActive={setActive} />
        ))}
      </div>
    </div>
  );
}
