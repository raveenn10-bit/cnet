"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";

const EASE = [0.76, 0, 0.24, 1] as const;
const SOFT = [0.22, 1, 0.36, 1] as const;
const D0 = 0.35; // base delay so it plays after the curtain

export function CinematicHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.18]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const lines = [
    <>Building enduring</>,
    <>
      value <em className="text-shine not-italic font-heading italic">across borders</em>
    </>,
    <>&amp; industries.</>,
  ];

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink text-white">
      {/* Letterbox reveal */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: "inset(42% 0% 42% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
        transition={{ duration: 1.6, delay: D0, ease: EASE }}
      >
        <motion.div className="absolute inset-0" style={reduce ? undefined : { scale, y }}>
          <Image src="/images/hero-desktop.webp" alt="" fill priority sizes="100vw" className="object-cover" />
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            poster="/images/hero-desktop.webp"
            aria-hidden
          >
            <source src="https://assets.mixkit.co/videos/41541/41541-720.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/41541/41541-360.mp4" type="video/mp4" />
          </video>
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/35 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/30 to-transparent" />
        <div className="vignette absolute inset-0" />
        {/* blue / orange light leaks */}
        <div className="orb pointer-events-none absolute -left-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-azure/35" />
        <div className="orb pointer-events-none absolute -right-20 bottom-10 h-[24rem] w-[24rem] rounded-full bg-champagne/25" style={{ animationDelay: "3s" }} />
      </motion.div>

      {/* grid lines */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden>
        <div className="container-x relative h-full">
          {[25, 50, 75].map((l) => (
            <motion.span
              key={l}
              className="absolute top-0 h-full w-px bg-white/[0.06]"
              style={{ left: `${l}%` }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.6, delay: D0 + 0.6, ease: EASE }}
            />
          ))}
        </div>
      </div>

      <motion.div style={reduce ? undefined : { opacity: fade }} className="relative flex h-full flex-col justify-end">
        <div className="container-x pb-10 sm:pb-14">
          <motion.p
            className="label-idx flex items-center gap-4 text-champagne"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: D0 + 0.9, ease: SOFT }}
          >
            <span className="bg-shine h-px w-12" />
            A Diversified International Holding Company
          </motion.p>

          <h1 className="mt-7 font-heading text-[2.9rem] font-medium leading-[0.95] tracking-[-0.02em] sm:text-7xl lg:text-[7.4rem]">
            {lines.map((l, i) => (
              <span key={i} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.3, delay: D0 + 1 + i * 0.12, ease: EASE }}
                >
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: D0 + 1.6, ease: SOFT }}
          >
            <p className="max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
              C.NET Holdings (Pvt) Ltd. owns and grows specialist businesses in education, wellness, travel and
              engineering — connecting Sri Lanka with the United Kingdom, the UAE and Canada.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/businesses" className="cta-primary">
                Our Portfolio <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/contact" className="cta-outline">
                Partner With Us
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Portfolio index bar */}
        <motion.div
          className="border-t border-white/10 bg-ink/40 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: D0 + 2 }}
        >
          <div className="container-x grid grid-cols-2 lg:grid-cols-4">
            {BUSINESS_DIVISIONS.map((b, i) => (
              <Link
                key={b.slug}
                href={getBusinessHref(b)}
                className={`group relative flex items-center justify-between gap-3 py-4 pr-3 text-white/70 transition-colors hover:text-white sm:py-5 ${
                  i % 2 === 1 ? "pl-4 lg:pl-5" : i > 0 ? "lg:pl-5" : ""
                } ${i > 0 ? "lg:border-l lg:border-white/10" : ""} ${i % 2 === 1 ? "border-l border-white/10" : ""}`}
              >
                <span className="bg-shine absolute inset-x-0 top-0 h-px origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100" />
                <span className="flex items-baseline gap-3">
                  <span className="font-heading text-sm text-champagne">{b.number}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] sm:text-xs">{b.name.replace("C.NET ", "")}</span>
                </span>
                <ArrowUpRight className="hidden h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block" />
              </Link>
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 text-[10px] uppercase tracking-[0.4em] text-white/50 lg:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: D0 + 2.2 }}
        style={{ writingMode: "vertical-rl" }}
      >
        Scroll <ArrowDown className="h-4 w-4 rotate-0" />
      </motion.div>
    </section>
  );
}
