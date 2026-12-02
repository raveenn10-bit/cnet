import React from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-36 sm:px-6 lg:px-8">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-muted">
        Legal Draft for Client Review
      </span>
      <h1 className="mt-3 font-heading text-4xl font-semibold text-navy">Terms & Conditions</h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-600">
        <p>
          This website provides general corporate information regarding {COMPANY.legalName} and its
          four operating divisions. Illustrative imagery is used to represent industry domains and
          does not represent company-owned resorts, completed engineering projects, or verified
          clinical outcomes.
        </p>
        <p>
          Academic accreditations, clinical practitioner registrations, and contractual service
          terms are governed by official written documentation issued by the respective division.
        </p>
      </div>
    </div>
  );
}
