import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { GlobalPresenceMap } from "@/components/GlobalPresenceMap";
import { COMPANY } from "@/config/company";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, SplitText, Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Global Presence",
  description: "International presence of C.NET HOLDINGS (PVT) LTD. across Colombo, London, UAE and Toronto.",
  alternates: { canonical: "/global-presence" },
};

export default function GlobalPresencePage() {
  return (
    <>
      <PageHero
        index="04"
        eyebrow="Global Presence"
        lines={["From Colombo", <span key="g" className="italic text-gold-gradient">to the world.</span>]}
        intro="Four international hubs connecting students, clients, travellers and partners across South Asia, Europe, the Middle East and North America."
        image="/images/global-connectivity.webp"
      />

      <GlobalPresenceMap />

      <section className="bg-ivory py-28">
        <div className="container-x">
          <Eyebrow>International Hubs</Eyebrow>
          <SplitText as="h2" className="mt-6 font-heading font-medium leading-[1] text-5xl text-navy sm:text-6xl" text="Where you'll find us." />
          <Stagger className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {COMPANY.locations.map((loc, i) => (
              <StaggerItem key={loc.id}>
                <div className="group relative h-full overflow-hidden rounded-2xl border border-navy/10 bg-white p-7 transition-all duration-500 hover:-translate-y-2 hover:bg-navy hover:shadow-editorial">
                  <span className="font-heading text-6xl text-navy/10 transition-colors group-hover:text-white/10">0{i + 1}</span>
                  <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-gold-muted group-hover:text-gold">
                    {loc.regionLabel}
                  </p>
                  <h3 className="mt-2 flex items-center gap-2 font-heading text-3xl font-semibold text-navy group-hover:text-white">
                    <MapPin className="h-5 w-5 text-gold" /> {loc.city}
                  </h3>
                  <p className="text-xs font-medium text-slate-500 group-hover:text-white/60">{loc.country}</p>
                  <p className="mt-5 text-sm leading-relaxed text-slate-600 group-hover:text-white/75">{loc.note}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </>
  );
}
