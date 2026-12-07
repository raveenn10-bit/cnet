"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Word({ w, p, range, accent }: { w: string; p: MotionValue<number>; range: [number, number]; accent?: boolean }) {
  const o = useTransform(p, range, [0.12, 1]);
  const y = useTransform(p, range, [8, 0]);
  return (
    <motion.span style={{ opacity: o, y }} className={`inline-block ${accent ? "text-shine italic" : ""}`}>
      {w}&nbsp;
    </motion.span>
  );
}

/** Large statement whose words light up as you scroll. Words wrapped in *asterisks* get the shine accent. */
export function ScrubText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const words = text.split(" ");
  if (reduce) return <p className={className}>{text.replace(/\*/g, "")}</p>;
  return (
    <p ref={ref} className={className} aria-label={text.replace(/\*/g, "")}>
      {words.map((raw, i) => {
        const accent = raw.startsWith("*");
        const w = raw.replace(/\*/g, "");
        const s = i / words.length;
        return <Word key={i} w={w} p={scrollYProgress} range={[s, Math.min(1, s + 1.5 / words.length + 0.05)]} accent={accent} />;
      })}
    </p>
  );
}
