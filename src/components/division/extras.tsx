import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Check, Eye, MessageCircle, Quote, Target } from "lucide-react";
import type { BusinessDivision } from "@/config/businesses";
import type { DivisionContent } from "@/config/divisionContent";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { Eyebrow, ImageReveal, Reveal, SplitText, Stagger, StaggerItem } from "../motion";

/** Founder / lead practitioner profile (Future Mind). */
export function FounderSection({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  const f = c.founder;
  if (!f) return null;
  return (
    <section className="py-28">
      <div className="container-x grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <ImageReveal radius={0} className="relative aspect-[7/8] overflow-hidden rounded-none shadow-editorial">
            <Image src={f.image} alt={`${f.name}`} fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-top" />
          </ImageReveal>
          <div className="absolute -bottom-6 -right-2 rounded-2xl px-5 py-3 text-white shadow-editorial sm:-right-6" style={{ backgroundColor: d.accentHex }}>
            <p className="text-[10px] uppercase tracking-[0.24em] text-white/70">Book a session</p>
            <a href={buildWhatsAppUrl(d.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="font-semibold">
              {COMPANY.whatsappDisplay}
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <Eyebrow>Meet the Founder</Eyebrow>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-5xl sm:text-6xl" text={f.name} />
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
    <section className="py-24 text-white" style={{ backgroundColor: d.accentHex }}>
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
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: d.highlightHex, color: d.onHighlightHex }}>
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
            <div className="h-full rounded-sm p-9 text-white" style={{ backgroundColor: d.accentHex }}>
              <Eye className="h-7 w-7" style={{ color: d.highlightHex }} />
              <h3 className="mt-6 font-heading text-3xl font-semibold">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-white/80">{c.vision}</p>
            </div>
          </StaggerItem>
        )}
        {c.mission && (
          <StaggerItem>
            <div className="h-full rounded-sm bg-white p-9 shadow-editorial">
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

/** Books by Dr. Chaan Wickramasinghe, sold through the campus. */
export function BooksSection({ d, c }: { d: BusinessDivision; c: DivisionContent }) {
  if (!c.books) return null;
  const msg = "Hello Charleston British Campus, I would like to know about the books by Dr. Chaan Wickramasinghe (titles, prices and how to order).";
  return (
    <section id="books" className="py-28">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Eyebrow>Campus Bookshop</Eyebrow>
            <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 max-w-3xl text-5xl sm:text-6xl" text="Books by Dr. Chaan Wickramasinghe" />
          </div>
          <Reveal>
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Learning resources and books written by our founder are available to purchase through the campus.
            </p>
          </Reveal>
        </div>

        {c.books.length > 0 ? (
          <Stagger className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {c.books.map((b) => (
              <StaggerItem key={b.title}>
                <article className="group">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-editorial transition-transform duration-500 [transform:perspective(900px)_rotateY(-8deg)] group-hover:[transform:perspective(900px)_rotateY(0deg)_translateY(-6px)]" style={{ backgroundColor: d.accentHex }}>
                    {b.cover ? (
                      <Image src={b.cover} alt={b.title} fill sizes="25vw" className="object-cover" />
                    ) : (
                      <div className="flex h-full flex-col justify-between p-5 text-white">
                        <BookOpen className="h-8 w-8" style={{ color: d.highlightHex }} />
                        <p className="font-heading text-2xl leading-tight">{b.title}</p>
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 font-semibold" style={{ color: d.accentHex }}>{b.title}</h3>
                  {b.subtitle && <p className="text-sm text-slate-500">{b.subtitle}</p>}
                  {b.price && <p className="mt-1 text-sm font-semibold text-slate-800">{b.price}</p>}
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <Reveal className="mt-14">
            <div className="grid grid-cols-1 items-center gap-10 overflow-hidden rounded-none p-8 text-white sm:p-12 lg:grid-cols-12" style={{ backgroundColor: d.accentHex }}>
              <div className="flex justify-center gap-4 lg:col-span-5" aria-hidden>
                {[0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="flex h-48 w-32 flex-col justify-between rounded-r-xl rounded-l-sm border-l-4 p-4 shadow-2xl sm:h-56 sm:w-36"
                    style={{
                      backgroundColor: i === 1 ? d.highlightHex : "#ffffff",
                      borderColor: i === 1 ? d.onHighlightHex : d.highlightHex,
                      color: d.accentHex,
                      transform: `perspective(800px) rotateY(${(i - 1) * -14}deg) translateY(${i === 1 ? -10 : 0}px)`,
                    }}
                  >
                    <BookOpen className="h-6 w-6" />
                    <span className="font-heading text-lg font-semibold leading-tight">Dr. Chaan Wickramasinghe</span>
                  </div>
                ))}
              </div>
              <div className="lg:col-span-7">
                <p className="font-heading text-3xl sm:text-4xl">Available at Charleston British Campus</p>
                <p className="mt-4 text-white/75">
                  Ask our team for the current titles, prices and how to order — in person at the campus or via WhatsApp.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] items-center gap-2 px-7 text-xs font-semibold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: d.highlightHex, color: d.onHighlightHex }}
                  >
                    <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
                  </a>
                  <Link href={`${d.internalPath}/contact`} className="cta-outline">
                    Contact Campus <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        )}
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
