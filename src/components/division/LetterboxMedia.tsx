"use client";

import { motion, useReducedMotion } from "framer-motion";

/** Media layer that opens like a cinema letterbox on load. */
export function LetterboxMedia({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="absolute inset-0"
      initial={reduce ? false : { clipPath: "inset(40% 0% 40% 0%)" }}
      animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
      transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1] }}
    >
      {children}
    </motion.div>
  );
}
