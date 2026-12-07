import type { Metadata } from "next";
import { grad, hl } from "@/config/palette";
import Image from "next/image";
import { Info } from "lucide-react";
import { getBusinessBySlug } from "@/config/businesses";
import { COMPANY } from "@/config/company";
import { BenefitsSection, BooksSection, FounderSection, VisionMission } from "@/components/division/extras";
import { Accent, DivisionHero, loadDivision } from "@/components/division/shared";
import { Eyebrow, ImageReveal, Parallax, Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) return {};
  return { title: { absolute: `About | ${d.name}` }, description: d.overview, alternates: { canonical: `${d.internalPath}/about` } };
}

export default async function DivisionAbout({ params }: P) {
  const { d, c } = await loadDivision(params);
  return (
    <>
      <DivisionHero
        d={d}
        index="02"
        eyebrow="About Us"
        lines={["Our story,", <Accent key="a" d={d}>our promise.</Accent>]}
        intro={d.overview}
        image={d.gallery[0].src}
        actions={false}
      />

      <section className="py-28">
        <div className="container-x grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div className="grid grid-cols-2 gap-4">
            <ImageReveal radius={24} className="relative mt-16 aspect-[3/4] overflow-hidden rounded-[24px]">
              <Parallax className="absolute inset-0" speed={0.15}>
                <Image src={d.gallery[1].src} alt={d.gallery[1].alt} fill sizes="25vw" className="object-cover" />
              </Parallax>
            </ImageReveal>
            <ImageReveal radius={24} className="relative aspect-[3/4] overflow-hidden rounded-[24px]">
              <Parallax className="absolute inset-0" speed={0.1}>
                <Image src={d.gallery[2].src} alt={d.gallery[2].alt} fill sizes="25vw" className="object-cover" />
              </Parallax>
            </ImageReveal>
          </div>
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-4xl sm:text-5xl" text={c.statement} stagger={0.035} />
            {c.story.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.1}>
                <p className="mt-6 text-base leading-relaxed text-slate-600">{p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VisionMission d={d} c={c} />
      <FounderSection d={d} c={c} />

      <section className="py-24 text-white" style={grad(d)}>
        <div className="container-x">
          <div style={{ ["--eyebrow" as string]: d.highlightHex }}>
            <Eyebrow>Our Values</Eyebrow>
          </div>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-5xl sm:text-6xl" text="What sets us apart." />
          <Stagger className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {c.pillars.map((p, i) => (
              <StaggerItem key={p.title} className="flex gap-6 border-t border-white/15 pt-6">
                <span className="font-heading text-4xl" style={{ color: d.highlightHex }}>0{i + 1}</span>
                <div>
                  <h3 className="font-heading text-2xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">{p.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-28">
        <div className="container-x">
          <Eyebrow>Our Approach</Eyebrow>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-5xl sm:text-6xl" text="A clear path, every time." />
          <div className="relative mt-16">
            <div className="absolute left-5 top-0 h-full w-px lg:left-0 lg:top-5 lg:h-px lg:w-full" style={{ backgroundColor: `${d.accentHex}33` }} />
            <Stagger className="grid grid-cols-1 gap-10 lg:grid-cols-4">
              {c.process.map((p, i) => (
                <StaggerItem key={p.title} className="relative pl-14 lg:pl-0 lg:pt-14">
                  <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full font-heading text-lg text-white" style={grad(d)}>
                    {i + 1}
                  </span>
                  <h3 className="font-heading text-3xl font-semibold" style={{ color: d.accentHex }}>{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-x">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-[24px] bg-white p-8 shadow-editorial sm:flex-row sm:items-center sm:p-10">
              <Image src={d.brandLogo} alt={`${d.name} logo`} width={240} height={160} className="h-24 w-auto rounded-xl bg-white object-contain" />
              <div className="flex-1">
                <p className="font-heading text-2xl font-semibold" style={{ color: d.accentHex }}>Part of {COMPANY.legalName}</p>
                <p className="mt-1 text-sm text-slate-600">
                  Backed by a diversified international group led by {COMPANY.ceo.name}, {COMPANY.ceo.title}.
                </p>
              </div>
            </div>
            <p className="mt-6 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {d.complianceNote}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
