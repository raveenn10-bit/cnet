"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Muted, looping background video (Mixkit free licence) that only loads/plays
 * while on screen. The <Image> underneath acts as poster/fallback.
 */
export function LoopVideo({ id, className = "" }: { id: number; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!load || !ref.current) return;
    ref.current.load();
    ref.current.play().catch(() => {});
  }, [load]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      autoPlay
      preload="none"
      aria-hidden
      onCanPlay={() => {
        setReady(true);
        ref.current?.play().catch(() => {});
      }}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${ready ? "opacity-100" : "opacity-0"} ${className}`}
    >
      {load && (
        <>
          <source src={`https://assets.mixkit.co/videos/${id}/${id}-720.mp4`} type="video/mp4" />
          <source src={`https://assets.mixkit.co/videos/${id}/${id}-360.mp4`} type="video/mp4" />
        </>
      )}
    </video>
  );
}
