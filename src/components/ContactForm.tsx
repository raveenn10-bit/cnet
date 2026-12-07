"use client";

import React, { useState } from "react";
import { Send, AlertCircle, CheckCircle2, ShieldAlert } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { getEmailForDivisionName } from "@/config/businesses";

const DIVISIONS = [
  "C.NET Holdings",
  "Charleston British Campus",
  "Future Mind Life Centre",
  "Travel Lanka Tours",
  "C.NET Engineering & Construction Homes",
];

export function ContactForm({ defaultDivision = "C.NET Holdings" }: { defaultDivision?: string }) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    division: defaultDivision,
    subject: "",
    message: "",
    website: "", // honeypot
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "unconfigured" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (res.ok) {
        setStatus("sent");
        setFeedback(data.message || "Your enquiry has been delivered.");
        setForm({
          fullName: "",
          email: "",
          phone: "",
          division: defaultDivision,
          subject: "",
          message: "",
          website: "",
        });
      } else if (res.status === 503 && data.code === "EMAIL_NOT_CONFIGURED") {
        setStatus("unconfigured");
        setFeedback(data.error);
      } else {
        setStatus("error");
        setFeedback(data.error || "Please check your details and try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Unable to reach the enquiry service right now. Please contact us directly via email or WhatsApp.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-editorial sm:p-10">
      {/* Honeypot field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-semibold uppercase tracking-[0.16em] text-navy">
            Full Name *
          </label>
          <input
            id="fullName"
            required
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-charcoal focus:border-royal focus:outline-none"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.16em] text-navy">
            Email Address *
          </label>
          <input
            id="email"
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-charcoal focus:border-royal focus:outline-none"
            placeholder="name@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.16em] text-navy">
            Phone Number *
          </label>
          <input
            id="phone"
            required
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-charcoal focus:border-royal focus:outline-none"
            placeholder="+94 7X XXX XXXX"
          />
        </div>
        <div>
          <label htmlFor="division" className="block text-xs font-semibold uppercase tracking-[0.16em] text-navy">
            Select Business Division *
          </label>
          <select
            id="division"
            value={form.division}
            onChange={(e) => setForm({ ...form, division: e.target.value })}
            className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-charcoal focus:border-royal focus:outline-none"
          >
            {DIVISIONS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-[0.16em] text-navy">
          Subject *
        </label>
        <input
          id="subject"
          required
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-charcoal focus:border-royal focus:outline-none"
          placeholder="How can we assist you?"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-[0.16em] text-navy">
          Message *
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm text-charcoal focus:border-royal focus:outline-none"
          placeholder="Please share your enquiry details..."
        />
      </div>

      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-950">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
        <p>
          <strong>Privacy Notice:</strong> Please do not submit medical records, clinical diagnoses,
          or sensitive personal health information through this general enquiry form.
        </p>
      </div>

      {status === "sent" && (
        <div className="flex items-start gap-3 border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "unconfigured" && (
        <div className="space-y-3 border border-slate-300 bg-slate-50 p-5 text-sm text-slate-800">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-royal" />
            <p>{feedback}</p>
          </div>
          <div className="flex flex-wrap gap-3 pl-8">
            <a
              href={`mailto:${getEmailForDivisionName(form.division)}?subject=${encodeURIComponent(`[${form.division}] ${form.subject}`)}&body=${encodeURIComponent(`Name: ${form.fullName}
Phone: ${form.phone}

${form.message}`)}`}
              className="border border-navy bg-navy px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Send via Email Client
            </a>
            <a
              href={buildWhatsAppUrl(`Hello C.NET Holdings (${form.division}), my name is ${form.fullName}. ${form.subject}: ${form.message}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-emerald-700 bg-emerald-700 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Continue on WhatsApp
            </a>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="flex items-start gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <p>{feedback}</p>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex items-center gap-2.5 rounded-full border border-navy bg-navy px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-royal disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-gold" />
        {status === "submitting" ? "Validating Enquiry..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
