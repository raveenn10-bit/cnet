import Image from "next/image";
import { FadeIn, HeroLines } from "./motion";

export function PageHero({
  eyebrow,
  title,
  lines,
  intro,
  image,
  accent,
  overlay = "from-navy-dark/95 via-navy/80 to-navy/40",
}: {
  eyebrow: string;
  title?: string;
  lines?: React.ReactNode[];
  intro?: string;
  image: string;
  accent?: string;
  overlay?: string;
}) {
  return (
    <section className="grain relative flex min-h-[78vh] items-end overflow-hidden bg-navy-dark pb-20 pt-40 text-white">
      <div className="absolute inset-0">
        <Image src={image} alt="" fill priority sizes="100vw" className="kenburns object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-tr ${overlay}`} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/40 to-transparent" />
      </div>
      <div className="logo-aurora pointer-events-none absolute -right-[15%] top-[10%] h-[70vmin] w-[70vmin] rounded-full mix-blend-screen" />
      <div className="container-x relative">
        <FadeIn>
          <span className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.32em]">
            <span className="bg-logo h-[2px] w-10 rounded-full" style={accent ? { background: accent } : undefined} />
            <span className={accent ? "" : "text-logo"} style={accent ? { color: accent } : undefined}>{eyebrow}</span>
          </span>
        </FadeIn>
        <HeroLines
          lines={lines ?? [title ?? ""]}
          className="display mt-6 max-w-5xl text-5xl sm:text-7xl lg:text-[6.2rem]"
        />
        {intro && (
          <FadeIn delay={0.7}>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>
          </FadeIn>
        )}
      </div>
    </section>
  );
}
