"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";

const SOFT = [0.22, 1, 0.36, 1] as const;
const DURATION = 7000;

type Slide = {
  key: string;
  tab: string;
  eyebrow: string;
  title: React.ReactNode;
  text: string;
  image: string;
  video?: string;
  logo?: string;
  cta: { label: string; href: string };
  cta2?: { label: string; href: string };
  accent: string;
};

const SLIDES: Slide[] = [
  {
    key: "group",
    tab: "C.NET Holdings",
    eyebrow: "A Diversified International Holding Company",
    title: (
      <>
        Building enduring value <em className="text-shine not-italic font-heading italic">across borders</em> &amp; industries.
      </>
    ),
    text: "C.NET Holdings (Pvt) Ltd. owns and grows specialist businesses in education, wellness, travel and engineering, connecting Sri Lanka with the United Kingdom, the UAE and Canada.",
    image: "/images/hero-desktop.webp",
    video: "https://assets.mixkit.co/videos/41541/41541-720.mp4",
    cta: { label: "Our Portfolio", href: "/businesses" },
    cta2: { label: "Partner With Us", href: "/contact" },
    accent: "#FF7900",
  },
  ...BUSINESS_DIVISIONS.map((b) => ({
    key: b.slug,
    tab: b.name.replace("C.NET ", ""),
    eyebrow: `${b.number} · ${b.industry}`,
    title: b.name,
    text: b.shortDescription,
    image: b.heroImage,
    logo: b.brandLogo,
    cta: { label: "Explore", href: getBusinessHref(b) },
    cta2: { label: "Contact", href: `${b.internalPath}/contact` },
    accent: b.highlightHex,
  })),
];

function HeadingTag({ n, className, children }: { n: number; className?: string; children: React.ReactNode }) {
  return n === 0 ? <h1 className={className}>{children}</h1> : <h2 className={className}>{children}</h2>;
}

export function CinematicHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const go = useCallback((n: number) => setI((n + SLIDES.length) % SLIDES.length), []);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => go(i + 1), DURATION);
    return () => clearTimeout(t);
  }, [i, paused, reduce, go]);

  const s = SLIDES[i];

  return (
    <section
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden bg-ink text-white lg:h-[100svh] lg:min-h-[640px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) go(i + (dx < 0 ? 1 : -1));
      }}
    >
      {/* Slide backgrounds */}
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={s.key}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ opacity: { duration: 1.2, ease: SOFT }, scale: { duration: DURATION / 1000 + 1.5, ease: "linear" } }}
          >
            <Image src={s.image} alt="" fill priority={i === 0} sizes="100vw" className="object-cover" />
            {s.video && (
              <video className="absolute inset-0 h-full w-full object-cover" autoPlay muted loop playsInline preload="auto" poster={s.image} aria-hidden>
                <source src={s.video} type="video/mp4" />
              </video>
            )}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/40 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/40 to-transparent" />
        <div className="vignette absolute inset-0" />
      </motion.div>

      <motion.div style={reduce ? undefined : { opacity: fade }} className="relative flex min-h-[100svh] flex-col justify-end pt-28 lg:h-full lg:min-h-0 lg:pt-0">
        <div className="container-x pb-8 sm:pb-12">
          {/* All slides share one grid cell so the height never jumps */}
          <div className="grid">
            {SLIDES.map((t, n) => (
              <motion.div
                key={t.key}
                className="col-start-1 row-start-1"
                initial={false}
                animate={n === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                transition={{ duration: 0.7, ease: SOFT, delay: n === i ? 0.25 : 0 }}
                style={{ pointerEvents: n === i ? "auto" : "none" }}
                aria-hidden={n !== i}
              >
              {t.logo && (
                <span className="mb-6 inline-block rounded-2xl bg-white p-2 shadow-2xl">
                  <span className="relative block h-14 w-32 sm:h-16 sm:w-40">
                    <Image src={t.logo} alt="" fill sizes="160px" className="object-contain" />
                  </span>
                </span>
              )}
              <p className="label-idx flex items-center gap-4" style={{ color: t.accent }}>
                <span className="h-px w-12" style={{ background: t.accent }} />
                {t.eyebrow}
              </p>
              <HeadingTag n={n} className="mt-6 max-w-5xl font-heading text-[2.6rem] font-semibold leading-[1] tracking-[-0.01em] sm:text-[3.6rem] lg:text-[4.9rem]">
                {t.title}
              </HeadingTag>
              <div className="mt-8 flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
                <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">{t.text}</p>
                <div className="flex flex-wrap gap-3">
                  <Link href={t.cta.href} className="cta-primary">
                    {t.cta.label} <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  {t.cta2 && (
                    <Link href={t.cta2.href} className="cta-outline">
                      {t.cta2.label}
                    </Link>
                  )}
                </div>
              </div>
              </motion.div>
            ))}
          </div>

          {/* arrows */}
          <div className="mt-8 flex items-center gap-3">
            <button type="button" onClick={() => go(i - 1)} aria-label="Previous slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(i + 1)} aria-label="Next slide" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 transition hover:bg-white/10">
              <ChevronRight className="h-5 w-5" />
            </button>
            <span className="ml-2 font-heading text-sm text-white/60">
              <span className="text-white">{String(i + 1).padStart(2, "0")}</span> / {String(SLIDES.length).padStart(2, "0")}
            </span>
            <span className="ml-3 flex gap-1.5 sm:hidden">
              {SLIDES.map((t, n) => (
                <button key={t.key} type="button" onClick={() => go(n)} aria-label={`Show ${t.tab}`} className="h-1.5 rounded-full transition-all" style={{ width: n === i ? 22 : 8, background: n === i ? t.accent : "rgba(255,255,255,0.35)" }} />
              ))}
            </span>
          </div>
        </div>

        {/* Slide tabs with progress */}
        <div className="hidden border-t border-white/10 bg-ink/45 backdrop-blur-md sm:block">
          <div className="container-x grid grid-cols-5">
            {SLIDES.map((t, n) => (
              <button
                key={t.key}
                type="button"
                onClick={() => go(n)}
                className={`group relative flex items-baseline gap-3 py-4 pr-3 text-left transition-colors sm:py-5 ${n === i ? "text-white" : "text-white/55 hover:text-white"} `}
                aria-label={`Show ${t.tab}`}
                aria-current={n === i}
              >
                <span className="absolute inset-x-0 top-0 h-[2px] bg-white/10">
                  {n === i && (
                    <motion.span
                      key={`${t.key}-${paused}`}
                      className="block h-full origin-left"
                      style={{ background: t.accent }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: paused || reduce ? 1 : 1 }}
                      transition={{ duration: paused || reduce ? 0.3 : DURATION / 1000, ease: "linear" }}
                    />
                  )}
                </span>
                <span className="font-heading text-sm" style={{ color: n === i ? t.accent : undefined }}>
                  {String(n + 1).padStart(2, "0")}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] sm:text-xs">{t.tab}</span>
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
