import React from "react";
import Image from "next/image";
import { COMPANY } from "@/config/company";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className = "" }: BrandLogoProps) {
  const textPrimary = variant === "light" ? "text-white" : "text-navy";
  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/95 p-1 shadow-md">
        <Image
          src={COMPANY.logoPath}
          alt="C.NET HOLDINGS (PVT) LTD. Logo"
          width={40}
          height={40}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={`brand-name text-xl ${textPrimary}`}>
          C.NET
        </span>
        <span className="brand-name mt-0.5 text-[11px] text-gold">
          HOLDINGS (PVT) LTD.
        </span>
      </span>
    </span>
  );
}
