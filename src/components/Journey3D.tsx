"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

export type JourneyStep = { k: string; t: string; d: string; img: string; alt: string };

const EASE = [0.22, 1, 0.36, 1] as const;

/** Map scroll progress to a stepped position with "hold" plateaus on each card. */
function stepPos(p: number, total: number) {
  const raw = Math.min(Math.max(p, 0), 1) * (total - 1);
  const base = Math.floor(raw);
  if (base >= total - 1) return total - 1;
  const f = Math.min(Math.max((raw - base - 0.25) / 0.5, 0), 1);
  const e = f < 0.5 ? 4 * f * f * f : 1 - Math.pow(-2 * f + 2, 3) / 2;
  return base + e;
}

function Card({
  step,
  i,
  progress,
  total,
}: {
  step: JourneyStep;
  i: number;
  progress: MotionValue<number>;
  total: number;
}) {
  // s goes 0 → total-1 across the section; d = distance of this card from the active slot
  const transform = useTransform(progress, (p) => {
    const d = i - stepPos(p, total);
    if (d < 0) {
      const a = -d;
      return `translate3d(${a * -40}px, ${a * -60}px, ${a * 420}px) rotateX(${a * 14}deg) rotateY(${a * -18}deg)`;
    }
    return `translate3d(${d * 46}px, ${d * -54}px, ${d * -200}px) rotateX(${d * 3}deg) rotateY(${d * -10}deg)`;
  });
  const opacity = useTransform(progress, (p) => {
    const d = i - stepPos(p, total);
    if (d < 0) return d > -0.3 ? 1 : Math.max(0, 1 + (d + 0.3) * 2.2);
    return d < 2.6 ? 1 : Math.max(0, 3.6 - d);
  });
  const blur = useTransform(progress, (p) => {
    const d = i - stepPos(p, total);
    return `blur(${Math.min(6, Math.max(0, Math.abs(d) - 0.3) * 3)}px) brightness(${1 - Math.min(0.45, Math.max(0, d) * 0.18)})`;
  });

  return (
    <motion.div
      className="absolute inset-0 will-change-transform [transform-style:preserve-3d]"
      style={{ transform, opacity, zIndex: 10 + total - i }}
    >
      <motion.div
        style={{ filter: blur }}
        className="relative h-full w-full overflow-hidden rounded-[28px] border border-white/15 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85)]"
      >
        <Image src={step.img} alt={step.alt} fill sizes="(min-width:1024px) 50vw, 90vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-white/20" />
        <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between text-white sm:bottom-7 sm:left-8 sm:right-8">
          <p className="font-heading text-3xl italic text-logo sm:text-5xl">{step.k}</p>
          <span className="font-heading text-5xl text-white/30 sm:text-7xl">0{i + 1}</span>
        </div>
        {/* sheen */}
        <div className="pointer-events-none absolute -inset-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-60" />
      </motion.div>
    </motion.div>
  );
}

export function Journey3D({ steps }: { steps: JourneyStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.max(0, Math.round(v * (steps.length - 1)))));
  });
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  // mouse tilt
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  if (reduce) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {steps.map((s, i) => (
          <div key={s.k} className="overflow-hidden rounded-3xl border border-white/10">
            <div className="relative aspect-video">
              <Image src={s.img} alt={s.alt} fill sizes="50vw" className="object-cover" />
            </div>
            <div className="p-6">
              <p className="font-heading text-3xl italic text-logo">{`0${i + 1} · ${s.k}`}</p>
              <h3 className="mt-2 text-lg font-semibold">{s.t}</h3>
              <p className="mt-2 text-sm text-white/65">{s.d}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }

  const s = steps[active];

  return (
    <div ref={ref} className="relative" style={{ height: `${steps.length * 90 + 40}vh` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        {/* giant outlined word */}
        <AnimatePresence mode="popLayout">
          <motion.span
            key={s.k}
            aria-hidden
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -80 }}
            transition={{ duration: 0.9, ease: EASE }}
            className="pointer-events-none absolute inset-x-0 bottom-[4vh] select-none text-center font-heading text-[26vw] italic leading-none text-transparent [-webkit-text-stroke:1px_rgba(212,175,55,0.16)] lg:text-[17vw]"
          >
            {s.k}
          </motion.span>
        </AnimatePresence>

        <div className="container-x relative grid w-full grid-cols-1 items-center gap-8 pt-20 lg:grid-cols-12 lg:gap-14 lg:pt-0">
          {/* TEXT */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="mb-6 flex items-center gap-3 lg:mb-10">
              {steps.map((st, i) => (
                <span key={st.k} className="flex items-center gap-3">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border font-heading text-base transition-all duration-500 ${
                      i === active ? "scale-110 border-transparent bg-logo text-white" : i < active ? "border-[#27AAE1]/70 text-[#27AAE1]" : "border-white/20 text-white/40"
                    }`}
                  >
                    {i + 1}
                  </span>
                  {i < steps.length - 1 && <span className={`h-px w-6 sm:w-10 ${i < active ? "bg-logo" : "bg-white/15"}`} />}
                </span>
              ))}
            </div>
            <div className="relative min-h-[220px] sm:min-h-[260px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={s.k}
                  initial="hidden"
                  animate="show"
                  exit="exit"
                  variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.08 } },
                    exit: { transition: { staggerChildren: 0.03 } },
                  }}
                >
                  {[
                    <p key="k" className="font-heading text-6xl italic text-logo sm:text-7xl lg:text-8xl">{s.k}</p>,
                    <h3 key="t" className="mt-3 text-xl font-semibold sm:text-2xl">{s.t}</h3>,
                    <p key="d" className="mt-4 max-w-md text-sm leading-relaxed text-white/65 sm:text-base">{s.d}</p>,
                  ].map((el, i) => (
                    <div key={i} className="overflow-hidden">
                      <motion.div
                        variants={{
                          hidden: { y: "110%", opacity: 0, rotateX: -60 },
                          show: { y: "0%", opacity: 1, rotateX: 0, transition: { duration: 0.8, ease: EASE } },
                          exit: { y: "-60%", opacity: 0, transition: { duration: 0.35 } },
                        }}
                        style={{ transformPerspective: 600, transformOrigin: "bottom" }}
                      >
                        {el}
                      </motion.div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="mt-6 h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full bg-logo" style={{ width: bar }} />
            </div>
          </div>

          {/* 3D STAGE */}
          <div
            className="order-1 lg:order-2 lg:col-span-7"
            onPointerMove={onMove}
            onPointerLeave={() => {
              mx.set(0);
              my.set(0);
            }}
          >
            <div className="relative mx-auto aspect-[16/10] w-[88%] [perspective:1400px] sm:w-[80%] lg:w-[86%]">
              <motion.div
                className="absolute inset-0 [transform-style:preserve-3d]"
                style={{ rotateX: rx, rotateY: ry }}
              >
                {/* glow floor */}
                <div
                  className="absolute -bottom-[18%] left-[10%] right-[10%] h-[30%] rounded-[50%] bg-logo opacity-40 blur-3xl"
                  style={{ transform: "translateZ(-260px) rotateX(80deg)" }}
                />
                {steps.map((st, i) => (
                  <Card key={st.k} step={st} i={i} progress={progress} total={steps.length} />
                ))}
                {/* floating particles */}
                {[...Array(6)].map((_, i) => (
                  <span
                    key={i}
                    className="absolute h-2 w-2 animate-pulse rounded-full bg-logo shadow-[0_0_14px_rgba(247,147,30,0.9)]"
                    style={{
                      left: `${8 + i * 16}%`,
                      top: `${(i * 37) % 100}%`,
                      transform: `translateZ(${120 + i * 30}px)`,
                      filter: "blur(0.5px)",
                      animationDelay: `${i * 0.8}s`,
                      opacity: 0.7,
                    }}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
