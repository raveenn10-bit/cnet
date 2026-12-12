import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS, getBusinessHref } from "@/config/businesses";
import { PageHero } from "@/components/PageHero";
import { Eyebrow, Reveal } from "@/components/motion";

const URL = `${COMPANY.domain}/dr-chaan-wickramasinghe`;
const DESC =
  "Dr. Chaan Wickramasinghe is the CEO / Managing Director of C.NET Holdings (Pvt) Ltd, Colombo, Sri Lanka, and a Consultant Psychiatrist & Counsellor, life coach and NLP trainer leading Future Mind Life Centre.";

export const metadata: Metadata = {
  title: { absolute: "Dr. Chaan Wickramasinghe | CEO, C.NET Holdings (Pvt) Ltd – Consultant Psychiatrist & Counsellor" },
  description: DESC,
  keywords: ["Dr. Chaan Wickramasinghe", "Dr Chaan Wickramasinghe", "Chaan Wickramasinghe", "Dr Chaan", "C.NET Holdings CEO", "Future Mind Life Centre", "psychiatrist Sri Lanka", "counsellor Sri Lanka", "NLP trainer Sri Lanka", "life coach Sri Lanka"],
  alternates: { canonical: "/dr-chaan-wickramasinghe" },
  openGraph: { type: "profile", url: URL, title: "Dr. Chaan Wickramasinghe – CEO, C.NET Holdings", description: DESC, images: [COMPANY.ceo.portraitPath] },
};

const ld = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${URL}#page`,
  url: URL,
  name: "Dr. Chaan Wickramasinghe",
  description: DESC,
  mainEntity: { "@id": `${COMPANY.domain}/#ceo` },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: COMPANY.domain },
      { "@type": "ListItem", position: 2, name: "Dr. Chaan Wickramasinghe", item: URL },
    ],
  },
};

export default function DrChaanPage() {
  const fm = BUSINESS_DIVISIONS.find((d) => d.slug === "future-mind-life-centre");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        index="CEO"
        eyebrow="Executive Leadership"
        title="Dr. Chaan Wickramasinghe"
        intro={`${COMPANY.ceo.title}, ${COMPANY.legalName} · Consultant Psychiatrist & Counsellor`}
        image="/images/ceo-banner.webp"
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[2fr_3fr] md:items-start">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
            <Image src={COMPANY.ceo.portraitPath} alt="Dr. Chaan Wickramasinghe, CEO of C.NET Holdings (Pvt) Ltd" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" priority />
          </div>
          <div className="space-y-6 text-lg leading-relaxed opacity-90">
            <Eyebrow>About Dr. Chaan Wickramasinghe</Eyebrow>
            <Reveal>
              <h2 className="text-3xl font-semibold md:text-4xl">Dr. Chaan Wickramasinghe</h2>
            </Reveal>
            <p>
              <strong>Dr. Chaan Wickramasinghe</strong> is the {COMPANY.ceo.title} of{" "}
              <Link href="/" className="underline">{COMPANY.legalName}</Link> (C.NET Holdings), a diversified business group
              headquartered on Flower Road, Colombo 7, Sri Lanka, with international engagement in the United Kingdom, the UAE and Canada.
            </p>
            <p>
              He leads the group across four sectors — education (Charleston British Campus), psychology and wellness (Future Mind Life Centre),
              travel and hospitality (Travel Lanka Tours) and engineering and construction.
            </p>
            <p>
              A Consultant Psychiatrist &amp; Counsellor, life coach, NLP trainer and healer, Dr. Chaan Wickramasinghe personally leads
              Future Mind Life Centre, offering in-person and confidential online counselling to clients in Sri Lanka, the UK, Canada and Australia.
            </p>
            <h3 className="pt-4 text-xl font-semibold">Roles</h3>
            <ul className="list-disc space-y-1 pl-6">
              <li>CEO / Managing Director – C.NET Holdings (Pvt) Ltd</li>
              <li>Consultant Psychiatrist &amp; Counsellor – Future Mind Life Centre</li>
              <li>Life Coach &amp; NLP Trainer</li>
            </ul>
            <h3 className="pt-4 text-xl font-semibold">Contact Dr. Chaan Wickramasinghe</h3>
            <p>
              Phone / WhatsApp: <a href={`https://wa.me/${COMPANY.whatsappNumber}`} className="underline">{COMPANY.whatsappDisplay}</a>
              <br />Email: <a href={`mailto:${COMPANY.email}`} className="underline">{COMPANY.email}</a>
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              {fm && <Link href={`${getBusinessHref(fm)}/contact`} className="cta-primary">Book a Session</Link>}
              <Link href="/about" className="underline self-center">About C.NET Holdings</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
