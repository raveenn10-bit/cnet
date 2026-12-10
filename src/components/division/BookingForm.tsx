"use client";

import { useState } from "react";
import { CalendarCheck2, Mail, Send } from "lucide-react";
import type { BusinessDivision, BusinessSlug } from "@/config/businesses";
import { divisionWhatsAppUrl } from "@/config/businesses";

type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel" | "date" | "time" | "number" | "select" | "textarea";
  options?: string[];
  required?: boolean;
  placeholder?: string;
  full?: boolean;
};

type FormConfig = {
  eyebrow: string;
  title: string;
  intro: string;
  submit: string;
  heading: string;
  fields: Field[];
};

const CONTACT: Field[] = [
  { name: "Name", label: "Full name", required: true },
  { name: "Phone / WhatsApp", label: "Phone / WhatsApp", type: "tel", required: true, placeholder: "+94 7X XXX XXXX" },
  { name: "Email", label: "Email", type: "email" },
];

const FORMS: Partial<Record<BusinessSlug, FormConfig>> = {
  "future-mind-life-centre": {
    eyebrow: "Book an appointment",
    title: "Book a session with Dr. Chaan Wickramasinghe",
    intro: "Choose your service, a preferred date and time, and whether you'd like to meet online or in person. We'll confirm your appointment on WhatsApp.",
    submit: "Book appointment",
    heading: "New appointment request: Dr. Chaan Wickramasinghe (Future Mind Life Centre)",
    fields: [
      ...CONTACT,
      {
        name: "Service",
        label: "Service",
        type: "select",
        required: true,
        options: ["Psychology counselling", "Psychiatric consultation", "Life coaching", "NLP session", "Healing & meditation", "Couples / family counselling", "Other"],
      },
      { name: "Session type", label: "Session type", type: "select", required: true, options: ["Online (Zoom / WhatsApp)", "In person (Sri Lanka)"] },
      { name: "Preferred date", label: "Preferred date", type: "date", required: true },
      { name: "Preferred time", label: "Preferred time", type: "time" },
      { name: "Country", label: "Country", placeholder: "Sri Lanka" },
      { name: "Notes", label: "Anything you'd like us to know (optional)", type: "textarea", full: true },
    ],
  },
  "travel-lanka-tours": {
    eyebrow: "Travel booking",
    title: "Book your trip",
    intro: "Tell us where and when you'd like to travel and who's coming. Our travel team will send you a tailored plan and quotation.",
    submit: "Send booking request",
    heading: "New travel booking: Travel Lanka Tours",
    fields: [
      ...CONTACT,
      {
        name: "Trip type",
        label: "Trip type",
        type: "select",
        required: true,
        options: ["Sri Lanka round tour", "Cultural & heritage tour", "Beach & coastal holiday", "Wildlife safari", "Adventure tour", "Airport transfer / transport", "Overseas tour", "Other"],
      },
      { name: "Destinations", label: "Destinations / places", placeholder: "e.g. Kandy, Ella, Galle" },
      { name: "Start date", label: "Start date", type: "date", required: true },
      { name: "End date", label: "End date", type: "date" },
      { name: "Adults", label: "Adults", type: "number", required: true, placeholder: "2" },
      { name: "Children", label: "Children", type: "number", placeholder: "0" },
      { name: "Accommodation", label: "Accommodation", type: "select", options: ["Budget", "3-star", "4-star", "5-star / luxury", "No accommodation needed"] },
      { name: "Vehicle", label: "Vehicle", type: "select", options: ["Car", "Van", "Mini coach", "Bus", "Not needed"] },
      { name: "Special requests", label: "Special requests (optional)", type: "textarea", full: true },
    ],
  },
  "charleston-british-campus": {
    eyebrow: "Inquiries",
    title: "Send an inquiry",
    intro: "Ask about classes, programmes, admissions or the free trial class. We'll reply on WhatsApp.",
    submit: "Send inquiry",
    heading: "New inquiry: Charleston British Campus",
    fields: [
      ...CONTACT,
      { name: "Student name", label: "Student name" },
      { name: "Grade / level", label: "Grade / level", placeholder: "e.g. Grade 7, O/L 2027" },
      {
        name: "Interested in",
        label: "Interested in",
        type: "select",
        required: true,
        options: ["Edexcel / Cambridge tuition", "IGCSE / O/L sciences", "Checkpoint / SAT preparation", "Online classes (Zoom)", "IELTS", "Diploma / Degree / PGD / PhD", "Foreign education & visa", "Teacher / child care training", "Free trial class", "Other"],
      },
      { name: "Class mode", label: "Class mode", type: "select", options: ["Online", "Physical", "Either"] },
      { name: "Message", label: "Your question", type: "textarea", required: true, full: true },
    ],
  },
};

export function hasBookingForm(slug: BusinessSlug) {
  return Boolean(FORMS[slug]);
}

export function BookingForm({ d }: { d: BusinessDivision }) {
  const cfg = FORMS[d.slug];
  const [values, setValues] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  if (!cfg) return null;

  const message = () =>
    [cfg.heading, "", ...cfg.fields.filter((f) => values[f.name]?.trim()).map((f) => `${f.name}: ${values[f.name].trim()}`)].join("\n");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(divisionWhatsAppUrl(d, message()), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  const input =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15";

  return (
    <form onSubmit={onSubmit} className="rounded-[28px] bg-white p-6 shadow-editorial sm:p-10">
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-white" style={{ backgroundImage: `linear-gradient(135deg, ${d.gradFrom}, ${d.gradTo})` }}>
          <CalendarCheck2 className="h-6 w-6" />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: d.accentHex }}>{cfg.eyebrow}</p>
          <h3 className="mt-1 font-heading text-2xl font-semibold leading-tight sm:text-3xl" style={{ color: d.accentHex }}>{cfg.title}</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">{cfg.intro}</p>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
        {cfg.fields.map((f) => {
          const common = {
            id: `bf-${f.name}`,
            name: f.name,
            required: f.required,
            value: values[f.name] ?? "",
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
              setValues((v) => ({ ...v, [f.name]: e.target.value })),
          };
          return (
            <label key={f.name} htmlFor={common.id} className={`block ${f.full ? "sm:col-span-2" : ""}`}>
              <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                {f.label} {f.required && <span style={{ color: d.accentHex }}>*</span>}
              </span>
              {f.type === "select" ? (
                <select {...common} className={input}>
                  <option value="">Select…</option>
                  {f.options!.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea {...common} rows={4} placeholder={f.placeholder} className={input} />
              ) : (
                <input {...common} type={f.type ?? "text"} min={f.type === "number" ? 0 : undefined} placeholder={f.placeholder} className={input} />
              )}
            </label>
          );
        })}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full px-8 text-xs font-bold uppercase tracking-[0.2em] transition-transform hover:-translate-y-0.5"
          style={{ backgroundImage: `linear-gradient(120deg, ${d.hlFrom}, ${d.hlTo})`, color: d.onHighlightHex }}
        >
          <Send className="h-4 w-4" /> {cfg.submit}
        </button>
        {d.email && (
          <a
            href={`mailto:${d.email}?subject=${encodeURIComponent(cfg.heading)}&body=${encodeURIComponent(message())}`}
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 hover:underline"
          >
            <Mail className="h-4 w-4" /> or send by email
          </a>
        )}
      </div>
      <p className="mt-4 text-xs text-slate-500">
        {sent
          ? "WhatsApp has opened with your details. Just tap send and we'll confirm shortly."
          : `Your request goes straight to our WhatsApp, ${d.whatsappDisplay}.`}
      </p>
    </form>
  );
}

/** Full-width section wrapper used on the division home page. */
export function BookingSection({ d }: { d: BusinessDivision }) {
  if (!hasBookingForm(d.slug)) return null;
  return (
    <section id="book" className="scroll-mt-24 py-24" style={{ background: `linear-gradient(180deg, ${d.surfaceTint}, #ffffff)` }}>
      <div className="container-x mx-auto max-w-4xl">
        <BookingForm d={d} />
      </div>
    </section>
  );
}
