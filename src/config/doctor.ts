import { COMPANY } from "@/config/company";

export const DOCTOR_BASE = "/dr-chaan-wickramasinghe" as const;

export const DOCTOR = {
  name: "Dr. Chaan Wickramasinghe",
  title: "Consultant Psychiatrist & Counsellor",
  roles: ["Consultant Psychiatrist & Counsellor", "Life Coach", "NLP Practitioner", "Healer & Spiritual Mentor", "CEO / Managing Director, C.NET Holdings"],
  tagline: "Compassionate mental health care for a balanced, meaningful life.",
  portrait: "/brand/ceo-portrait-dr-chaan.webp",
  clinicalPortrait: "/images/dr-chaan-wellness.webp",
  phone: { display: "+94 71 266 9669", href: "tel:+94712669669" },
  phones: COMPANY.phones,
  whatsapp: "94712669669",
  email: COMPANY.email,
  location: "Flower Road, Colombo 7, Sri Lanka",
  practice: { name: "Future Mind Life Centre", href: "/businesses/future-mind-life-centre" },
  serving: ["Sri Lanka", "United Kingdom", "Canada", "Australia", "UAE"],
  nav: [
    { label: "Home", href: DOCTOR_BASE },
    { label: "About", href: `${DOCTOR_BASE}/about` },
    { label: "Services", href: `${DOCTOR_BASE}/services` },
    { label: "Consultations", href: `${DOCTOR_BASE}/consultations` },
    { label: "Contact", href: `${DOCTOR_BASE}/contact` },
  ],
};

export const waLink = (msg = "Hello Dr. Chaan, I would like to book a consultation.") =>
  `https://wa.me/${DOCTOR.whatsapp}?text=${encodeURIComponent(msg)}`;

export const CONDITIONS = [
  "Stress", "Anxiety", "Depression", "OCD", "PTSD", "Bipolar disorder", "Addiction", "Trauma",
  "Food & eating problems", "Sleeping problems", "Thinking difficulties", "Talking & listening difficulties",
  "Behavioural disorders", "Personality disorders", "Relationship & family challenges", "Burnout & work pressure",
];

/** Complete list of services offered by Dr. Chaan Wickramasinghe / Future Mind Life Centre */
export const ALL_SERVICES = [
  "Psychiatric medicine & psychological counselling",
  "Life coaching",
  "NLP practitioner",
  "Business advising",
  "Insurance advising",
  "Nutrition advising",
  "Spiritual event management",
  "Bhavana & mental relaxation programmes",
  "Special treatment planning",
  "Child counselling",
  "Couple counselling",
  "Family counselling",
  "Sports counselling",
  "Individual counselling",
  "Sex counselling",
  "Autism & special needs child training",
  "Yoga",
  "Reiki",
  "Aura healing",
  "Healing & energy work",
  "Quantum & Kundalini healing treatments",
  "Meditation & mindfulness",
  "Online counselling worldwide",
];

export const SERVICES = [
  {
    slug: "psychiatric-care",
    title: "Psychiatric & Mental Health Care",
    icon: "Stethoscope",
    short: "Professional assessment and evidence-based care for anxiety, depression, trauma and emotional imbalance.",
    points: ["Comprehensive mental health assessment", "Personalised treatment planning", "Ongoing review and follow-up", "Coordination with family where helpful"],
  },
  {
    slug: "counselling",
    title: "Psychological Counselling",
    icon: "MessageCircleHeart",
    short: "Confidential one-to-one counselling for stress, emotions, relationships and everyday mental wellness.",
    points: ["Stress and anxiety management", "Emotional regulation", "Grief and life transitions", "Relationship difficulties"],
  },
  {
    slug: "family",
    title: "Child, Couple & Family Counselling",
    icon: "Users",
    short: "Supportive sessions for children, couples and families at every stage of life.",
    points: ["Couple and marital counselling", "Parenting guidance", "Child and adolescent support", "Autism & special needs child training"],
  },
  {
    slug: "online",
    title: "Online Counselling Worldwide",
    icon: "Video",
    short: "Secure video sessions for clients overseas — especially Sri Lankans in the UK, Canada, Australia and the Middle East.",
    points: ["Sessions in Sinhala or English", "Flexible time zones", "Culturally sensitive care", "Same confidentiality as in person"],
  },
  {
    slug: "coaching",
    title: "Life Coaching & NLP",
    icon: "Compass",
    short: "Goal setting, confidence and Neuro-Linguistic Programming to replace limiting beliefs with lasting habits.",
    points: ["Clarity and goal setting", "Confidence building", "Career and personal growth", "NLP practitioner programmes"],
  },
  {
    slug: "holistic",
    title: "Holistic Healing & Mindfulness",
    icon: "Leaf",
    short: "Meditation, mindfulness and healing practices that bring body, mind and spirit into balance.",
    points: ["Bhavana & mental relaxation", "Yoga, Reiki & Aura healing", "Quantum & Kundalini treatments", "Spiritual event management"],
  },
];

export const STEPS = [
  { title: "Get in touch", text: "Call or WhatsApp +94 71 266 9669, or send a short request through the booking form." },
  { title: "Choose your session", text: "In person in Colombo or a secure online video consultation — wherever you are." },
  { title: "First consultation", text: "An unhurried, confidential conversation to understand your concerns and goals." },
  { title: "Your care plan", text: "A personal plan combining treatment, counselling, coaching and follow-up support." },
];

export const FAQS = [
  { q: "Is my consultation confidential?", a: "Yes. Everything you share is treated with strict confidentiality. Information is only shared with your consent, except where the law requires it to keep you or others safe." },
  { q: "Do you offer online consultations?", a: "Yes. Online video sessions are available worldwide and are especially popular with Sri Lankans living in the UK, Canada, Australia and the Middle East." },
  { q: "Which languages are sessions held in?", a: "Sessions are available in Sinhala and English." },
  { q: "How do I book an appointment?", a: "Call or WhatsApp +94 71 266 9669, email chaanwickramasinghe@gmail.com, or use the booking request form. You will be contacted to confirm a suitable date and time." },
  { q: "Do I need a referral?", a: "No referral is needed. You can contact the practice directly to arrange your first consultation." },
  { q: "What should I prepare for the first session?", a: "A short note of your main concerns, any current medicines and previous reports if you have them. Please bring these to the session rather than sending them through the website form." },
  { q: "Is this an emergency service?", a: "No. If you or someone else is in immediate danger, call 1990 (Suwa Seriya ambulance) or go to the nearest hospital. In Sri Lanka you can also call the National Mental Health Helpline on 1926." },
];

export const PRINCIPLES = [
  { title: "Evidence-based", text: "Modern psychiatric knowledge and proven therapeutic methods." },
  { title: "Whole-person care", text: "Mind, body and wellbeing considered together, not in isolation." },
  { title: "Confidential & safe", text: "A calm, private and non-judgemental space for every client." },
  { title: "Culturally sensitive", text: "Care that understands Sri Lankan families, values and language." },
];
