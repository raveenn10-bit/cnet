"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { LoopVideo } from "../LoopVideo";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Pinned section whose image rail scrolls sideways as the user scrolls down. */
export function HorizontalGallery({
  images,
  accent,
  title,
}: {
  images: { src: string; alt: string; caption: string; video?: number }[];
  accent: string;
  title: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const railRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  useEffect(() => {
    const measure = () => {
      const r = railRef.current;
      if (r) setDist(Math.max(0, r.scrollWidth - window.innerWidth + 40));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist]);

  return (
    <section ref={ref} className="relative h-[260vh]" style={{ backgroundColor: accent }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <p className="container-x mb-10 font-heading text-4xl text-white sm:text-6xl">{title}</p>
        <motion.div ref={railRef} style={reduce ? undefined : { x }} className={`flex gap-6 pl-5 sm:pl-10 ${reduce ? "overflow-x-auto pb-4" : ""}`}>
          {images.map((g, i) => (
            <figure key={g.src} className="group relative h-[52vh] w-[78vw] shrink-0 overflow-hidden rounded-[24px] sm:w-[46vw] lg:w-[34vw]">
              <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 34vw, 78vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
              {g.video && <LoopVideo id={g.video} className="transition-transform duration-[1.4s] group-hover:scale-110" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-heading text-5xl text-white/40">0{i + 1}</span>
                <p className="mt-1 text-lg font-semibold">{g.caption}</p>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
