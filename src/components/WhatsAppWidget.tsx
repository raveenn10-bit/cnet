"use client";

import React, { useState } from "react";
import { MessageCircle, X, ArrowUpRight } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { BUSINESS_DIVISIONS } from "@/config/businesses";

export function WhatsAppWidget() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-navy px-5 py-4 text-white">
            <div>
              <p className="font-heading text-sm font-semibold">WhatsApp Enquiries</p>
              <p className="text-[11px] text-gold">{COMPANY.whatsappDisplay}</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp menu"
              className="text-white/70 hover:text-white"
            >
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
              <span>C.NET Holdings (Corporate)</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700" />
            </a>
            {BUSINESS_DIVISIONS.map((div) => (
              <a
                key={div.id}
                href={buildWhatsAppUrl(div.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-navy hover:bg-slate-50"
              >
                <span>{div.name}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-700" />
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        aria-label="Open WhatsApp division enquiries"
        className="flex h-14 items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-600 px-5 text-xs font-semibold uppercase tracking-wider text-white shadow-xl transition-transform hover:scale-105 hover:bg-emerald-700"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp</span>
      </button>
    </div>
  );
}
