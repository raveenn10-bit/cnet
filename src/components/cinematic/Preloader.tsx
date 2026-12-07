"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1] as const;

/** Cinematic intro: counter + logo, then a split curtain opens. Shown once per session. */
export function Preloader() {
  const [show, setShow] = useState(false);
  const [n, setN] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("cnet-intro") === "1";
      sessionStorage.setItem("cnet-intro", "1");
    } catch {}
    if (seen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const D = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / D);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else
        setTimeout(() => {
          setShow(false);
          document.documentElement.style.overflow = "";
        }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="fixed inset-0 z-[100]" exit={{ pointerEvents: "none" }}>
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-ink"
            exit={{ y: "-100%" }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-ink"
            exit={{ y: "100%" }}
            transition={{ duration: 1.1, ease: EASE }}
          />
          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center text-white"
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <Image src="/brand/cnet-logo-original.png" alt="" width={72} height={72} className="h-16 w-16 object-contain" priority />
              <p className="mt-6 font-heading text-3xl tracking-[0.3em]">C.NET HOLDINGS</p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.5em] text-champagne">Connect · Innovate · Grow</p>
            </motion.div>
            <div className="absolute bottom-10 left-6 right-6 flex items-end justify-between sm:left-10 sm:right-10">
              <span className="text-[10px] uppercase tracking-[0.4em] text-white/40">Colombo · London · UAE · Toronto</span>
              <span className="font-heading text-6xl tabular-nums text-white/90 sm:text-8xl">{n}</span>
            </div>
            <div className="absolute bottom-6 left-6 right-6 h-px bg-white/10 sm:left-10 sm:right-10">
              <div className="h-full bg-champagne" style={{ width: `${n}%` }} />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
