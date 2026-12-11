"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  animate,
  type Variants,
} from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

type Dir = "up" | "down" | "left" | "right" | "none";

function offset(dir: Dir, d = 40) {
  switch (dir) {
    case "up":
      return { y: d };
    case "down":
      return { y: -d };
    case "left":
      return { x: d };
    case "right":
      return { x: -d };
    default:
      return {};
  }
}

/** Fade-up / fade-in on scroll (re-animates when scrolling back up). */
export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
  duration = 0.9,
  once = false,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Dir;
  duration?: number;
  once?: boolean;
  as?: "div" | "section" | "li" | "span" | "p";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  if (reduce) return <Comp className={className}>{children}</Comp>;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, ...offset(direction), filter: "blur(6px)" }}
      whileInView={{ opacity: 1, x: 0, y: 0, filter: "blur(0px)" }}
      viewport={{ once, amount: 0.25, margin: "0px 0px -60px 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Comp>
  );
}

const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};
const staggerChild: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.75, ease: EASE } },
};

export function Stagger({
  children,
  className,
  once = false,
}: {
  children: React.ReactNode;
  className?: string;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      variants={staggerParent}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.15 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerChild}>
      {children}
    </motion.div>
  );
}

/** Typography animation: words rise out of a mask one by one. */
export function SplitText({
  text,
  className,
  delay = 0,
  as = "h2",
  stagger = 0.06,
  once = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  stagger?: number;
  once?: boolean;
}) {
  const reduce = useReducedMotion();
  const Tag = as;
  const words = text.split(" ");
  if (reduce) return <Tag className={className}>{text}</Tag>;
  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        aria-hidden
        className="inline"
        initial="hidden"
        whileInView="show"
        viewport={{ once, amount: 0.4 }}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              variants={{
                hidden: { y: "110%", rotate: 4, opacity: 0 },
                show: { y: "0%", rotate: 0, opacity: 1, transition: { duration: 0.9, ease: EASE } },
              }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Letter-by-letter shimmer for eyebrow labels. */
export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <Reveal direction="none" duration={0.6} className={className}>
      <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em] text-[var(--eyebrow,#C25A00)]">
        <motion.span
          className="h-px bg-current"
          initial={{ width: 0 }}
          whileInView={{ width: 36 }}
          transition={{ duration: 0.8, ease: EASE }}
        />
        {children}
      </span>
    </Reveal>
  );
}

/** Parallax wrapper — moves child on scroll. */
export function Parallax({
  children,
  className,
  speed = 0.15,
}: {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div style={reduce ? undefined : { y, scale: 1 + speed }} className="h-full w-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Image that unveils with a clip-path wipe on scroll. */
export function ImageReveal({ children, className, radius = 28 }: { children: React.ReactNode; className?: string; radius?: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ clipPath: `inset(18% 18% 18% 18% round ${radius}px)`, opacity: 0.4 }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius}px)`, opacity: 1 }}
      viewport={{ amount: 0.3 }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { amount: 0.6, once: true });
  // Server render / no-JS shows the real value; the count-up only runs client-side for counters still off-screen.
  const [val, setVal] = useState(to);
  const armed = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top > window.innerHeight) {
      armed.current = true;
      setVal(0);
    }
  }, []);
  useEffect(() => {
    if (!inView || !armed.current) return;
    const c = animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => setVal(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref} className={className} aria-label={`${to}${suffix}`}>
      {val}
      {suffix}
    </span>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div className={`relative flex overflow-hidden ${className}`} aria-hidden>
      <div className="marquee flex shrink-0 items-center gap-12 pr-12">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap">
            {t}
            <span className="inline-block h-2 w-2 rotate-45 bg-current opacity-60" />
          </span>
        ))}
      </div>
      <div className="marquee flex shrink-0 items-center gap-12 pr-12">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 whitespace-nowrap">
            {t}
            <span className="inline-block h-2 w-2 rotate-45 bg-current opacity-60" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function ScrollProgress({ color }: { color?: string }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      className={`fixed inset-x-0 top-0 z-[70] h-[3px] origin-left ${color ? "" : "bg-shine"}`}
      style={color ? { scaleX, backgroundColor: color } : { scaleX }}
    />
  );
}

/** Hero headline: lines slide up on load. */
export function HeroLines({ lines, className }: { lines: React.ReactNode[]; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <h1 className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: "105%", skewY: 6 }}
            animate={{ y: "0%", skewY: 0 }}
            transition={{ duration: 1.1, delay: 0.25 + i * 0.14, ease: EASE }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

export function FadeIn({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
