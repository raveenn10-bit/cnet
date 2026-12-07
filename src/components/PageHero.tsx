"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { FadeIn, HeroLines } from "./motion";

const EASE = [0.76, 0, 0.24, 1] as const;

export function PageHero({
  eyebrow,
  title,
  lines,
  intro,
  image,
  index,
  overlay = "from-ink via-ink/75 to-ink/20",
}: {
  eyebrow: string;
  title?: string;
  lines?: React.ReactNode[];
  intro?: string;
  image: string;
  index?: string;
  accent?: string;
  overlay?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative flex min-h-[86vh] items-end overflow-hidden bg-ink pb-16 pt-40 text-white sm:pb-20">
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: "inset(40% 0% 40% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <Image src={image} alt="" fill priority sizes="100vw" className="kenburns object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-tr ${overlay}`} />
        <div className="vignette absolute inset-0" />
        <div className="orb pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-azure/30" />
      </motion.div>

      <div className="container-x relative w-full">
        <FadeIn delay={0.5}>
          <span className="label-idx flex items-center gap-4 text-champagne">
            {index && <span>({index})</span>}
            <span className="bg-shine h-px w-12" />
            <span className="text-white/75">{eyebrow}</span>
          </span>
        </FadeIn>
        <HeroLines
          lines={lines ?? [title ?? ""]}
          className="mt-7 max-w-6xl font-heading text-5xl font-medium leading-[0.98] tracking-[-0.02em] sm:text-7xl lg:text-[6.6rem]"
        />
        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/10 pt-8 lg:flex-row lg:items-end">
          {intro && (
            <FadeIn delay={0.9}>
              <p className="max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{intro}</p>
            </FadeIn>
          )}
          <FadeIn delay={1.1} className="label-idx hidden text-white/40 lg:block">
            C.NET Holdings (Pvt) Ltd.
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
