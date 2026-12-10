"use client";

import React, { useState } from "react";
import { X, ArrowUpRight } from "lucide-react";

/** Official WhatsApp glyph */
export function WhatsAppLogo({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
      <path d="M16.004 3C9.38 3 3.99 8.39 3.99 15.016c0 2.12.553 4.19 1.604 6.016L3.89 28.6l7.776-1.664a12.01 12.01 0 0 0 4.336.81h.004C22.628 27.746 28.02 22.354 28.02 15.73 28.02 9.104 22.63 3 16.004 3Zm0 22.62h-.003a9.98 9.98 0 0 1-5.09-1.393l-.365-.217-4.614.987.98-4.496-.238-.38a9.94 9.94 0 0 1-1.53-5.304c0-5.502 4.477-9.98 9.983-9.98 5.503 0 9.982 4.478 9.982 9.98 0 5.505-4.479 10.803-9.105 10.803Zm5.474-7.472c-.3-.15-1.774-.875-2.05-.975-.275-.1-.475-.15-.675.15-.2.3-.774.975-.95 1.175-.175.2-.35.225-.65.075-.3-.15-1.267-.467-2.413-1.49-.892-.795-1.494-1.777-1.669-2.077-.175-.3-.019-.462.131-.612.135-.134.3-.35.45-.525.15-.175.2-.3.3-.5.1-.2.05-.375-.025-.525-.075-.15-.675-1.625-.925-2.225-.243-.585-.49-.506-.675-.515l-.575-.01a1.1 1.1 0 0 0-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.116 3.232 5.127 4.532.716.31 1.275.495 1.711.633.719.229 1.373.196 1.89.119.577-.086 1.774-.725 2.024-1.425.25-.7.25-1.3.175-1.425-.075-.125-.275-.2-.575-.35Z"/>
    </svg>
  );
}
import { usePathname } from "next/navigation";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { BUSINESS_DIVISIONS, divisionWhatsAppUrl } from "@/config/businesses";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";
  const division = BUSINESS_DIVISIONS.find((d) => pathname.startsWith(d.internalPath));

  const fab =
    "wa-pulse relative isolate flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition-transform duration-300 hover:scale-110";

  /* Division sites: one tap straight to that company's WhatsApp */
  if (division) {
    return (
      <div className="fixed bottom-5 right-5 z-[85] flex items-center gap-3 sm:bottom-6 sm:right-6">
        <a
          href={divisionWhatsAppUrl(division)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#075E54] shadow-xl sm:block"
        >
          Chat on WhatsApp · {division.whatsappDisplay}
        </a>
        <a href={divisionWhatsAppUrl(division)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${division.name}`} className={fab}>
          <WhatsAppLogo className="h-8 w-8" />
        </a>
      </div>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-[85] flex flex-col items-end sm:bottom-6 sm:right-6">
      {open && (
        <div className="mb-3 w-80 max-w-[calc(100vw-2.5rem)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-[#075E54] to-[#128C7E] px-5 py-4 text-white">
            <div>
              <p className="font-heading text-sm font-semibold">WhatsApp Enquiries</p>
              <p className="text-[11px] text-[#25D366]">Choose a company to chat with</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close WhatsApp menu" className="text-white/70 hover:text-white">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="divide-y divide-slate-100 p-2">
            <a
              href={buildWhatsAppUrl("Hello C.NET Holdings, I have a general corporate enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-navy hover:bg-slate-50"
            >
              <span>
                C.NET Holdings (Corporate)
                <span className="block text-[10px] text-slate-400">{COMPANY.whatsappDisplay}</span>
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700" />
            </a>
            {BUSINESS_DIVISIONS.map((div) => (
              <a
                key={div.id}
                href={divisionWhatsAppUrl(div)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-navy hover:bg-slate-50"
              >
                <span>
                  {div.name}
                  <span className="block text-[10px] text-slate-400">{div.whatsappDisplay}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button type="button" onClick={() => setOpen((p) => !p)} aria-label="Chat with us on WhatsApp" className={fab}>
        {open ? <X className="h-6 w-6" /> : <WhatsAppLogo className="h-8 w-8" />}
      </button>
    </div>
  );
}
