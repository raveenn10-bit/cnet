import type { BusinessSlug } from "./businesses";

export type Faq = { q: string; a: string };

export const DIVISION_FAQS: Record<BusinessSlug, Faq[]> = {
  "charleston-british-campus": [
    { q: "Which curricula does Charleston British Campus teach?", a: "We provide Cambridge and Edexcel education, including IGCSE, GCSE (London O/L), Cambridge Primary and Secondary Checkpoint, and SAT preparation, alongside national syllabus tuition." },
    { q: "Which grades do you teach?", a: "Classes are available from Grade 01 to Grade 10 (London O/L), for Edexcel and Cambridge students." },
    { q: "Do you offer online classes?", a: "Yes. Online classes are held via Zoom for local and international students, with flexible schedules — students join from Sri Lanka, the UAE, Saudi Arabia, the UK and beyond." },
    { q: "Do you offer programmes for adults?", a: "Yes. We offer academic and professional programmes including diplomas, degrees, PGD and PhD pathways, IELTS preparation, teacher training, and foreign education and visa consultations." },
    { q: "How do I enrol?", a: "Admissions are open. Call or WhatsApp +94 76 006 9669 or email charlestonbritishcollege@gmail.com, and our team will guide you through enrolment." },
  ],
  "future-mind-life-centre": [
    { q: "What services does Future Mind Life Centre offer?", a: "Psychiatric medicine and psychological counselling, life coaching, NLP practitioner services, child, couple, family, sports, individual and sex counselling, autism and special needs child training, Bhavana and relaxation programmes, yoga, Reiki, aura and holistic healing, and advisory services." },
    { q: "Which conditions can you help with?", a: "Stress, anxiety, depression, OCD, PTSD, bipolar disorder, addiction, trauma, food and sleeping problems, thinking, talking and listening difficulties, and behavioural and personality disorders." },
    { q: "Who will I see?", a: "Sessions are led by Dr. Chaan Wickramasinghe, Consultant Psychiatrist & Counsellor, life coach and NLP practitioner." },
    { q: "Can I have sessions online?", a: "Yes. Confidential online sessions are available worldwide — especially for Sri Lankans in the UK, Canada, Australia and the Middle East — and in-person sessions are held in Sri Lanka." },
    { q: "Are sessions confidential?", a: "Yes. All sessions are personal, one-to-one and strictly confidential." },
    { q: "How do I book an appointment?", a: "Call or WhatsApp +94 71 266 9669 or email chaanwickramasinghe@gmail.com. If you are in immediate danger, call 1990 or the National Mental Health Helpline 1926." },
  ],
  "travel-lanka-tours": [
    { q: "What tours does Travel Lanka Tours offer?", a: "Personalised tours across Sri Lanka — cultural heritage sites like Sigiriya, the hill country around Ella, Yala safaris, southern beaches, surfing, hiking and camping — as well as outbound international tours." },
    { q: "Can you arrange transport and hotels?", a: "Yes. We arrange comfortable private transport, airport transfers and round-tour vehicles, hotel reservations from boutique villas to beach resorts, and airfare enquiries." },
    { q: "Can my tour be customised?", a: "Yes. Every journey is personalised — tell us your dates, interests and budget and we design an itinerary around you." },
    { q: "Do you organise events?", a: "Yes. We plan and coordinate corporate and private events, as well as adventure and group trips." },
    { q: "How do I book?", a: "Call or WhatsApp +94 71 266 9669 with your travel dates and ideas, and we'll send you a tailored plan." },
  ],
  "engineering-construction": [
    { q: "What does C.NET Engineering & Construction Homes build?", a: "Modern and luxury residential homes, commercial and industrial buildings, and civil engineering works, plus renovation and remodelling." },
    { q: "Do you provide electrical and repair services?", a: "Yes. We offer electrical and engineering services, and engine, generator and motor repairs." },
    { q: "Do you handle a project from planning to completion?", a: "Yes. We work with you from planning and design through construction to handover." },
    { q: "Can you renovate an existing house?", a: "Yes. We carry out renovation and remodelling for homes and commercial spaces." },
    { q: "How do I get a quotation?", a: "Call or WhatsApp +94 71 266 9669 with details of your project to request a consultation and quotation." },
  ],
};
