import type { Metadata } from "next";
import Image from "next/image";
import { Info } from "lucide-react";
import { getBusinessBySlug } from "@/config/businesses";
import { Accent, DivisionHero, loadDivision } from "@/components/division/shared";
import { LoopVideo } from "@/components/LoopVideo";
import { HorizontalGallery } from "@/components/division/HorizontalGallery";
import { Eyebrow, ImageReveal, Parallax, Reveal, SplitText } from "@/components/motion";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) return {};
  return { title: { absolute: `Gallery | ${d.name}` }, description: `Photo gallery for ${d.name}.`, alternates: { canonical: `${d.internalPath}/gallery` } };
}

export default async function DivisionGallery({ params }: P) {
  const { d } = await loadDivision(params);
  const all: { src: string; alt: string; caption: string; video?: number }[] = [
    { src: d.coverImage, alt: d.coverAlt, caption: d.name, video: d.coverVideo },
    ...d.gallery,
    { src: d.heroImage, alt: d.coverAlt, caption: d.industry },
  ];
  const spans = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];

  return (
    <>
      <DivisionHero
        d={d}
        index="04"
        eyebrow="Gallery"
        lines={["Moments", <Accent key="g" d={d}>worth sharing.</Accent>]}
        intro="A visual look at our spaces, services and experiences."
        image={d.gallery[1].src}
        actions={false}
      />

      <section className="py-28">
        <div className="container-x">
          <Eyebrow>Visual Stories</Eyebrow>
          <SplitText as="h2" className="font-heading font-medium leading-[1] mt-6 text-5xl sm:text-6xl" text="See it for yourself." />
          <div className="mt-14 grid auto-rows-[280px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
            {all.map((g, i) => (
              <ImageReveal key={`${g.src}-${i}`} className={`group relative overflow-hidden rounded-[24px] ${spans[i] ?? "lg:col-span-4"}`}>
                <Parallax className="absolute inset-0" speed={0.08}>
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                  {g.video && <LoopVideo id={g.video} />}
                </Parallax>
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/0 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-3 p-6 text-white transition-transform duration-500 group-hover:translate-y-0">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em]" style={{ color: d.highlightHex }}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-1 font-heading text-2xl font-semibold">{g.caption}</p>
                </div>
              </ImageReveal>
            ))}
          </div>
        </div>
      </section>

      <HorizontalGallery accent={d.accentHex} title="Scroll the journey." images={d.gallery} />

      <section className="py-16">
        <Reveal className="container-x">
          <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" /> {d.complianceNote}
          </p>
        </Reveal>
      </section>
    </>
  );
}
