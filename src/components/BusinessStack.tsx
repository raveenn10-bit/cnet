import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { Reveal } from "./motion";

/** Sticky stacking business cards — each card pins and the next slides over it. */
export function BusinessStack() {
  return (
    <div className="relative">
      {BUSINESS_DIVISIONS.map((b, i) => (
        <div
          key={b.slug}
          className="sticky pb-8"
          style={{ top: `${96 + i * 22}px` }}
        >
          <article
            className="group relative grid min-h-[70vh] overflow-hidden rounded-[2rem] text-white shadow-[0_40px_80px_-30px_rgba(4,17,36,0.55)] lg:grid-cols-2"
            style={{ backgroundColor: b.accentHex }}
          >
            <div className="relative order-2 flex flex-col justify-between gap-10 p-8 sm:p-12 lg:order-1">
              <div>
                <div className="flex items-center gap-4">
                  <span
                    className="flex h-14 w-14 items-center justify-center rounded-2xl p-1.5 shadow-lg"
                    style={{ backgroundColor: b.logoBg }}
                  >
                    <Image src={b.logoPath} alt={`${b.name} logo`} width={48} height={48} className="h-full w-full object-contain" />
                  </span>
                  <span className="font-heading text-6xl font-light text-white/25">{b.number}</span>
                </div>
                <Reveal>
                  <p
                    className="mt-8 text-[11px] font-semibold uppercase tracking-[0.3em]"
                    style={{ color: b.highlightHex }}
                  >
                    {b.industry}
                  </p>
                  <h3 className="brand-name display mt-3 text-4xl sm:text-5xl lg:text-6xl">{b.name}</h3>
                  <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">{b.overview}</p>
                </Reveal>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {b.services.slice(0, 5).map((s) => (
                    <li key={s} className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-[11px] text-white/80">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href={getBusinessHref(b)}
                className="inline-flex min-h-[52px] w-fit cursor-pointer items-center gap-3 rounded-full px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 hover:-translate-y-0.5 hover:gap-5"
                style={{ backgroundColor: b.highlightHex, color: b.onHighlightHex }}
              >
                Explore {b.name.replace("C.NET ", "")}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="relative order-1 min-h-[280px] overflow-hidden lg:order-2">
              <Image
                src={b.coverImage}
                alt={b.coverAlt}
                fill
                sizes="(min-width:1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-110"
              />
              <div
                className="absolute inset-0 hidden lg:block"
                style={{ backgroundImage: `linear-gradient(90deg, ${b.accentHex} 0%, transparent 35%)` }}
              />
              <div
                className="absolute inset-0 lg:hidden"
                style={{ backgroundImage: `linear-gradient(0deg, ${b.accentHex} 0%, transparent 45%)` }}
              />
            </div>
          </article>
        </div>
      ))}
    </div>
  );
}
