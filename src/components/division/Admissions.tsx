"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, BookOpenCheck, Calculator, FlaskConical, Globe2, GraduationCap, Laptop, Users, X } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "../motion";

const NAVY = "#10243D";
const GOLD = "#C5A46D";
const PINK = "#78283B";
const hand = { fontFamily: '"Caveat", cursive' } as const;
const serif = { fontFamily: '"Cormorant Garamond", Georgia, serif' } as const;

const PROGRAMMES = [
  {
    icon: GraduationCap,
    color: "#78283B",
    title: "Grade 1 – O/L Classes",
    sub: "Edexcel & Cambridge",
    items: ["Maths", "Science", "English", "ICT", "Biology", "Geography"],
  },
  {
    icon: FlaskConical,
    color: "#10243D",
    title: "IGCSE / 9-1 Sciences",
    sub: "2027 / 2028 O/L",
    items: ["Biology", "Chemistry", "Physics", "Individual or small group"],
  },
  {
    icon: Calculator,
    color: PINK,
    title: "Checkpoint & SAT 2027",
    sub: "Exam preparation",
    items: ["Cambridge Primary Checkpoint", "Secondary Checkpoint", "SAT 2027"],
  },
  {
    icon: Laptop,
    color: GOLD,
    title: "Online via Zoom",
    sub: "Local & international students",
    items: ["Grade 01 – 10 (London O/L)", "Edexcel & Cambridge", "Flexible schedules", "New academic year intake"],
  },
];

const HIGHLIGHTS = ["Admission free", "First class as a free trial", "Individual attention", "Exam focused", "Limited intake"];

const POSTERS = [
  { src: "/charleston/poster-de3fcfbe.webp", alt: "IGCSE Biology and Maths, Grade 1 to 10 — Thirisha Wickramasinghe" },
  { src: "/charleston/poster-78fda339.webp", alt: "Cambridge and Edexcel IGCSE 9-1 Biology, 2027/2028 O/L" },
  { src: "/charleston/poster-be25ee5d.webp", alt: "IGCSE Biology / Math, Checkpoint 2027 and SAT 2027" },
  { src: "/charleston/poster-57e2a0e8.webp", alt: "Online classes for Grade 1 to 8 via Zoom" },
];

export function Admissions() {
  const [open, setOpen] = useState<number | null>(null);
  const wa = `https://wa.me/94760069669?text=${encodeURIComponent("Hello Charleston British Academy, I would like to join a class / book the free trial class.")}`;

  return (
    <section id="admissions" className="relative overflow-hidden py-28" style={{ background: "linear-gradient(180deg, #F8F5EF 0%, #FFFFFF 100%)" }}>
      {/* soft brush strokes */}
      <div className="pointer-events-none absolute -left-24 top-20 h-40 w-96 -rotate-6 rounded-full opacity-40" style={{ background: "#D9C196" }} aria-hidden />
      <div className="pointer-events-none absolute -right-24 bottom-32 h-36 w-96 rotate-6 rounded-full opacity-25" style={{ background: "#C5A46D" }} aria-hidden />

      <div className="container-x relative">
        {/* Header */}
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Reveal>
              <p className="text-3xl" style={{ ...hand, color: PINK }}>Better learning, brighter future</p>
              <h2 className="mt-2 text-5xl font-semibold leading-[1.02] sm:text-6xl lg:text-7xl" style={{ ...serif, color: NAVY }}>
                Admissions open for <span className="italic" style={{ color: GOLD }}>2027</span>
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
                Edexcel &amp; Cambridge classes from Grade 1 to O/L — IGCSE, GCSE, Checkpoint and SAT. Online and
                in small groups, for local and international students.
              </p>
            </Reveal>
          </div>
          <Reveal className="lg:col-span-4 lg:text-right">
            <span className="inline-block -rotate-3 rounded-2xl px-6 py-3 text-4xl font-bold shadow-lg" style={{ ...hand, background: "#C5A46D", color: NAVY }}>
              Admission FREE!
            </span>
          </Reveal>
        </div>

        {/* Highlights */}
        <Stagger className="mt-10 flex flex-wrap gap-2.5">
          {HIGHLIGHTS.map((h) => (
            <StaggerItem key={h}>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm" style={{ color: NAVY }}>
                <BadgeCheck className="h-4 w-4" style={{ color: "#10243D" }} /> {h}
              </span>
            </StaggerItem>
          ))}
        </Stagger>

        {/* Teacher + programmes */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="relative h-full overflow-hidden rounded-[28px] text-white shadow-[0_30px_60px_-25px_rgba(10,31,92,0.6)]" style={{ background: `linear-gradient(160deg, ${NAVY}, #78283B)` }}>
              <div className="grid grid-cols-1 sm:grid-cols-5">
                <div className="relative min-h-[360px] sm:col-span-2 sm:min-h-[320px]">
                  <Image src="/charleston/teacher-thirisha.webp" alt="Thirisha Wickramasinghe" fill sizes="220px" className="object-cover object-top" />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-3 sm:p-7">
                  <div>
                    <p className="text-2xl" style={{ ...hand, color: "#C5A46D" }}>Meet your teacher</p>
                    <h3 className="mt-1 text-3xl font-semibold leading-tight" style={serif}>Thirisha Wickramasinghe</h3>
                    <p className="mt-2 text-xs text-white/70">IGCSE Biology &amp; Maths · Grade 1 – 10 · Edexcel &amp; Cambridge</p>
                  </div>
                  <ul className="mt-5 space-y-2 text-[13px] text-white/90">
                    {["Diploma in Teaching", "Diploma in Early Childhood Education", "Bachelor's Degree in Biology", "IGCSE Teacher Training Certificate"].map((q) => (
                      <li key={q} className="flex items-start gap-2">
                        <BookOpenCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C5A46D]" /> {q}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 px-6 py-4">
                <span className="text-xl" style={hand}>Because every child deserves the right guidance…</span>
                <a href={wa} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#25D366] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-white transition hover:brightness-110">
                  Enrol now
                </a>
              </div>
            </div>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PROGRAMMES.map((p) => {
              const Icon = p.icon;
              return (
                <StaggerItem key={p.title}>
                  <div className="group h-full rounded-[24px] bg-white p-6 shadow-[0_18px_40px_-24px_rgba(10,31,92,0.45)] transition-transform duration-500 hover:-translate-y-1.5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-500 group-hover:rotate-6" style={{ background: p.color }}>
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-2xl font-semibold leading-tight" style={{ ...serif, color: NAVY }}>{p.title}</h3>
                    <p className="text-lg" style={{ ...hand, color: p.color }}>{p.sub}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.items.map((it) => (
                        <span key={it} className="rounded-full px-3 py-1 text-xs font-medium" style={{ background: `${p.color}14`, color: p.color }}>{it}</span>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>

        {/* Trust strip */}
        <Reveal className="mt-6">
          <div className="flex flex-col items-center justify-between gap-4 rounded-[24px] px-6 py-5 text-white sm:flex-row" style={{ background: `linear-gradient(90deg, ${NAVY}, #78283B)` }}>
            <p className="flex items-center gap-3 text-sm font-medium">
              <Globe2 className="h-5 w-5 text-[#C5A46D]" /> Trusted by A* / A–9 achievers in Saudi Arabia, UAE, United Kingdom &amp; Sri Lanka
            </p>
            <p className="flex items-center gap-3 text-sm font-medium">
              <Users className="h-5 w-5 text-[#C5A46D]" /> Female teacher from a leading international school, Colombo
            </p>
          </div>
        </Reveal>

        {/* Posters */}
        <div className="mt-20 flex items-end justify-between gap-4">
          <Reveal>
            <p className="text-3xl" style={{ ...hand, color: PINK }}>Class notices</p>
            <h3 className="text-4xl font-semibold" style={{ ...serif, color: NAVY }}>Latest flyers</h3>
          </Reveal>
          <Reveal>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="hidden rounded-full px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] text-white sm:inline-block" style={{ background: NAVY }}>
              WhatsApp +94 76 006 9669
            </a>
          </Reveal>
        </div>
        <Stagger className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {POSTERS.map((p, i) => (
            <StaggerItem key={p.src}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className={`group relative block w-full overflow-hidden rounded-[20px] bg-white p-2 shadow-[0_20px_40px_-22px_rgba(10,31,92,0.55)] transition-all duration-500 hover:-translate-y-2 hover:rotate-0 ${i % 2 ? "rotate-1" : "-rotate-1"}`}
                aria-label={`Open flyer: ${p.alt}`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[14px]">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
                </div>
              </button>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.div
              className="relative h-[85vh] w-full max-w-xl"
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={POSTERS[open].src} alt={POSTERS[open].alt} fill sizes="600px" className="object-contain" />
              <button type="button" onClick={() => setOpen(null)} aria-label="Close" className="absolute -right-2 -top-2 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg">
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
