import { COMPANY } from "./company";
export type BusinessSlug =
  | "charleston-british-campus"
  | "future-mind-life-centre"
  | "travel-lanka-tours"
  | "engineering-construction";

export interface BusinessDivision {
  id: string;
  number: string;
  slug: BusinessSlug;
  name: string;
  industry: string;
  shortDescription: string;
  overview: string;
  internalPath: `/businesses/${BusinessSlug}`;
  proposedSubdomain: string;
  externalUrl: string;
  accentHex: string;
  accentSecondaryHex: string;
  /** Bright tone readable on the dark accent background */
  highlightHex: string;
  /** Text colour on top of highlightHex */
  onHighlightHex: string;
  surfaceTint: string;
  /** Two-tone gradient (dark → light) used for brand surfaces */
  gradFrom: string;
  gradTo: string;
  /** Two-tone highlight gradient for buttons/accents */
  hlFrom: string;
  hlTo: string;
  iconName: "GraduationCap" | "HeartHandshake" | "Compass" | "HardHat";
  heroImage: string;
  logoPath: string;
  /** Full horizontal logo (white background) */
  brandLogo: string;
  logoBg: string;
  coverImage: string;
  coverAlt: string;
  /** Mixkit video id for the cover (looping background video) */
  coverVideo?: number;
  gallery: { src: string; alt: string; caption: string; video?: number }[];
  services: string[];
  complianceNote: string;
  whatsappMessage: string;
  /** WhatsApp number (digits only, intl format) for this division */
  whatsappNumber: string;
  whatsappDisplay: string;
  /** Division-specific contact details (fall back to group details when absent) */
  email?: string;
  phone?: { display: string; href: string };
  facebookUrl?: string;
}

const USE_SUBDOMAINS =
  process.env.NEXT_PUBLIC_USE_DIVISION_SUBDOMAINS === "true";

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: "campus",
    number: "01",
    slug: "charleston-british-campus",
    whatsappNumber: "94760069669",
    whatsappDisplay: "+94 76 006 9669",
    email: "charlestonbritishcollege@gmail.com",
    phone: { display: "+94 76 006 9669", href: "tel:+94760069669" },
    name: "Charleston British Campus",
    industry: "Education & Professional Development",
    shortDescription:
      "Academic pathways, international school tuition, language mastery, exam preparation, and overseas education consultations.",
    overview:
      "Charleston British Campus provides quality Cambridge and Edexcel education, nurturing confident, knowledgeable, and creative students through dedicated teaching and a supportive learning environment.",
    internalPath: "/businesses/charleston-british-campus",
    proposedSubdomain: "campus.cnet-holdings.com",
    externalUrl: "https://campus.cnet-holdings.com",
    accentHex: "#10243D",
    highlightHex: "#C5A46D",
    onHighlightHex: "#10243D",
    gradFrom: "#10243D",
    gradTo: "#78283B",
    hlFrom: "#C5A46D",
    hlTo: "#D9C196",
    accentSecondaryHex: "#78283B",
    surfaceTint: "#F8F5EF",
    iconName: "GraduationCap",
    heroImage: "/images/campus-hero-wide.webp",
    logoPath: "/brand/divisions/charleston-icon.webp",
    brandLogo: "/brand/divisions/charleston-full.webp",
    logoBg: "#10243D",
    coverImage: "/images/campus-cover.webp",
    coverVideo: 4519,
    coverAlt: "Illustrative British-inspired university campus courtyard with international students",
    gallery: [
      {
        src: "/images/campus-1.webp",
        video: 48165,
        alt: "Illustrative modern seminar classroom with international students and lecturer",
        caption: "Interactive Seminar & Academic Learning",
      },
      {
        src: "/images/campus-2.webp",
        video: 12820,
        alt: "Illustrative university graduation celebration outdoors",
        caption: "Higher Education Progression Pathways",
      },
      {
        src: "/images/campus-3.webp",
        video: 4531,
        alt: "Illustrative modern library lounge supporting online schooling and exam preparation",
        caption: "Online Schooling & Exam Readiness",
      },
      {
        src: "/images/campus-4.webp",
        video: 4794,
        alt: "Illustrative foreign education and visa consultation office",
        caption: "Foreign Education & Visa Consultations",
      },
    ],
    services: [
      "Academic and professional programmes",
      "Diploma, Degree, PGD and PhD programmes",
      "International school and language education",
      "Edexcel and Cambridge tuition",
      "National syllabus tuition",
      "Online schooling",
      "IELTS and SAT preparation",
      "Foreign education and visa consultations",
      "Workshops and seminars",
      "Teacher training",
      "Child and age care training",
    ],
    complianceNote:
      "Programme availability, awarding-body partnerships, and accreditation details are subject to confirmation by Charleston British Campus prior to public enrolment.",
    whatsappMessage:
      "Hello C.NET Holdings, I would like to enquire about programmes at Charleston British Campus.",
  },
  {
    id: "wellness",
    number: "02",
    slug: "future-mind-life-centre",
    whatsappNumber: "94712669669",
    whatsappDisplay: "+94 71 266 9669",
    email: "chaanwickramasinghe@gmail.com",
    phone: { display: "+94 71 266 9669", href: "tel:+94712669669" },
    name: "Future Mind Life Centre",
    industry: "Healthcare, Psychology & Wellness",
    shortDescription:
      "Psychology counselling, psychiatric care, life coaching, NLP, healing and meditation with Dr. Chaan Wickramasinghe — online worldwide and in person in Sri Lanka.",
    overview:
      "Future Mind Life Centre – Building Stronger Minds, Brighter Futures! Professional psychology and mental wellness services focused on emotional well-being, personal growth and healthier relationships, through compassionate guidance, counselling and personalised care.",
    internalPath: "/businesses/future-mind-life-centre",
    proposedSubdomain: "www.futuremindlife.com",
    externalUrl: "https://health.cnet-holdings.com",
    accentHex: "#23483E",
    highlightHex: "#DCE9DF",
    onHighlightHex: "#23483E",
    gradFrom: "#23483E",
    gradTo: "#4B7466",
    hlFrom: "#DCE9DF",
    hlTo: "#83A899",
    accentSecondaryHex: "#83A899",
    surfaceTint: "#FAF7F0",
    iconName: "HeartHandshake",
    heroImage: "/images/wellness-hero-wide.webp",
    logoPath: "/brand/divisions/futuremind-icon.webp",
    brandLogo: "/brand/divisions/futuremind-full.webp",
    logoBg: "#FFFFFF",
    coverImage: "/images/wellness-cover.webp",
    coverVideo: 43798,
    coverAlt: "Illustrative serene holistic psychology and wellness centre interior",
    gallery: [
      {
        src: "/images/wellness-1.webp",
        video: 6144,
        alt: "Illustrative private psychology counselling room with soft natural daylight",
        caption: "Private Counselling & Therapy Suites",
      },
      {
        src: "/images/wellness-2.webp",
        video: 1053,
        alt: "Illustrative sunlit meditation and yoga wellness studio",
        caption: "Meditation, Yoga & Relaxation Spaces",
      },
      {
        src: "/images/wellness-3.webp",
        video: 36162,
        alt: "Illustrative compassionate couple and family wellness consultation",
        caption: "Individual, Couple & Family Support",
      },
      {
        src: "/images/wellness-4.webp",
        video: 4874,
        alt: "Illustrative calm child and family supportive therapy space",
        caption: "Child & Family Supportive Care Space",
      },
    ],
    services: [
      "Psychology counselling",
      "Psychiatric and mental health care",
      "Online counselling for Sri Lankans overseas",
      "Life coaching",
      "NLP practitioner",
      "Healing and energy work",
      "Spiritual healing and mentorship",
      "Holistic healing",
      "Meditation and mindfulness",
      "Child, couple and family counselling",
      "Yoga and sports therapy",
      "Support for children with special needs",
      "Psychiatric medicine & psychological counselling",
      "Treatment for mental health conditions",
      "Special treatment planning",
      "Individual, sports & sex counselling",
      "Autism & special needs child training",
      "Bhavana & mental relaxation programmes",
      "Yoga, Reiki, Aura & healing",
      "Quantum & Kundalini healing treatments",
      "Spiritual event management",
      "Nutrition advising",
      "Business advising",
      "Insurance advising",
    ],
    complianceNote:
      "Clinical qualifications, practitioner registrations, and service scope will be verified prior to public launch. Future Mind Life Centre does not guarantee medical outcomes; please do not submit sensitive medical records through general website forms.",
    whatsappMessage:
      "Hello C.NET Holdings, I would like to enquire about consultation scheduling at Future Mind Life Centre.",
  },
  {
    id: "travel",
    number: "03",
    slug: "travel-lanka-tours",
    whatsappNumber: "94712669669",
    whatsappDisplay: "+94 71 266 9669",
    facebookUrl: "https://www.facebook.com/travellankaholidays",
    name: "Travel Lanka Tours",
    industry: "Travel, Tourism & Hospitality",
    shortDescription:
      "Curated inbound and outbound tours, airfare enquiries, hotel reservations, event management, and outdoor adventures.",
    overview:
      "Discover Sri Lanka with Travel Lanka Tours! Explore breathtaking destinations, beautiful beaches, rich culture and unforgettable adventures, with personalised tours, comfortable transportation and reliable service.",
    internalPath: "/businesses/travel-lanka-tours",
    proposedSubdomain: "travel.cnet-holdings.com",
    externalUrl: "https://travel.cnet-holdings.com",
    accentHex: "#073D40",
    highlightHex: "#E3AB59",
    onHighlightHex: "#073D40",
    gradFrom: "#073D40",
    gradTo: "#167D8D",
    hlFrom: "#E3AB59",
    hlTo: "#EEC488",
    accentSecondaryHex: "#167D8D",
    surfaceTint: "#FFF5E6",
    iconName: "Compass",
    heroImage: "/images/travel-hero-wide.webp",
    logoPath: "/brand/divisions/travel-icon.webp",
    brandLogo: "/brand/divisions/travel-full.webp",
    logoBg: "#FFFFFF",
    coverImage: "/images/travel-cover.webp",
    coverVideo: 5369,
    coverAlt: "Illustrative aerial sunrise view of Sigiriya Lion Rock and Sri Lankan rainforest",
    gallery: [
      {
        src: "/images/travel-1.webp",
        video: 11193,
        alt: "Illustrative view of Nine Arch Bridge in Ella, Sri Lanka at sunrise",
        caption: "Hill Country & Heritage Expeditions",
      },
      {
        src: "/images/travel-2.webp",
        video: 44498,
        alt: "Illustrative tropical Sri Lankan golden beach and turquoise ocean at sunset",
        caption: "Coastal Escapes & Surfing Destinations",
      },
      {
        src: "/images/travel-3.webp",
        video: 10999,
        alt: "Illustrative Sri Lankan wildlife safari with wild elephants near a tranquil lake",
        caption: "Wildlife Safaris & Outdoor Adventure",
      },
      {
        src: "/images/travel-4.webp",
        video: 38901,
        alt: "Illustrative southern Sri Lanka coastal surfing bay at sunset",
        caption: "Coastal Surfing & Tropical Adventure",
      },
    ],
    services: [
      "Inbound and outbound tours",
      "Travel and transport",
      "Airfare enquiries",
      "Hotel reservations",
      "Event management",
      "Adventure tourism",
      "Camping and hiking",
      "Surfing",
    ],
    complianceNote:
      "Destination photography is illustrative of Sri Lankan and international travel experiences and does not represent company-owned resorts or properties.",
    whatsappMessage:
      "Hello C.NET Holdings, I would like to plan a trip or enquire with Travel Lanka Tours.",
  },
  {
    id: "engineering",
    number: "04",
    slug: "engineering-construction",
    whatsappNumber: "94712669669",
    whatsappDisplay: "+94 71 266 9669",
    name: "C.NET Engineering & Construction Homes",
    industry: "Engineering & Infrastructure",
    shortDescription:
      "Durable, modern and affordable homes, commercial buildings and civil engineering — plus electrical services and engine, generator and motor repairs.",
    overview:
      "C.NET Engineering & Construction Homes is a subsidiary of C.NET Holdings (Pvt) Ltd., specialising in high-quality engineering, construction and housing solutions — building durable, modern and affordable homes that turn your dreams into reality.",
    internalPath: "/businesses/engineering-construction",
    proposedSubdomain: "engineering.cnet-holdings.com",
    externalUrl: "https://engineering.cnet-holdings.com",
    accentHex: "#141719",
    highlightHex: "#B58B5C",
    onHighlightHex: "#141719",
    gradFrom: "#141719",
    gradTo: "#343B42",
    hlFrom: "#B58B5C",
    hlTo: "#CDA77B",
    accentSecondaryHex: "#343B42",
    surfaceTint: "#F3F2EF",
    iconName: "HardHat",
    heroImage: "/images/engineering-hero-wide.webp",
    logoPath: "/brand/divisions/engineering-icon.webp",
    brandLogo: "/brand/divisions/engineering-full.webp",
    logoBg: "#FFFFFF",
    coverImage: "/images/engineering-cover.webp",
    coverVideo: 25480,
    coverAlt: "Illustrative modern steel-frame commercial building under twilight construction",
    gallery: [
      {
        src: "/images/engineering-1.webp",
        video: 23170,
        alt: "Illustrative engineers reviewing architectural blueprints on a modern construction site",
        caption: "Engineering Supervision & Site Delivery",
      },
      {
        src: "/images/engineering-2.webp",
        video: 23493,
        alt: "Illustrative industrial power generator and electrical switchgear hall",
        caption: "Power Generators, Motors & Electrical Systems",
      },
      {
        src: "/images/engineering-3.webp",
        video: 31450,
        alt: "Illustrative contemporary commercial and residential building facade at dusk",
        caption: "Industrial & Residential Construction",
      },
      {
        src: "/images/engineering-4.webp",
        video: 17675,
        alt: "Illustrative heavy engine and electric motor engineering workshop",
        caption: "Heavy Engine & Electric Motor Maintenance",
      },
    ],
    services: [
      "Residential homes (modern & luxury)",
      "Commercial buildings",
      "Construction and civil engineering",
      "Renovation and remodelling",
      "Industrial building construction",
      "Electrical services",
      "Engineering services",
      "Engine repairs",
      "Generator repairs",
      "Motor repairs",
    ],
    complianceNote:
      "Engineering and architectural imagery is illustrative of sector capabilities and does not depict completed C.NET Engineering & Construction portfolio projects.",
    whatsappMessage:
      "Hello C.NET Holdings, I would like to request a technical consultation from C.NET Engineering & Construction Homes.",
  },
];

export function getBusinessHref(division: BusinessDivision): string {
  return USE_SUBDOMAINS ? division.externalUrl : division.internalPath;
}

export function getBusinessBySlug(slug: string): BusinessDivision | undefined {
  return BUSINESS_DIVISIONS.find((b) => b.slug === slug);
}

/** Contact details for a division: its own email/phone first, then the group's. */
export function getDivisionContact(d: BusinessDivision) {
  const phones = d.phone
    ? [d.phone, ...COMPANY.phones.filter((p) => p.href !== d.phone!.href)]
    : COMPANY.phones;
  return { email: d.email ?? COMPANY.email, phones, facebookUrl: d.facebookUrl };
}

/** Email that should receive enquiries for a division name (used by the contact form). */
export function getEmailForDivisionName(name: string) {
  return BUSINESS_DIVISIONS.find((b) => b.name === name)?.email ?? COMPANY.email;
}

/** WhatsApp link for a division's own number. */
export function divisionWhatsAppUrl(d: BusinessDivision, message = d.whatsappMessage): string {
  return `https://wa.me/${d.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Divisions that show a booking / inquiry form instead of the generic contact form. */
export const BOOKING_FORM_SLUGS: BusinessSlug[] = ["future-mind-life-centre", "travel-lanka-tours", "charleston-british-campus"];
