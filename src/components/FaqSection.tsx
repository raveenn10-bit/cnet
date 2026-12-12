import { Plus } from "lucide-react";
import { FAQS, faqLd } from "@/config/seo";
import { Reveal, SplitText } from "./motion";

/** Visible FAQ (answer-engine friendly) with matching FAQPage schema. */
export function FaqSection() {
  return (
    <section id="faq" className="bg-ivory py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd()) }} />
      <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label-idx text-champagne-dark">(06) Questions</p>
          <SplitText as="h2" className="mt-6 font-heading text-4xl font-semibold leading-[1.05] text-ink sm:text-5xl" text="Frequently asked questions" />
        </div>
        <div className="space-y-3 lg:col-span-8">
          {FAQS.map((f) => (
            <Reveal key={f.q}>
              <details className="group rounded-2xl bg-white p-6 shadow-[0_12px_30px_-20px_rgba(4,11,29,0.4)] open:shadow-[0_18px_40px_-20px_rgba(4,11,29,0.5)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-semibold text-ink">
                  <h3>{f.q}</h3>
                  <Plus className="h-5 w-5 shrink-0 text-champagne-dark transition-transform duration-300 group-open:rotate-45" />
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
