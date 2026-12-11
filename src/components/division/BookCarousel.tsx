"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type Book = { title: string; subtitle?: string; cover?: string; tags?: string[]; desc?: string; price?: string };

/**
 * Auto-scrolling 3D book shelf. Hover (or tap) a book to lift it and reveal its details below.
 * Scrolling pauses while the pointer is over the shelf; arrows and swipe also work.
 */
export function BookCarousel({ books, accent, highlight }: { books: Book[]; accent: string; highlight: string }) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const [active, setActive] = useState<number | null>(null);
  const loop = [...books, ...books, ...books];

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // start in the middle copy so we can wrap both ways
    el.scrollLeft = el.scrollWidth / 3;
    let raf = 0;
    let last = performance.now();
    const step = (t: number) => {
      const dt = t - last;
      last = t;
      if (!paused.current && !reduce) el.scrollLeft += dt * 0.045;
      const third = el.scrollWidth / 3;
      if (el.scrollLeft >= third * 2) el.scrollLeft -= third;
      if (el.scrollLeft <= 0) el.scrollLeft += third;
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    paused.current = true;
    el.scrollBy({ left: dir * 260, behavior: "smooth" });
    window.setTimeout(() => (paused.current = false), 900);
  };

  return (
    <div
      className="relative overflow-hidden rounded-[28px] py-6"
      style={{
        backgroundColor: "#10243D",
        backgroundImage: `repeating-linear-gradient(90deg, rgba(120,170,255,0.10) 0 1px, transparent 1px 7px), radial-gradient(ellipse at 50% 0%, ${accent}66, transparent 60%), radial-gradient(ellipse at 50% 110%, ${accent}55, transparent 55%)`,
      }}
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => {
        paused.current = false;
        setActive(null);
      }}
    >
      <div
        ref={track}
        className="flex items-center gap-10 overflow-x-auto px-12 py-14 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ perspective: "1200px" }}
        onTouchStart={() => (paused.current = true)}
        onTouchEnd={() => window.setTimeout(() => (paused.current = false), 2500)}
      >
        {loop.map((b, i) => {
          const isActive = active === i;
          return (
            <div
              key={`${b.title}-${i}`}
              className="relative w-[150px] shrink-0 sm:w-[170px]"
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(isActive ? null : i)}
            >
              <div
                className="relative aspect-[5/7] cursor-pointer transition-all duration-500 ease-out [transform-style:preserve-3d]"
                style={{
                  transform: isActive
                    ? "translateY(-6px) scale(1.28) rotateY(0deg)"
                    : "rotateY(-18deg) scale(1)",
                  zIndex: isActive ? 20 : 1,
                }}
              >
                {/* page edges */}
                <div className="absolute inset-y-[3px] -right-[7px] w-[8px] rounded-r-sm bg-gradient-to-r from-slate-200 to-white [transform:rotateY(70deg)] [transform-origin:left]" />
                <div className="relative h-full w-full overflow-hidden rounded-[10px] shadow-[0_25px_45px_-15px_rgba(0,0,0,0.85)]">
                  {b.cover && <Image src={b.cover} alt={`${b.title} — ${b.subtitle ?? ""}`} fill sizes="200px" className="object-cover" />}
                  {/* spine shading + gloss */}
                  <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/35 to-transparent" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/0 to-white/25" />
                </div>
              </div>
              <div
                className={`absolute bottom-[-18%] left-1/2 z-30 w-[230px] -translate-x-1/2 rounded-2xl bg-white/95 p-4 text-center shadow-2xl backdrop-blur transition-all duration-400 ${
                  isActive ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
                }`}
              >
                <p className="text-sm font-bold leading-snug" style={{ color: accent }}>{b.title}</p>
                {b.subtitle && <p className="mt-0.5 text-[11px] text-slate-500">{b.subtitle}</p>}
                {b.tags && (
                  <div className="mt-2 flex flex-wrap justify-center gap-1">
                    {b.tags.map((t) => (
                      <span key={t} className="rounded-full px-2 py-0.5 text-[10px] font-semibold" style={{ backgroundColor: `${highlight}33`, color: accent }}>
                        {t}
                      </span>
                    ))}
                  </div>
                )}
                {b.desc && <p className="mt-2 text-[11px] leading-relaxed text-slate-600">{b.desc}</p>}
                {b.price && <p className="mt-2 text-sm font-bold text-slate-900">{b.price}</p>}
                <a
                  href={`https://wa.me/94760069669?text=${encodeURIComponent(`Hello Charleston British Academy, I would like to order: ${b.title} (${b.subtitle ?? ""})`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition hover:brightness-110"
                >
                  <svg viewBox="0 0 32 32" className="h-3.5 w-3.5" fill="currentColor" aria-hidden><path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L3.9 28.6l7.8-1.7c1.4.6 2.9.9 4.3.9 6.6 0 12-5.4 12-12S22.6 3 16 3Zm5.5 15.1c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.8.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4Z"/></svg>
                  Order on WhatsApp
                </a>
              </div>
            </div>
          );
        })}
      </div>

      <button type="button" aria-label="Previous books" onClick={() => nudge(-1)} className="absolute left-3 top-[38%] flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25">
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button type="button" aria-label="Next books" onClick={() => nudge(1)} className="absolute right-3 top-[38%] flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/25">
        <ChevronRight className="h-6 w-6" />
      </button>
    </div>
  );
}
