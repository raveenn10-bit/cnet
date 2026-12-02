import React from "react";
import type { Metadata } from "next";
import { COMPANY } from "@/config/company";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pb-24 pt-36 sm:px-6 lg:px-8">
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-muted">
        Legal Draft for Client Review
      </span>
      <h1 className="mt-3 font-heading text-4xl font-semibold text-navy">Privacy Policy</h1>
      <div className="mt-8 space-y-5 text-sm leading-relaxed text-slate-600">
        <p>
          {COMPANY.legalName} respects your privacy. Information submitted through our website
          contact form (name, email, phone number, selected business division, and enquiry message)
          is used solely to respond to your enquiry.
        </p>
        <p>
          Please do not submit sensitive medical records, clinical diagnoses, or confidential
          personal health information via the general contact form. For enquiries regarding personal
          data, contact {COMPANY.email}.
        </p>
      </div>
    </div>
  );
}
