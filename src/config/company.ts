export interface GlobalLocation {
  id: string;
  city: string;
  country: string;
  regionLabel: string;
  coordinates: [number, number];
  note: string;
}

export const COMPANY = {
  legalName: "C.NET HOLDINGS (PVT) LTD.",
  shortName: "C.NET Holdings",
  tagline: "Connect. Innovate. Grow.",
  subTagline: "Dream · Learn · Explore",
  brandMessage: "Your Trusted Partner for a Better Tomorrow.",
  domain: "https://www.cnet-holdings.com",
  email: "chaanwickramasinghe@gmail.com",
  logoPath: "/brand/cnet-logo-original.png",
  phones: [
    { display: "+94 71 266 9669", href: "tel:+94712669669" },
    { display: "+94 72 266 9669", href: "tel:+94722669669" },
    { display: "+94 76 006 9669", href: "tel:+94760069669" },
    { display: "+94 72 218 7987", href: "tel:+94722187987" },
  ],
  offices: [
    "Flower Road, Colombo 7, Sri Lanka",
    "York Mills Plaza, North York, Ontario, Canada",
  ],
  whatsappNumber: "94712669669",
  whatsappDisplay: "+94 71 266 9669",
  ceo: {
    name: "Dr. Chaan Wickramasinghe",
    title: "CEO / Managing Director",
    portraitPath: "/brand/ceo-portrait-dr-chaan.webp",
  },
  developerCredit: {
    label: "Designed & Developed by Harsh Apex Digital Solutions",
    url: "https://harshapex.com.lk",
  },
  values: [
    { title: "Innovation", description: "Pursuing modern methodologies, digital capability, and forward-thinking service delivery across every sector we serve." },
    { title: "Integrity", description: "Operating with transparency, ethical governance, and accountability in every client, institutional, and partner engagement." },
    { title: "Excellence", description: "Maintaining disciplined international quality benchmarks in education, wellness, hospitality, and engineering." },
    { title: "Collaboration", description: "Building enduring partnerships with educators, clinicians, travellers, engineers, and international stakeholders." },
    { title: "Global Connectivity", description: "Bridging opportunities across Sri Lanka, the United Kingdom, the UAE, and Canada to create cross-border value." },
  ],
  locations: [
    {
      id: "colombo",
      city: "Colombo",
      country: "Sri Lanka",
      regionLabel: "South Asia Hub",
      coordinates: [79.8612, 6.9271],
      note: "Flower Road, Colombo 7, Sri Lanka — Group coordination across education, wellness, hospitality, and engineering operations.",
    },
    {
      id: "london",
      city: "London",
      country: "United Kingdom",
      regionLabel: "European Presence",
      coordinates: [-0.1278, 51.5074],
      note: "International engagement supporting British academic pathways and cross-border corporate partnerships.",
    },
    {
      id: "uae",
      city: "UAE",
      country: "United Arab Emirates",
      regionLabel: "Middle East Presence",
      coordinates: [55.2708, 25.2048],
      note: "Regional connectivity supporting international business, travel, and advisory enquiries.",
    },
    {
      id: "toronto",
      city: "Toronto",
      country: "Canada",
      regionLabel: "North American Presence",
      coordinates: [-79.3832, 43.6532],
      note: "York Mills Plaza, North York, Ontario, Canada — Supporting international education pathways and global client relations.",
    },
  ] as GlobalLocation[],
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${COMPANY.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
