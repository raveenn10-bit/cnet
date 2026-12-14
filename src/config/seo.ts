import { COMPANY } from "./company";
import { BUSINESS_DIVISIONS, getDivisionContact, type BusinessDivision } from "./businesses";
import { DIVISION_CONTENT } from "./divisionContent";

const U = (p: string) => `${COMPANY.domain}${p}`;

const ADDRESS_LK = {
  "@type": "PostalAddress",
  streetAddress: "Flower Road",
  addressLocality: "Colombo 7",
  addressRegion: "Western Province",
  addressCountry: "LK",
};
const ADDRESS_CA = {
  "@type": "PostalAddress",
  streetAddress: "York Mills Plaza",
  addressLocality: "North York",
  addressRegion: "Ontario",
  addressCountry: "CA",
};

const DIVISION_TYPE: Record<string, string[]> = {
  "charleston-british-campus": ["EducationalOrganization", "LocalBusiness"],
  "future-mind-life-centre": ["MedicalBusiness", "ProfessionalService"],
  "travel-lanka-tours": ["TravelAgency"],
  "engineering-construction": ["HomeAndConstructionBusiness", "GeneralContractor"],
};

export const FAQS = [
  {
    q: "What is C.NET Holdings (Pvt) Ltd?",
    a: "C.NET Holdings (Pvt) Ltd is a diversified international holding company headquartered in Colombo, Sri Lanka. It owns and grows four specialist businesses in education, psychology and wellness, travel and tourism, and engineering and construction.",
  },
  {
    q: "Which companies are part of C.NET Holdings?",
    a: "The group includes Charleston British Campus (education), Future Mind Life Centre (psychology, counselling and wellness), Travel Lanka Tours (travel and tourism) and C.NET Engineering & Construction Homes (construction, electrical and engineering services).",
  },
  {
    q: "Where does C.NET Holdings operate?",
    a: "C.NET Holdings is headquartered on Flower Road, Colombo 7, Sri Lanka, with international engagement in London (UK), the UAE and Toronto (Canada).",
  },
  {
    q: "Does Charleston British Campus offer online IGCSE and Edexcel classes?",
    a: "Yes. Charleston British Online School and Charleston British Academy offer Edexcel and Cambridge classes from Grade 1 to O/L, including IGCSE, GCSE, Primary and Secondary Checkpoint and SAT, online via Zoom and in small groups. Call or WhatsApp +94 76 006 9669.",
  },
  {
    q: "Can Sri Lankans living overseas get online counselling?",
    a: "Yes. Future Mind Life Centre, led by Dr. Chaan Wickramasinghe, offers confidential online counselling and psychiatric support for clients worldwide, including Sri Lankans in the UK, Canada and Australia. Call or WhatsApp +94 71 266 9669.",
  },
  {
    q: "Who leads C.NET Holdings?",
    a: `${COMPANY.ceo.name} is the ${COMPANY.ceo.title} of C.NET Holdings (Pvt) Ltd. He is also a Consultant Psychiatrist & Counsellor, life coach and NLP practitioner.`,
  },
  {
    q: "How can I contact C.NET Holdings?",
    a: `Email ${COMPANY.email} or call / WhatsApp ${COMPANY.whatsappDisplay}. You can also use the contact form at www.cnet-holdings.com/contact.`,
  },
];

export function divisionLd(d: BusinessDivision) {
  const c = DIVISION_CONTENT[d.slug];
  const ct = getDivisionContact(d);
  return {
    "@type": DIVISION_TYPE[d.slug] ?? ["LocalBusiness"],
    "@id": U(`${d.internalPath}#org`),
    name: d.name,
    url: U(d.internalPath),
    logo: U(d.logoPath),
    image: U(d.coverImage),
    description: d.overview,
    slogan: c.heroLines.join(" "),
    email: ct.email,
    telephone: ct.phones[0].href.replace("tel:", ""),
    address: ADDRESS_LK,
    areaServed: ["Sri Lanka", "United Kingdom", "United Arab Emirates", "Canada", "Australia"],
    parentOrganization: { "@id": U("/#org") },
    sameAs: ct.facebookUrl ? [ct.facebookUrl] : undefined,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${d.name} services`,
      itemListElement: d.services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s, description: c.serviceDetails[s] },
      })),
    },
  };
}

export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": U("/#org"),
        name: COMPANY.legalName,
        alternateName: ["C.NET Holdings", "CNET Holdings", "C.NET Holdings Sri Lanka"],
        url: COMPANY.domain,
        logo: U(COMPANY.logoPath),
        image: U("/images/hero-desktop.webp"),
        description:
          "A diversified international holding company headquartered in Colombo, Sri Lanka, with businesses in education, psychology & wellness, travel & tourism, and engineering & construction.",
        slogan: COMPANY.tagline,
        email: COMPANY.email,
        telephone: "+94712669669",
        address: [ADDRESS_LK, ADDRESS_CA],
        areaServed: ["Sri Lanka", "United Kingdom", "United Arab Emirates", "Canada"],
        founder: { "@id": U("/#ceo") },
        contactPoint: COMPANY.phones.map((p) => ({
          "@type": "ContactPoint",
          telephone: p.href.replace("tel:", ""),
          contactType: "customer service",
          areaServed: "Worldwide",
          availableLanguage: ["English", "Sinhala"],
        })),
        subOrganization: BUSINESS_DIVISIONS.map((d) => ({ "@id": U(`${d.internalPath}#org`) })),
      },
      {
        "@type": "Person",
        "@id": U("/#ceo"),
        name: COMPANY.ceo.name,
        jobTitle: [COMPANY.ceo.title, "Consultant Psychiatrist & Counsellor", "Life Coach", "NLP Practitioner"],
        image: U(COMPANY.ceo.portraitPath),
        alternateName: ["Dr Chaan Wickramasinghe", "Chaan Wickramasinghe", "Dr. Chaan"],
        honorificPrefix: "Dr.",
        description: "CEO / Managing Director of C.NET Holdings (Pvt) Ltd, Colombo, Sri Lanka; Consultant Psychiatrist & Counsellor, life coach and NLP practitioner leading Future Mind Life Centre.",
        knowsAbout: ["Psychiatry", "Counselling", "Life coaching", "Neuro-linguistic programming", "Business management"],
        worksFor: [{ "@id": U("/#org") }, { "@id": U("/businesses/future-mind-life-centre#org") }],
        workLocation: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: "Flower Road", addressLocality: "Colombo 7", addressCountry: "LK" } },
        email: COMPANY.email,
        telephone: "+94712669669",
        nationality: { "@type": "Country", name: "Sri Lanka" },
        url: U("/dr-chaan-wickramasinghe"),
        mainEntityOfPage: U("/dr-chaan-wickramasinghe"),
      },
      {
        "@type": "WebSite",
        "@id": U("/#website"),
        url: COMPANY.domain,
        name: "C.NET Holdings",
        publisher: { "@id": U("/#org") },
        inLanguage: "en",
      },
      ...BUSINESS_DIVISIONS.map(divisionLd),
    ],
  };
}

export function faqLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
