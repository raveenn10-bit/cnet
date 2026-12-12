import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, ArrowUpRight } from "lucide-react";
import { COMPANY, buildWhatsAppUrl } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { BrandLogo } from "./BrandLogo";
import { BackToTop } from "./BackToTop";
import { WhatsAppLogo } from "./WhatsAppWidget";
import { FooterArt } from "./FooterArt";

const GROUP_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Leadership", href: "/dr-chaan-wickramasinghe" },
  { label: "Our Companies", href: "/businesses" },
  { label: "Global Presence", href: "/global-presence" },
  { label: "Contact Us", href: "/contact" },
];

const QUICK_LINKS = [
  { label: "Book a Session", href: "/businesses/future-mind-life-centre/contact" },
  { label: "Plan a Trip", href: "/businesses/travel-lanka-tours/contact" },
  { label: "Course Inquiries", href: "/businesses/charleston-british-campus/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="flex h-12 w-12 items-center justify-center rounded-full border-[1.5px] border-ink text-ink transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7900] hover:bg-[#FF7900] hover:text-white"
    >
      {children}
    </a>
  );
}

function LinkCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div className="text-center sm:text-left">
      <h3 className="font-serif text-lg italic text-[#C25A00]">{title}</h3>
      <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link href={l.href} className="transition-colors hover:text-[#0057B8]">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const facebook = BUSINESS_DIVISIONS.find((b) => b.facebookUrl)?.facebookUrl;
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(COMPANY.offices[0])}`;

  return (
    <footer className="relative overflow-hidden bg-ivory text-ink">
      <div className="bg-shine h-[3px] w-full" />

      {/* Brand + contact, centred */}
      <div className="container-x pt-16 text-center">
        <Link href="/" aria-label="C.NET Holdings Home" className="inline-block scale-125">
          <BrandLogo variant="dark" />
        </Link>
        <p className="mx-auto mt-8 max-w-md font-serif text-xl italic text-ink/70">{COMPANY.brandMessage}</p>
        <div className="mx-auto mt-6 max-w-xl space-y-1.5 text-sm leading-relaxed text-ink/75">
          {COMPANY.offices.map((o) => (
            <p key={o} className="flex items-center justify-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FF7900]" /> {o}
            </p>
          ))}
          <p>
            Tel:{" "}
            {COMPANY.phones.slice(0, 2).map((p, i) => (
              <React.Fragment key={p.href}>
                {i > 0 && " / "}
                <a href={p.href} className="hover:text-[#0057B8]">{p.display}</a>
              </React.Fragment>
            ))}
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${COMPANY.email}`} className="break-all hover:text-[#0057B8]">{COMPANY.email}</a>
          </p>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-10 sm:grid-cols-3">
        <LinkCol title="The Group" links={GROUP_LINKS} />
        <LinkCol title="Our Companies" links={BUSINESS_DIVISIONS.map((b) => ({ label: b.name, href: getBusinessHref(b) }))} />
        <LinkCol title="Quick Links" links={QUICK_LINKS} />
      </div>

      {/* Company logos */}
      <div className="container-x mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
        {BUSINESS_DIVISIONS.map((b) => (
          <Link
            key={b.slug}
            href={getBusinessHref(b)}
            aria-label={b.name}
            className="group relative flex h-20 items-center justify-center rounded-2xl border border-ink/10 bg-white px-4 shadow-[0_12px_30px_-20px_rgba(6,14,34,0.45)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF7900]/50"
          >
            <span className="relative block h-full w-full">
              <Image src={b.brandLogo} alt={b.name} fill sizes="(min-width:640px) 22vw, 45vw" className="object-contain py-2" />
            </span>
          </Link>
        ))}
      </div>

      {/* Round social icons */}
      <div className="mt-12 flex flex-wrap items-center justify-center gap-3 px-6">
        <Social href={buildWhatsAppUrl("Hello C.NET Holdings, I would like to make an enquiry.")} label="WhatsApp">
          <WhatsAppLogo className="h-6 w-6" />
        </Social>
        {facebook && (
          <Social href={facebook} label="Facebook">
            <Facebook className="h-5 w-5" />
          </Social>
        )}
        <Social href={`mailto:${COMPANY.email}`} label="Email">
          <Mail className="h-5 w-5" />
        </Social>
        <Social href={COMPANY.phones[0].href} label="Call">
          <Phone className="h-5 w-5" />
        </Social>
        <Social href={mapUrl} label="Find us on Google Maps">
          <MapPin className="h-5 w-5" />
        </Social>
      </div>

      {/* Artwork background */}
      <div className="relative mt-4">
        <FooterArt />
        <Link
          href="/contact"
          className="absolute left-1/2 top-[16%] inline-flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 py-3 text-[10px] font-bold uppercase tracking-[0.22em] text-white shadow-xl transition hover:gap-3 hover:bg-[#0057B8]"
        >
          Start a Conversation <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#071D49] text-white/65">
        <div className="container-x flex flex-col items-center gap-4 py-5 text-center text-xs md:flex-row md:justify-between md:text-left">
          <p>
            © {year} {COMPANY.legalName} All rights reserved. ·{" "}
            <a href={COMPANY.developerCredit.url} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF7900]">
              {COMPANY.developerCredit.label}
            </a>
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
