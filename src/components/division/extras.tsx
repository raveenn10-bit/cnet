import Image from "next/image";
import { grad, hl } from "@/config/palette";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, Eye, Globe2, HeartHandshake, MessageCircle, Quote, Target } from "lucide-react";
import { BlobPortrait } from "../BlobPortrait";
import { BookCarousel } from "./BookCarousel";
import type { BusinessDivision } from "@/config/businesses";
import { divisionWhatsAppUrl } from "@/config/businesses";
import type { DivisionContent } from "@/config/divisionContent";
import { COMPANY } from "@/config/company";
import { Eyebrow, ImageReveal, Reveal, SplitText, Stagger, StaggerItem } from "../motion";

/** Founder / lead practitioner profile (Future Mind). */
export function FounderSection({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  const f = c.founder;
  if (!f) return null;
  return (
    <section className="py-28">
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <BlobPortrait
            src={f.image}
            alt={f.name}
            blobFront={`linear-gradient(135deg, ${d.hlTo}, ${d.hlFrom})`}
            blobBack={`linear-gradient(135deg, ${d.gradFrom}, ${d.gradTo})`}
            accent={d.gradFrom}
            stats={[
              { icon: Globe2, value: "4", label: "Countries served" },
              { icon: HeartHandshake, value: "1:1", label: "Private sessions" },
            ]}
          />
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>Meet the Founder</Eyebrow>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-[2.4rem] sm:text-6xl" text={f.name} />
          <Reveal delay={0.1}>
            <div className="mt-5 flex flex-wrap gap-2">
              {f.roles.map((r) => (
                <span key={r} className="rounded-full px-3 py-1.5 text-[11px] font-semibold" style={{ backgroundColor: `${d.accentHex}14`, color: d.accentHex }}>
                  {r}
                </span>
              ))}
            </div>
            {f.bio.map((b) => (
              <p key={b} className="mt-5 text-base leading-relaxed text-slate-600">{b}</p>
            ))}
            <p className="mt-7 text-sm font-semibold" style={{ color: d.accentHex }}>His mission is to help you:</p>
            <ul className="mt-3 space-y-2">
              {f.missionPoints.map((m) => (
                <li key={m} className="flex items-start gap-3 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: d.accentHex }} /> {m}
                </li>
              ))}
            </ul>
            {f.serving && <p className="mt-6 text-xs leading-relaxed text-slate-500">{f.serving}</p>}
          </Reveal>
        </div>
      </div>

      {f.supportFor && (
        <div className="container-x mt-24">
          <Reveal>
            <p className="text-center text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: d.accentHex }}>We offer support for</p>
          </Reveal>
          <Stagger className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
            {f.supportFor.map((s) => (
              <StaggerItem key={s}>
                <div className="flex h-full items-center justify-center rounded-2xl bg-white p-5 text-center text-sm font-semibold shadow-editorial" style={{ color: d.accentHex }}>
                  {s}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      )}
    </section>
  );
}

export function BenefitsSection({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  if (!c.benefits) return null;
  return (
    <section className="py-24 text-white" style={grad(d)}>
      <div className="container-x grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div>
          <div style={{ ["--eyebrow" as string]: d.highlightHex }}>
            <Eyebrow>Benefits You Can Expect</Eyebrow>
          </div>
          {c.quote && (
            <Reveal className="mt-8">
              <Quote className="h-10 w-10" style={{ color: d.highlightHex }} />
              <p className="mt-4 font-heading text-4xl italic leading-tight sm:text-5xl">{c.quote}</p>
            </Reveal>
          )}
        </div>
        <Stagger className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {c.benefits.map((b) => (
            <StaggerItem key={b}>
              <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={hl(d)}>
                  <Check className="h-4 w-4" />
                </span>
                <span className="text-sm font-medium">{b}</span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export function VisionMission({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  if (!c.vision && !c.mission) return null;
  return (
    <section className="pb-28">
      <Stagger className="container-x grid grid-cols-1 gap-5 md:grid-cols-2">
        {c.vision && (
          <StaggerItem>
            <div className="h-full rounded-2xl p-9 text-white" style={grad(d)}>
              <Eye className="h-7 w-7" style={{ color: d.highlightHex }} />
              <h3 className="mt-6 font-heading text-3xl font-semibold">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-white/80">{c.vision}</p>
            </div>
          </StaggerItem>
        )}
        {c.mission && (
          <StaggerItem>
            <div className="h-full rounded-2xl bg-white p-9 shadow-editorial">
              <Target className="h-7 w-7" style={{ color: d.accentHex }} />
              <h3 className="mt-6 font-heading text-3xl font-semibold" style={{ color: d.accentHex }}>Our Mission</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{c.mission}</p>
            </div>
          </StaggerItem>
        )}
      </Stagger>
    </section>
  );
}

/** Charleston Book Store — auto-scrolling 3D shelf. */
export function BooksSection({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  if (!c.books || c.books.length === 0) return null;
  const msg = "Hello Charleston British Campus, I would like to order / know the price of your books.";
  return (
    <section id="books" className="py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Charleston Book Store</Eyebrow>
            <SplitText as="h2" className="mt-6 max-w-3xl font-heading text-5xl font-medium leading-[1] sm:text-6xl" text="Study books & past papers" />
          </div>
          <Reveal className="max-w-sm text-sm leading-relaxed text-slate-600">
            IGCSE &amp; GCSE topical question books, past papers books, and Primary &amp; Secondary Checkpoint English,
            Science and Maths module books. Hover a book to see details.
          </Reveal>
        </div>
        <Reveal className="mt-12">
          <BookCarousel books={c.books} accent={d.accentHex} highlight={d.highlightHex} />
        </Reveal>
        <Reveal className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={divisionWhatsAppUrl(d, msg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5"
            style={hl(d)}
          >
            <MessageCircle className="h-4 w-4" /> Order on WhatsApp
          </a>
          <Link href={`${d.internalPath}/contact`} className="text-sm font-semibold underline-offset-4 hover:underline" style={{ color: d.accentHex }}>
            Contact the campus →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Sub-brands of a division (Charleston: Online School, Academy, Book Store). */
export function UnitsSection({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  if (!c.units) return null;
  return (
    <section className="pb-28">
      <div className="container-x">
        <Eyebrow>{`The ${c.shortName} Family`}</Eyebrow>
        <SplitText as="h2" className="mt-6 max-w-3xl font-heading text-5xl font-medium leading-[1] sm:text-6xl" text="Three ways to learn with us" />
        <Stagger className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {c.units.map((u, i) => (
            <StaggerItem key={u.name}>
              <div id={u.anchor} className="group relative h-full overflow-hidden rounded-[24px] bg-white p-8 shadow-editorial transition-transform duration-500 hover:-translate-y-2">
                <div className="absolute inset-x-0 top-0 h-1.5" style={grad(d, 90)} />
                <span className="font-heading text-5xl" style={{ color: `${d.accentHex}33` }}>0{i + 1}</span>
                <h3 className="mt-4 font-heading text-3xl font-semibold leading-tight" style={{ color: d.accentHex }}>{u.name}</h3>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">{u.tagline}</p>
                <ul className="mt-6 space-y-2.5">
                  {u.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-sm text-slate-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0" style={{ color: d.highlightHex }} /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Full horizontal logo on a white card. */
export function BrandLogoCard({ d, className = "" }: { d: BusinessDivision; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl bg-white p-3 shadow-editorial ${className}`}>
      <Image src={d.brandLogo} alt={`${d.name} logo`} width={640} height={427} className="h-auto w-full" />
    </div>
  );
}
