"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import { Globe2, ArrowRight } from "lucide-react";
import { COMPANY, GlobalLocation } from "@/config/company";

export function GlobalPresenceMap() {
  const [selected, setSelected] = useState<GlobalLocation>(COMPANY.locations[0]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const { landPaths, projectedLocations, arcs } = useMemo(() => {
    const projection = geoNaturalEarth1().scale(175).translate([460, 260]);
    const pathGenerator = geoPath().projection(projection);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const countries = feature(worldAtlas as any, (worldAtlas as any).objects.countries) as any;
    const paths: string[] = countries.features.map(
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (f: any) => pathGenerator(f) || ""
    );

    const pts = COMPANY.locations.map((loc) => {
      const xy = projection(loc.coordinates) || [0, 0];
      return { ...loc, x: xy[0], y: xy[1] };
    });

    const colombo = pts[0];
    const curves = pts.slice(1).map((target) => {
      const mx = (colombo.x + target.x) / 2;
      const my = Math.min(colombo.y, target.y) - 42;
      return {
        id: `${colombo.id}-${target.id}`,
        d: `M ${colombo.x} ${colombo.y} Q ${mx} ${my} ${target.x} ${target.y}`,
      };
    });

    return { landPaths: paths, projectedLocations: pts, arcs: curves };
  }, []);

  return (
    <section className="bg-navy py-24 text-white lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold">
                Global Presence
              </span>
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-5xl">
              Connecting Sri Lanka with International Markets.
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start rounded-full border border-gold bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-gold-light lg:self-auto"
          >
            International Enquiries
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Vector World Map */}
          <div className="rounded-3xl border border-white/10 bg-navy-dark/70 p-4 sm:p-6 lg:col-span-8">
            <svg
              viewBox="0 0 920 460"
              className="h-auto w-full"
              role="img"
              aria-label="Interactive global presence map showing Colombo, London, UAE, and Toronto"
            >
              <g>
                {landPaths.map((d, i) => (
                  <path
                    key={i}
                    d={d}
                    fill="#112E54"
                    stroke="#1D4476"
                    strokeWidth="0.6"
                  />
                ))}
              </g>

              {/* Connection Arcs */}
              <g fill="none">
                {arcs.map((arc) => (
                  <path
                    key={arc.id}
                    d={arc.d}
                    stroke="#C9A961"
                    strokeWidth="1.4"
                    strokeDasharray="5 5"
                    opacity="0.7"
                  />
                ))}
              </g>

              {/* Interactive Markers */}
              {mounted &&
                projectedLocations.map((loc) => {
                  const isActive = selected.id === loc.id;
                  return (
                    <g
                      key={loc.id}
                      transform={`translate(${loc.x}, ${loc.y})`}
                      onClick={() => setSelected(loc)}
                      className="cursor-pointer"
                    >
                      <circle
                        r={isActive ? 14 : 9}
                        fill="#C9A961"
                        opacity={isActive ? 0.28 : 0.16}
                      />
                      <circle
                        r={isActive ? 6 : 4.5}
                        fill="#C9A961"
                        stroke="#071B35"
                        strokeWidth="1.5"
                      />
                      <text
                        y={-12}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="600"
                      >
                        {loc.city}
                      </text>
                    </g>
                  );
                })}
            </svg>
          </div>

          {/* Hub Selector Panel */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-4">
            <div className="space-y-3">
              {COMPANY.locations.map((loc) => {
                const isActive = selected.id === loc.id;
                return (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelected(loc)}
                    className={`w-full rounded-2xl border p-5 text-left transition-all ${
                      isActive
                        ? "border-gold bg-white/10"
                        : "border-white/10 bg-white/[0.03] hover:border-white/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-lg font-semibold text-white">
                        {loc.city}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-gold">
                        {loc.country}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-white/60">{loc.regionLabel}</p>
                    {isActive && (
                      <p className="mt-3 text-xs leading-relaxed text-white/80">
                        {loc.note}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-3 border border-white/10 bg-white/[0.03] p-4 text-xs text-white/70">
              <Globe2 className="h-5 w-5 shrink-0 text-gold" />
              <span>
                Exact regional office addresses will be published once confirmed by C.NET Holdings.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
