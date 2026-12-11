/** Original decorative footer artwork: flowing blue/orange ribbons over a connected skyline. */
export function FooterArt() {
  // deterministic pseudo-random skyline
  const rnd = (n: number) => {
    const x = Math.sin(n * 12.9898) * 43758.5453;
    return x - Math.floor(x);
  };
  const build = (seed: number, minH: number, maxH: number, minW: number, maxW: number) => {
    const out: [number, number, number][] = [];
    let x = -10;
    let n = seed;
    while (x < 1450) {
      const w = minW + rnd(n++) * (maxW - minW);
      const h = minH + rnd(n++) * (maxH - minH);
      out.push([x, w, h]);
      x += w + 4 + rnd(n++) * 10;
    }
    return out;
  };
  const far = build(7, 90, 210, 26, 60);
  const near = build(31, 50, 170, 30, 70);
  return (
    <svg viewBox="0 0 1440 460" preserveAspectRatio="xMidYMax slice" className="block h-[260px] w-full sm:h-[360px] lg:h-[440px]" aria-hidden>
      <defs>
        <linearGradient id="fa-blue" x1="0" x2="1">
          <stop offset="0" stopColor="#071D49" />
          <stop offset="0.55" stopColor="#0057B8" />
          <stop offset="1" stopColor="#3A86D9" />
        </linearGradient>
        <linearGradient id="fa-orange" x1="0" x2="1">
          <stop offset="0" stopColor="#FFAB40" />
          <stop offset="0.5" stopColor="#FF7900" />
          <stop offset="1" stopColor="#C25A00" />
        </linearGradient>
        <linearGradient id="fa-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A2A66" stopOpacity="0.55" />
          <stop offset="1" stopColor="#071D49" />
        </linearGradient>
        <linearGradient id="fa-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F2F6FC" stopOpacity="1" />
          <stop offset="0.45" stopColor="#F2F6FC" stopOpacity="0" />
        </linearGradient>
        <pattern id="fa-win" width="10" height="14" patternUnits="userSpaceOnUse">
          <rect x="3" y="4" width="3" height="5" fill="#FFAB40" opacity="0.55" />
        </pattern>
      </defs>

      {/* sky ribbons */}
      <path d="M0 230 C 240 140, 420 300, 700 200 S 1160 110, 1440 210 L1440 460 L0 460 Z" fill="url(#fa-blue)" opacity="0.08" />
      <path d="M-20 200 C 300 90, 520 290, 820 180 S 1260 110, 1460 190" fill="none" stroke="url(#fa-orange)" strokeWidth="3" opacity="0.85" />
      <path d="M-20 228 C 320 128, 540 318, 840 218 S 1280 148, 1460 228" fill="none" stroke="url(#fa-blue)" strokeWidth="2" opacity="0.6" />

      {/* far skyline (lighter, for depth) */}
      <g opacity="0.35">
        {far.map(([x, w, h], i) => (
          <rect key={i} x={x} y={460 - h} width={w} height={h} rx="2" fill="#0057B8" />
        ))}
      </g>
      {/* near skyline */}
      <g>
        {near.map(([x, w, h], i) => (
          <g key={i}>
            <rect x={x} y={460 - h} width={w} height={h} rx="2" fill="url(#fa-sky)" />
            <rect x={x} y={460 - h} width={w} height={h} fill="url(#fa-win)" opacity={i % 3 === 0 ? 0.8 : 0.35} />
            {i % 4 === 1 && <rect x={x + w / 2 - 1} y={460 - h - 16} width="2" height="16" fill="#0A2A66" />}
          </g>
        ))}
      </g>

      {/* connection arcs between hubs */}
      <g fill="none" strokeDasharray="4 7" strokeWidth="1.6">
        <path d="M200 200 Q 520 40 830 100" stroke="#FF7900" opacity="0.8" />
        <path d="M830 100 Q 1060 10 1290 310" stroke="#3A86D9" opacity="0.8" />
        <path d="M318 160 Q 700 -10 1115 150" stroke="#FFAB40" opacity="0.6" />
      </g>
      {[[200, 200], [830, 100], [1290, 310], [318, 160], [1115, 150]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="10" fill={i % 2 ? "#3A86D9" : "#FF7900"} opacity="0.25" />
          <circle cx={x} cy={y} r="4" fill={i % 2 ? "#3A86D9" : "#FF7900"} />
        </g>
      ))}

      {/* plane */}
      <path d="M1000 60 l26 6 l10 -10 l4 2 l-6 12 l18 4 l-2 4 l-18 -2 l-6 12 l-4 0 l2 -14 l-24 -6 z" fill="#071D49" opacity="0.8" />

      {/* fade into the white footer above */}
      <rect x="0" y="0" width="1440" height="460" fill="url(#fa-fade)" />
    </svg>
  );
}
