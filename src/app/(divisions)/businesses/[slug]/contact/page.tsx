import type { Metadata } from "next";
import { grad, hl } from "@/config/palette";
import { Mail, Phone, MapPin, MessageCircle, Facebook } from "lucide-react";
import { BOOKING_FORM_SLUGS, divisionWhatsAppUrl, getBusinessBySlug, getDivisionContact } from "@/config/businesses";
import { BookingForm } from "@/components/division/BookingForm";
import { COMPANY } from "@/config/company";
import { ContactForm } from "@/components/ContactForm";
import { Accent, DivisionHero, loadDivision } from "@/components/division/shared";
import { Stagger, StaggerItem } from "@/components/motion";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const d = getBusinessBySlug(slug);
  if (!d) return {};
  return { title: { absolute: `Contact | ${d.name}` }, description: `Contact ${d.name}.`, alternates: { canonical: `${d.internalPath}/contact` } };
}

export default async function DivisionContact({ params }: P) {
  const { d, c } = await loadDivision(params);
  const ct = getDivisionContact(d);
  return (
    <>
      <DivisionHero
        d={d}
        index="05"
        eyebrow="Contact"
        lines={["We'd love to", <Accent key="c" d={d}>hear from you.</Accent>]}
        intro={`Send an enquiry to ${d.name} and our team will respond personally.`}
        image={d.coverImage}
        actions={false}
      />

      <section className="relative z-10 pb-28 pt-8 lg:-mt-16 lg:pt-0">
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-12">
          <Stagger className="space-y-4 lg:col-span-4">
            <StaggerItem>
              <a
                href={divisionWhatsAppUrl(d)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex cursor-pointer items-center gap-4 rounded-2xl p-6 text-white shadow-editorial transition-transform hover:-translate-y-1"
                style={grad(d)}
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl" style={hl(d)}>
                  <MessageCircle className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.24em] text-white/60">WhatsApp</span>
                  <span className="mt-1 block text-sm font-semibold">{d.whatsappDisplay}</span>
                </span>
              </a>
            </StaggerItem>
            <StaggerItem>
              <div className="space-y-4 rounded-2xl bg-white p-6 text-sm shadow-editorial">
                <a href={`mailto:${ct.email}`} className="flex items-start gap-3 break-all text-slate-700 hover:underline">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: d.accentHex }} /> {ct.email}
                </a>
                {ct.phones.map((p) => (
                  <a key={p.href} href={p.href} className="flex items-center gap-3 text-slate-700 hover:underline">
                    <Phone className="h-4 w-4 shrink-0" style={{ color: d.accentHex }} /> {p.display}
                  </a>
                ))}
                {ct.facebookUrl && (
                  <a href={ct.facebookUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-slate-700 hover:underline">
                    <Facebook className="h-4 w-4 shrink-0" style={{ color: d.accentHex }} /> Follow us on Facebook
                  </a>
                )}
                {COMPANY.offices.map((o) => (
                  <p key={o} className="flex items-start gap-3 text-slate-700">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: d.accentHex }} /> {o}
                  </p>
                ))}
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="rounded-2xl p-6 text-sm" style={{ backgroundColor: `${d.accentHex}0D`, color: d.accentHex }}>
                <p className="font-heading text-xl font-semibold">{c.ctaTitle}</p>
                <p className="mt-2 text-slate-600">Our team typically responds within one business day.</p>
              </div>
            </StaggerItem>
          </Stagger>
          <div className="order-first lg:order-none lg:col-span-8">
            {BOOKING_FORM_SLUGS.includes(d.slug) ? <BookingForm d={d} /> : <ContactForm defaultDivision={d.name} />}
          </div>
        </div>
      </section>
    </>
  );
}
