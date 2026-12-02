import type { BusinessSlug } from "./businesses";

export interface DivisionContent {
  heroLines: [string, string];
  heroIntro: string;
  shortName: string;
  marquee: string[];
  statement: string;
  story: string[];
  pillars: { title: string; text: string }[];
  process: { title: string; text: string }[];
  serviceDetails: Record<string, string>;
  ctaTitle: string;
  ctaLabel: string;
}

export const DIVISION_CONTENT: Record<BusinessSlug, DivisionContent> = {
  "charleston-british-campus": {
    heroLines: ["Learn without", "limits."],
    heroIntro:
      "International curriculum tuition, professional qualifications and overseas education guidance — a British-inspired pathway to your future.",
    shortName: "Charleston",
    marquee: ["Edexcel & Cambridge", "IELTS & SAT", "Diploma to PhD", "Online Schooling", "Study Abroad"],
    statement:
      "Every learner deserves a clear pathway — from the classroom to a qualification, and from Sri Lanka to the world.",
    story: [
      "Charleston British Campus connects learners with structured academic and professional development programmes, combining international curriculum tuition, flexible online schooling and foreign education guidance.",
      "From young students preparing for Edexcel and Cambridge examinations to professionals pursuing diplomas, degrees and doctoral study, our campus is built around personal attention and international standards.",
    ],
    pillars: [
      { title: "International Curriculum", text: "Edexcel, Cambridge and national syllabus tuition delivered with structured lesson plans." },
      { title: "Flexible Learning", text: "Classroom and online schooling options designed around each student's schedule." },
      { title: "Global Pathways", text: "Guidance on foreign education, applications and visa consultations." },
      { title: "Lifelong Development", text: "Workshops, seminars, teacher training and professional qualifications." },
    ],
    process: [
      { title: "Consult", text: "Meet our advisors to understand your goals, level and preferred pathway." },
      { title: "Enrol", text: "Choose a programme, schedule and learning mode that fits you." },
      { title: "Learn", text: "Study with experienced tutors, mock exams and continuous feedback." },
      { title: "Progress", text: "Achieve your qualification and plan the next step — locally or abroad." },
    ],
    serviceDetails: {
      "Academic and professional programmes": "Structured programmes that build academic foundations and career-ready professional skills.",
      "Diploma, Degree, PGD and PhD programmes": "Higher education pathways from diploma level through to doctoral research.",
      "International school and language education": "International school curriculum and language programmes for confident global communication.",
      "Edexcel and Cambridge tuition": "Focused tuition for Edexcel and Cambridge O/L and A/L examinations.",
      "National syllabus tuition": "Subject tuition aligned with the Sri Lankan national curriculum.",
      "Online schooling": "Live, interactive online classes so students can learn from anywhere.",
      "IELTS and SAT preparation": "Exam strategy, practice tests and skills coaching for IELTS and SAT.",
      "Foreign education and visa consultations": "Advice on universities, applications and student visa processes overseas.",
      "Workshops and seminars": "Short-format sessions on study skills, careers and personal development.",
      "Teacher training": "Professional development programmes for current and aspiring educators.",
      "Child and age care training": "Practical training for careers in child care and elder care.",
    },
    ctaTitle: "Begin your academic journey.",
    ctaLabel: "Enquire about programmes",
  },
  "future-mind-life-centre": {
    heroLines: ["A calmer mind.", "A fuller life."],
    heroIntro:
      "Compassionate counselling, life coaching, meditation and holistic family support — in a calm, confidential space designed around you.",
    shortName: "Future Mind",
    marquee: ["Counselling", "Life Coaching", "Meditation", "Yoga", "Family Support", "NLP"],
    statement:
      "Wellbeing is not a destination — it is a practice. We walk beside you, one calm step at a time.",
    story: [
      "Future Mind Life Centre offers a calm, confidential environment dedicated to emotional wellbeing, psychological counselling, personal development and supportive complementary wellness practices.",
      "We support individuals, couples, children and families with care that respects privacy, dignity and each person's pace of growth.",
    ],
    pillars: [
      { title: "Confidential Care", text: "Private consultation suites and respectful, discreet support." },
      { title: "Whole-Person Approach", text: "Mind, body and lifestyle considered together through counselling and complementary practices." },
      { title: "For Every Stage", text: "Support for children, couples, families and individuals." },
      { title: "Growth-Focused", text: "Coaching and NLP to build motivation, clarity and resilience." },
    ],
    process: [
      { title: "Reach Out", text: "Contact us confidentially to share what kind of support you're looking for." },
      { title: "First Session", text: "An unhurried initial consultation to understand your needs." },
      { title: "Personal Plan", text: "A tailored plan combining counselling, coaching or wellness practices." },
      { title: "Ongoing Support", text: "Regular sessions and check-ins as you move forward." },
    ],
    serviceDetails: {
      "Mental health and psychiatric services": "Professional mental health support with referral to qualified practitioners where needed.",
      "Psychology counselling": "One-to-one counselling sessions in a safe, confidential setting.",
      "Motivation and life coaching": "Goal-setting and coaching to build direction, confidence and momentum.",
      "Child, couple and family counselling": "Support for relationships and family dynamics at every stage.",
      "Meditation and relaxation": "Guided practices to reduce stress and restore balance.",
      "Yoga and sports therapy": "Movement-based therapy supporting physical and mental wellbeing.",
      "NLP services": "Neuro-linguistic programming techniques for mindset and communication.",
      "Business and financial advising": "Practical guidance that supports clarity and wellbeing at work.",
      "Complementary therapy services": "Holistic therapies that complement conventional care.",
      "Support for children with special needs": "Gentle, structured support for children and their families.",
    },
    ctaTitle: "Take the first calm step.",
    ctaLabel: "Book a consultation",
  },
  "travel-lanka-tours": {
    heroLines: ["Discover the", "island of wonder."],
    heroIntro:
      "Curated inbound and outbound tours, hotels, airfares, events and outdoor adventures — seamless journeys across Sri Lanka and beyond.",
    shortName: "Travel Lanka",
    marquee: ["Sigiriya", "Ella", "Yala Safari", "Southern Beaches", "Surfing", "Hiking & Camping"],
    statement:
      "Ancient cities, misty highlands, wild safaris and golden coasts — we design journeys you'll remember for a lifetime.",
    story: [
      "Travel Lanka Tours crafts seamless Sri Lankan and international travel experiences — from cultural heritage journeys and coastal escapes to curated adventure tourism, transport logistics and event coordination.",
      "Whether you are visiting Sri Lanka for the first time or planning travel overseas, we handle the details so you can enjoy the journey.",
    ],
    pillars: [
      { title: "Tailor-Made Itineraries", text: "Every tour is shaped around your interests, pace and budget." },
      { title: "End-to-End Logistics", text: "Transport, hotels and airfare enquiries coordinated in one place." },
      { title: "Local Expertise", text: "Insider knowledge of Sri Lanka's heritage, nature and coastline." },
      { title: "Adventure Ready", text: "Hiking, camping, surfing and safari experiences for explorers." },
    ],
    process: [
      { title: "Dream", text: "Tell us where you'd like to go and the experiences you want." },
      { title: "Design", text: "We craft a personalised itinerary with transport and stays." },
      { title: "Confirm", text: "Review, refine and confirm your bookings with us." },
      { title: "Explore", text: "Travel with on-ground support from start to finish." },
    ],
    serviceDetails: {
      "Inbound and outbound tours": "Curated tours across Sri Lanka and to international destinations.",
      "Travel and transport": "Reliable private transport, transfers and round-tour vehicles.",
      "Airfare enquiries": "Assistance finding and arranging suitable flight options.",
      "Hotel reservations": "Stays from boutique villas to beachfront resorts, booked for you.",
      "Event management": "Planning and coordination for corporate and private events.",
      "Adventure tourism": "Safaris, rafting and outdoor experiences for thrill seekers.",
      "Camping and hiking": "Guided trails and camping in Sri Lanka's hills and forests.",
      "Surfing": "Surf trips and lessons on the island's famous southern and eastern breaks.",
    },
    ctaTitle: "Your next journey starts here.",
    ctaLabel: "Plan my trip",
  },
  "engineering-construction": {
    heroLines: ["Engineered to", "endure."],
    heroIntro:
      "Industrial and residential construction, electrical infrastructure and precision engine, generator and motor repairs — built on reliability.",
    shortName: "Engineering",
    marquee: ["Construction", "Electrical", "Generators", "Engines", "Motors", "Infrastructure"],
    statement:
      "From the foundation to the final switch, we deliver engineering that performs — safely, precisely and on time.",
    story: [
      "C.NET Engineering & Construction delivers dependable technical engineering, electromechanical maintenance, electrical services and structural construction for industrial and residential developments.",
      "Our team combines site supervision, workshop capability and electrical expertise to keep projects moving and machines running.",
    ],
    pillars: [
      { title: "Safety First", text: "Disciplined site practices and safety-conscious workmanship." },
      { title: "Technical Depth", text: "Electrical, mechanical and structural capability under one team." },
      { title: "Reliable Delivery", text: "Clear scheduling, supervision and communication at every stage." },
      { title: "Lasting Quality", text: "Durable materials and precise workmanship built to endure." },
    ],
    process: [
      { title: "Assess", text: "Site visit or equipment inspection to define the scope." },
      { title: "Plan", text: "Transparent proposal, schedule and technical approach." },
      { title: "Build & Repair", text: "Skilled execution with supervision and quality checks." },
      { title: "Handover", text: "Testing, commissioning and after-service support." },
    ],
    serviceDetails: {
      "Engine repairs": "Diagnostics, overhauls and maintenance for heavy and light engines.",
      "Generator repairs": "Servicing, repair and maintenance of power generators.",
      "Motor repairs": "Rewinding, repair and maintenance of electric motors.",
      "Electrical services": "Wiring, switchgear, installations and electrical maintenance.",
      "Engineering services": "Technical engineering support, supervision and consultation.",
      "Industrial building construction": "Factories, warehouses and commercial structures built to specification.",
      "Residential construction": "Quality homes and residential developments from foundation to finish.",
    },
    ctaTitle: "Let's build something that lasts.",
    ctaLabel: "Request a consultation",
  },
};
