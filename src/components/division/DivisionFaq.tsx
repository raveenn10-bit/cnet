import { Plus } from "lucide-react";
import type { BusinessDivision } from "@/config/businesses";
import { DIVISION_FAQS } from "@/config/divisionFaqs";
import { Eyebrow, Reveal, SplitText } from "@/components/motion";

export function DivisionFaq({ d }: { d: BusinessDivision }) {
  const faqs = DIVISION_FAQS[d.slug];
  if (!faqs?.length) return null;
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <section id="faq" className="py-28" style={{ backgroundColor: d.surfaceTint }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Questions</Eyebrow>
          <SplitText as="h2" className="mt-6 font-heading text-4xl font-medium leading-[1.05] sm:text-5xl" text="Frequently asked questions" />
        </div>
        <div className="space-y-3 lg:col-span-8">
          {faqs.map((f) => (
            <Reveal key={f.q}>
              <details className="group rounded-2xl bg-white p-6 shadow-[0_12px_30px_-20px_rgba(4,11,29,0.4)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold" style={{ color: d.accentHex }}>
                  <h3>{f.q}</h3>
                  <Plus className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-45" />
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
