"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { DOCTOR, SERVICES, waLink } from "@/config/doctor";

const field = "mt-2 w-full rounded-xl border border-dr-line bg-white px-4 py-3 text-[15px] text-dr-ink outline-none transition focus:border-dr-teal focus:ring-4 focus:ring-dr-mint";

export function BookingRequest() {
  const [v, setV] = useState({ name: "", phone: "", country: "Sri Lanka", mode: "Online video consultation", service: SERVICES[0].title, time: "", note: "" });
  const [error, setError] = useState("");
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!v.name.trim() || !v.phone.trim()) {
      setError("Please enter your name and a phone / WhatsApp number.");
      return;
    }
    setError("");
    const msg = [
      `Appointment request – ${DOCTOR.name}`,
      `Name: ${v.name.trim()}`,
      `Phone / WhatsApp: ${v.phone.trim()}`,
      `Country: ${v.country.trim()}`,
      `Session: ${v.mode}`,
      `Service: ${v.service}`,
      v.time.trim() && `Preferred date / time: ${v.time.trim()}`,
      v.note.trim() && `Note: ${v.note.trim()}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2" noValidate>
      <label className="block text-sm font-medium text-dr-ink">Full name *
        <input className={field} value={v.name} onChange={set("name")} autoComplete="name" required />
      </label>
      <label className="block text-sm font-medium text-dr-ink">Phone / WhatsApp *
        <input className={field} value={v.phone} onChange={set("phone")} type="tel" autoComplete="tel" inputMode="tel" required />
      </label>
      <label className="block text-sm font-medium text-dr-ink">Country you are in
        <input className={field} value={v.country} onChange={set("country")} autoComplete="country-name" />
      </label>
      <label className="block text-sm font-medium text-dr-ink">Session type
        <select className={field} value={v.mode} onChange={set("mode")}>
          <option>Online video consultation</option>
          <option>In person – Colombo</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-dr-ink sm:col-span-2">Service
        <select className={field} value={v.service} onChange={set("service")}>
          {SERVICES.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Not sure – I would like advice</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-dr-ink sm:col-span-2">Preferred date / time
        <input className={field} value={v.time} onChange={set("time")} placeholder="e.g. Weekday evenings, Sri Lanka time" />
      </label>
      <label className="block text-sm font-medium text-dr-ink sm:col-span-2">Short note (optional)
        <textarea className={`${field} min-h-[110px]`} value={v.note} onChange={set("note")} placeholder="A line about what you would like help with" />
        <span className="mt-2 block text-xs font-normal text-dr-ink/60">Please don&apos;t include detailed medical history or reports here. You can share them privately during your consultation.</span>
      </label>
      {error && <p role="alert" className="text-sm font-medium text-red-700 sm:col-span-2">{error}</p>}
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="dr-btn"><Send className="h-4 w-4" /> Send request on WhatsApp</button>
        <span className="text-sm text-dr-ink/60">You&apos;ll be contacted to confirm your appointment.</span>
      </div>
    </form>
  );
}
