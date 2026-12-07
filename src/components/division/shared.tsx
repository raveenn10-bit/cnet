import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getBusinessBySlug, type BusinessDivision } from "@/config/businesses";
import { DIVISION_CONTENT, type DivisionContent } from "@/config/divisionContent";
import { FadeIn, HeroLines } from "../motion";
import { LoopVideo } from "../LoopVideo";
import { LetterboxMedia } from "./LetterboxMedia";

export async function loadDivision(
  params: Promise<{ slug: string }>
): Promise<{ d: BusinessDivision; c: DivisionContent }> {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) notFound();
  return { d, c: DIVISION_CONTENT[d.slug] };
}

export function DivisionHero({
  d,
  eyebrow,
  lines,
  intro,
  image,
  full = false,
  actions = true,
  index,
}: {
  d: BusinessDivision;
  eyebrow: string;
  lines: React.ReactNode[];
  intro?: string;
  image?: string;
  full?: boolean;
  actions?: boolean;
  index?: string;
}) {
  return (
    <section
      className={`relative flex items-end overflow-hidden pb-14 pt-36 text-white sm:pb-16 ${full ? "min-h-[100svh]" : "min-h-[82vh]"}`}
      style={{ backgroundColor: d.accentHex }}
    >
      <LetterboxMedia>
        <Image src={image ?? d.heroImage} alt="" fill priority sizes="100vw" className="kenburns object-cover" />
        {full && d.coverVideo && <LoopVideo id={d.coverVideo} />}
        <div className="absolute inset-0" style={{ background: `linear-gradient(20deg, ${d.accentHex} 8%, ${d.accentHex}D9 35%, ${d.accentHex}40 75%, ${d.accentHex}26 100%)` }} />
        <div className="vignette absolute inset-0" />
      </LetterboxMedia>
      <div className="orb pointer-events-none absolute right-[6%] top-[16%] h-80 w-80 rounded-full opacity-30" style={{ backgroundColor: d.highlightHex }} />

      <div className="container-x relative w-full">
        <FadeIn delay={0.5}>
          <span className="label-idx flex items-center gap-4" style={{ color: d.highlightHex }}>
            {index && <span>({index})</span>}
            <span className="h-px w-12" style={{ backgroundColor: d.highlightHex }} />
            <span className="text-white/80">{eyebrow}</span>
          </span>
        </FadeIn>
        <HeroLines
          lines={lines}
          className={`mt-7 max-w-6xl font-heading font-medium leading-[0.96] tracking-[-0.02em] ${full ? "text-[3.1rem] sm:text-8xl lg:text-[8rem]" : "text-5xl sm:text-7xl lg:text-[6.2rem]"}`}
        />
        <div className="mt-10 flex flex-col justify-between gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-end">
          {intro && (
            <FadeIn delay={0.85}>
              <p className="max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{intro}</p>
            </FadeIn>
          )}
          {actions ? (
            <FadeIn delay={1} className="flex flex-wrap gap-3">
              <Link
                href={`${d.internalPath}/services`}
                className="inline-flex min-h-[54px] cursor-pointer items-center gap-3 px-7 text-[11px] font-bold uppercase tracking-[0.24em] transition-all duration-300 hover:gap-5"
                style={{ backgroundColor: d.highlightHex, color: d.onHighlightHex }}
              >
                Our Services <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href={`${d.internalPath}/contact`} className="cta-outline">
                Get in Touch
              </Link>
            </FadeIn>
          ) : (
            <FadeIn delay={1} className="label-idx hidden text-white/45 lg:block">
              {d.name}
            </FadeIn>
          )}
        </div>
      </div>
    </section>
  );
}

export function Accent({ children, d }: { children: React.ReactNode; d: BusinessDivision }) {
  return (
    <span className="italic" style={{ color: d.highlightHex }}>
      {children}
    </span>
  );
}
