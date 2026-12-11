import Image from "next/image";
import type { LucideIcon } from "lucide-react";

export type BlobStat = { icon: LucideIcon; value: string; label: string };

/** CJMaths-style portrait: organic blobs, dotted pattern and floating stat cards. */
export function BlobPortrait({
  src,
  alt,
  blobFront,
  blobBack,
  stats,
  accent = "#FF7900",
}: {
  src: string;
  alt: string;
  blobFront: string; // CSS background for the blob behind the photo
  blobBack: string; // CSS background for the offset blob
  stats: [BlobStat, BlobStat];
  accent?: string;
}) {
  const [s1, s2] = stats;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]">
      <div className="dots absolute -right-2 top-4 h-36 w-44 text-white/40" aria-hidden />
      <div className="dots absolute -left-2 bottom-2 h-24 w-40 text-white/40" aria-hidden />
      <div className="blob-b absolute -left-[6%] top-[30%] h-[62%] w-[62%]" style={{ background: blobBack }} aria-hidden />
      <div className="blob-a absolute inset-[8%] shadow-[0_40px_80px_-30px_rgba(4,11,29,0.6)]" style={{ background: blobFront }} aria-hidden />
      <div className="blob-a absolute inset-[11%] overflow-hidden">
        <Image src={src} alt={alt} fill sizes="(min-width:1024px) 480px, 90vw" className="object-cover object-top" />
      </div>

      {[s1, s2].map((s, i) => {
        const Icon = s.icon;
        return (
          <div
            key={s.label}
            className={`floaty absolute flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-14px_rgba(4,11,29,0.45)] ${
              i === 0 ? "left-0 top-[22%]" : "right-0 top-[4%]"
            }`}
            style={{ animationDelay: `${i * 1.4}s` }}
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl" style={{ backgroundColor: `${accent}22`, color: accent }}>
              <Icon className="h-5 w-5" />
            </span>
            <span className="leading-tight">
              <span className="block font-heading text-xl font-bold text-ink">{s.value}</span>
              <span className="block text-xs text-slate-500">{s.label}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
