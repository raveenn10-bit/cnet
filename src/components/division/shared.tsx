import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getBusinessBySlug, type BusinessDivision } from "@/config/businesses";
import { DIVISION_CONTENT, type DivisionContent } from "@/config/divisionContent";
import { FadeIn, HeroLines } from "../motion";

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
}: {
  d: BusinessDivision;
  eyebrow: string;
  lines: React.ReactNode[];
  intro?: string;
  image?: string;
  full?: boolean;
  actions?: boolean;
}) {
  return (
    <section
      className={`grain relative flex items-end overflow-hidden pb-20 pt-40 text-white ${full ? "min-h-[100svh]" : "min-h-[76vh]"}`}
      style={{ backgroundColor: d.accentHex }}
    >
      <div className="absolute inset-0">
        <Image src={image ?? d.heroImage} alt="" fill priority sizes="100vw" className="kenburns object-cover" />
        <div className="absolute inset-0" style={{ background: `linear-gradient(15deg, ${d.accentHex} 6%, ${d.accentHex}B3 38%, ${d.accentHex}1A 100%)` }} />
      </div>
      <div className="orb pointer-events-none absolute right-[8%] top-[18%] h-72 w-72 rounded-full opacity-40" style={{ backgroundColor: d.highlightHex }} />
      <div className="container-x relative">
        <FadeIn>
          <span
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] backdrop-blur-md"
            style={{ color: d.highlightHex }}
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full" style={{ backgroundColor: d.highlightHex }} />
            {eyebrow}
          </span>
        </FadeIn>
        <HeroLines lines={lines} className={`display mt-7 max-w-6xl ${full ? "text-[3.3rem] sm:text-8xl lg:text-[8.4rem]" : "text-5xl sm:text-7xl lg:text-[6rem]"}`} />
        {intro && (
          <FadeIn delay={0.75}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">{intro}</p>
          </FadeIn>
        )}
        {actions && (
          <FadeIn delay={0.95} className="mt-9 flex flex-wrap gap-3">
            <Link
              href={`${d.internalPath}/services`}
              className="inline-flex min-h-[50px] cursor-pointer items-center gap-2 rounded-full px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5"
              style={{ backgroundColor: d.highlightHex, color: d.onHighlightHex }}
            >
              Our Services <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link href={`${d.internalPath}/contact`} className="btn-ghost">
              Get in Touch
            </Link>
          </FadeIn>
        )}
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
