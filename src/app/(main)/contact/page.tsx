import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { BUSINESS_DIVISIONS, divisionWhatsAppUrl, getDivisionContact } from "@/config/businesses";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { ContactForm } from "@/components/ContactForm";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact C.NET HOLDINGS (PVT) LTD. and its four business divisions across Colombo, London, UAE and Toronto.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        index="05"
        eyebrow="Enquiries & Partnerships"
        lines={["Let's start", <span key="c" className="text-gold-gradient">a conversation.</span>]}
        intro="Reach our corporate office, or connect directly with any of our four business divisions. We respond to every enquiry personally."
        image="/images/corporate-1.webp"
      />

      <section className="relative z-10 bg-ivory pb-24 pt-14 lg:-mt-16 lg:pt-0">
        <div className="container-x grid grid-cols-1 gap-8 lg:grid-cols-12">
          <aside className="order-last lg:order-none lg:col-span-4">
            <div className="rounded-[24px] bg-ink p-7 text-white shadow-editorial">
              <p className="label-idx text-champagne">Corporate Office</p>
              <ul className="mt-6 space-y-4 text-sm">
                {COMPANY.offices.map((o) => (
                  <li key={o} className="flex items-start gap-3 text-white/80"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-champagne" /> {o}</li>
                ))}
                {COMPANY.phones.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} className="flex items-center gap-3 text-white/80 hover:text-champagne"><Phone className="h-4 w-4 text-champagne" /> {p.display}</a>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-3 break-all text-white/80 hover:text-champagne"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-champagne" /> {COMPANY.email}</a>
                </li>
              </ul>
              <a
                href={buildWhatsAppUrl("Hello C.NET Holdings, I would like to make an enquiry.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#1F9D55] px-6 text-sm font-semibold text-white transition hover:bg-[#178a49]"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </div>
          </aside>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>

        {/* Company directory */}
        <div className="container-x mt-20">
          <p className="label-idx text-champagne-dark">Company Directory</p>
          <h2 className="mt-4 font-heading text-3xl font-semibold text-ink sm:text-4xl">Contact a company directly</h2>
          <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {BUSINESS_DIVISIONS.map((d) => {
              const ct = getDivisionContact(d);
              return (
                <div key={d.slug} className="grid grid-cols-1 items-center gap-5 py-6 md:grid-cols-12">
                  <div className="flex items-center gap-4 md:col-span-5">
                    <span className="relative h-12 w-20 shrink-0 rounded-xl border border-ink/10 bg-white">
                      <Image src={d.brandLogo} alt="" fill sizes="80px" className="object-contain p-1" />
                    </span>
                    <span>
                      <span className="brand-name block font-heading text-base font-semibold text-ink">{d.name}</span>
                      <span className="block text-xs text-ink/55">{d.industry}</span>
                    </span>
                  </div>
                  <div className="space-y-1 text-sm text-ink/70 md:col-span-4">
                    <a href={ct.phones[0].href} className="flex items-center gap-2 hover:text-ink"><Phone className="h-3.5 w-3.5 text-champagne-dark" /> {ct.phones[0].display}</a>
                    <a href={`mailto:${ct.email}`} className="flex items-center gap-2 break-all hover:text-ink"><Mail className="h-3.5 w-3.5 text-champagne-dark" /> {ct.email}</a>
                  </div>
                  <div className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                    <a href={divisionWhatsAppUrl(d)} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${d.name}`} className="inline-flex h-10 items-center gap-2 rounded-full bg-[#1F9D55] px-4 text-xs font-semibold text-white">
                      <MessageCircle className="h-4 w-4" /> WhatsApp
                    </a>
                    <Link href={`${d.internalPath}/contact`} className="inline-flex h-10 items-center gap-1.5 rounded-full border border-ink/20 px-4 text-xs font-semibold text-ink hover:border-champagne-dark">
                      Enquire <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
