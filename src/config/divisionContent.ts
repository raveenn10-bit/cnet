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
  vision?: string;
  mission?: string;
  founder?: {
    name: string;
    roles: string[];
    image: string;
    bio: string[];
    missionPoints: string[];
    supportFor?: string[];
    serving?: string;
  };
  benefits?: string[];
  quote?: string;
  books?: {
    title: string;
    subtitle?: string;
    cover?: string;
    price?: string;
    tags?: string[];
    desc?: string;
  }[];
  units?: { name: string; tagline: string; points: string[]; anchor?: string }[];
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
      "Charleston British Campus provides quality Cambridge and Edexcel education, nurturing confident, knowledgeable, and creative students through dedicated teaching and a supportive learning environment.",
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
    books: [
      { title: "Edexcel IGCSE Biology", subtitle: "Topic Questions · Whole Syllabus Coverage", cover: "/books/igcse-biology.webp", tags: ["IGCSE", "Edexcel"], desc: "Exam-style questions that build understanding and improve exam technique." },
      { title: "Edexcel IGCSE Maths", subtitle: "Topic Questions · Whole Syllabus Coverage", cover: "/books/igcse-maths.webp", tags: ["IGCSE", "Edexcel"], desc: "Algebra, geometry, trigonometry and statistics — every topic, exam style." },
      { title: "Primary Checkpoint Mathematics", subtitle: "Modules Book · Grade 6", cover: "/books/checkpoint-maths-g6.webp", tags: ["Cambridge", "Grade 6"], desc: "Number skills, algebra, geometry, measurement and data handling." },
      { title: "Primary Checkpoint Science", subtitle: "Modules Book · Grade 6", cover: "/books/checkpoint-science-g6.webp", tags: ["Cambridge", "Grade 6"], desc: "Biology, chemistry, physics, earth & space and working scientifically." },
      { title: "Secondary Checkpoint English", subtitle: "Pass Papers Book · Grades 7, 8, 9", cover: "/books/checkpoint-english-pp.webp", tags: ["Cambridge", "20 Module Papers"], desc: "Lower secondary English past-paper practice with 20 module papers." },
      { title: "Primary Checkpoint Science", subtitle: "Pass Papers Book · Grades 3, 4, 5, 6", cover: "/books/checkpoint-science-pp.webp", tags: ["Cambridge", "50 Module Papers"], desc: "Primary science past-paper practice with 50 module papers." },
    ],
    units: [
      {
        name: "Charleston British Online School",
        tagline: "Grade 1 – 10 · Edexcel & Cambridge",
        points: ["All subjects online", "London O/L exam preparation", "IGCSE & GCSE pathways"],
        anchor: "online-school",
      },
      {
        name: "Charleston British Academy",
        tagline: "Individual & group classes · Grade 1 – 10",
        points: [
          "Maths, Science, English, ICT, French",
          "Biology, Chemistry, Physics",
          "Geography, Commerce, Economics",
          "SAT, Primary & Secondary Checkpoint, IGCSE, GCSE",
        ],
        anchor: "academy",
      },
      {
        name: "Charleston Book Store",
        tagline: "Study books & past papers",
        points: [
          "IGCSE & GCSE topical question books — whole syllabus",
          "Past papers books",
          "Primary & Secondary Checkpoint English, Science, Maths module books",
        ],
        anchor: "book-store",
      },
    ],
    ctaTitle: "Admissions Open! Enrol Today and Give Your Child a Brighter Future!",
    ctaLabel: "Enrol today",
  },
  "future-mind-life-centre": {
    heroLines: ["Transform your mind.", "Heal your soul."],
    heroIntro:
      "A holistic approach for a balanced and meaningful life — psychology counselling, psychiatric care, life coaching and healing with Dr. Chaan Wickramasinghe. Online worldwide, in person in Sri Lanka.",
    shortName: "Future Mind",
    marquee: ["Psychology Counselling", "Psychiatric Care", "Life Coaching", "NLP Practitioner", "Spiritual Healing", "Meditation & Mindfulness", "Online Worldwide"],
    statement: "Building Stronger Minds, Brighter Futures!",
    story: [
      "We provide professional psychology and mental wellness services focused on emotional well-being, personal growth, and healthier relationships. Through compassionate guidance, psychological support, counselling, and personalised care, we help individuals and families navigate life's challenges and discover their inner strength.",
      "Future Mind Life Centre brings together modern psychiatric knowledge, psychological counselling, holistic healing and spiritual wisdom — a unique, integrated approach to help you overcome emotional, psychological and personal challenges.",
      "Sessions are personal, one-on-one and confidential, available online for clients anywhere in the world — especially Sri Lankans living overseas — and in person in Sri Lanka.",
    ],
    pillars: [
      { title: "Science + Spirituality", text: "A unique blend of evidence-based psychiatric care and holistic, spiritual healing." },
      { title: "Personal & Confidential", text: "Personalised one-on-one sessions in a safe, secure and culturally sensitive space." },
      { title: "Online Worldwide", text: "Connect from anywhere — online sessions for Sri Lankans in the UK, Canada, Australia and beyond." },
      { title: "Lasting Change", text: "Proven transformation methods focused on confidence, wellbeing and positive life change." },
    ],
    process: [
      { title: "Reach Out", text: "Call or WhatsApp +94 71 266 9669 to book your personal consultation." },
      { title: "First Session", text: "An unhurried, confidential consultation — online or in person." },
      { title: "Personal Plan", text: "A tailored mix of counselling, coaching, healing and mindfulness." },
      { title: "Transform", text: "Ongoing support as you build a healthier mind and a happier life." },
    ],
    serviceDetails: {
      "Psychology counselling": "Emotional support, stress management and mental wellness — overcome anxiety, stress and depression, and manage emotions and relationships.",
      "Psychiatric and mental health care": "Professional assessment and evidence-based care for anxiety and stress, depression, emotional imbalance, trauma and life transitions.",
      "Online counselling for Sri Lankans overseas": "Wherever you are in the world — convenient, confidential and culturally sensitive online sessions from someone who understands you.",
      "Life coaching": "Goal setting and clarity, confidence building, career and personal growth, and mindset transformation.",
      "NLP practitioner": "Neuro-Linguistic Programming to reprogram limiting beliefs, improve communication, build success habits and achieve peak performance.",
      "Healing and energy work": "Energy balancing, emotional release, inner peace restoration and trauma healing.",
      "Spiritual healing and mentorship": "Reconnect with your inner peace — self-awareness, higher consciousness guidance and purpose discovery.",
      "Holistic healing": "Body, mind and spirit in harmony — boost energy and vitality and promote natural healing.",
      "Meditation and mindfulness": "Reduce stress and anxiety, achieve mental clarity, enhance focus and experience inner peace.",
      "Child, couple and family counselling": "Support for relationship and family challenges at every stage of life.",
      "Yoga and sports therapy": "Movement-based therapy supporting physical and mental wellbeing.",
      "Support for children with special needs": "Gentle, structured support for children and their families.",
      "Psychiatric medicine & psychological counselling": "Psychiatric medicine combined with psychological counselling — assessment, treatment and ongoing support in one place.",
      "Treatment for mental health conditions": "Stress, anxiety, depression, OCD, PTSD, bipolar disorder, addiction, trauma, food and sleeping problems, thinking, talking and listening difficulties, and behavioural and personality disorders.",
      "Special treatment planning": "Personalised, structured treatment plans built around each person's needs, goals and circumstances.",
      "Individual, sports & sex counselling": "Confidential counselling for individuals, athletes and sexual health and relationship concerns.",
      "Autism & special needs child training": "Structured training and support for children with autism and special needs, with guidance for parents.",
      "Bhavana & mental relaxation programmes": "Bhavana (meditation) and guided relaxation programmes to calm the mind and restore balance.",
      "Yoga, Reiki, Aura & healing": "Yoga, Reiki, aura cleansing and energy healing for body, mind and spirit.",
      "Quantum & Kundalini healing treatments": "Holistic quantum and Kundalini healing treatments supporting energy, awareness and inner balance.",
      "Spiritual event management": "Planning and running spiritual retreats, gatherings and wellness events.",
      "Nutrition advising": "Practical nutrition guidance supporting mental and physical wellbeing.",
      "Business advising": "Advice for business owners on growth, decision-making, leadership and work-life balance.",
      "Insurance advising": "Guidance on choosing the right insurance cover for you and your family.",
    },
    ctaTitle: "Your Mind Matters. Your Well-being Comes First. Your Future Begins Here!",
    ctaLabel: "Reach out today – take the first step",
    founder: {
      name: "Dr. Chaan Wickramasinghe",
      roles: ["Consultant Psychiatrist & Counsellor", "Life Coach", "NLP Practitioner", "Healer", "Spiritual Mentor"],
      image: "/images/dr-chaan-wellness.webp",
      bio: [
        "Dr. Chaan Wickramasinghe is a dedicated professional combining modern psychiatric knowledge with holistic healing and spiritual wisdom.",
        "With years of experience guiding individuals through emotional, psychological and personal challenges, he offers a unique integrated approach that transforms lives at every level.",
      ],
      missionPoints: [
        "Overcome mental and emotional barriers",
        "Discover your true potential",
        "Live a balanced and meaningful life",
      ],
      supportFor: [
        "Stress, anxiety & depression",
        "Mood & emotional difficulties",
        "Relationship & family challenges",
        "Trauma & PTSD",
        "Sleep & behavioural problems",
        "OCD & bipolar disorder",
        "Addiction",
        "Food & eating problems",
        "Thinking, talking & listening difficulties",
        "Personality disorders",
      ],
      serving: "Online sessions worldwide · In-person sessions in Sri Lanka · Serving clients in Sri Lanka, UK, Canada & Australia",
    },
    benefits: [
      "Less stress & anxiety",
      "Greater self-awareness",
      "Improved health & wellbeing",
      "Inner peace & happiness",
      "Greater confidence",
      "Positive life changes",
    ],
    quote: "Small changes create big transformations.",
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
      "Discover Sri Lanka with Travel Lanka Tours! Explore breathtaking destinations, beautiful beaches, rich culture, and unforgettable adventures. We offer personalised tour experiences, comfortable transportation, and reliable service to make every journey special.",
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
    ctaTitle: "Travel with Confidence. Explore with Passion. Create Unforgettable Memories!",
    ctaLabel: "Book your Sri Lankan adventure today",
  },
  "engineering-construction": {
    heroLines: ["Building dreams.", "Creating better lives."],
    heroIntro:
      "Durable, modern and affordable homes, commercial buildings and civil engineering — backed by electrical services and engine, generator and motor repairs.",
    shortName: "C.NET Homes",
    marquee: ["Residential Homes", "Commercial Buildings", "Civil Engineering", "Renovation", "Electrical", "Generators & Engines"],
    statement: "Together, let's build a stronger, brighter future — from planning to completion.",
    story: [
      "C.NET Engineering & Construction Homes brings together a team of experienced engineers, skilled professionals and creative minds to design and construct superior homes and buildings.",
      "As a proud subsidiary of C.NET Holdings (Pvt) Ltd., we uphold the highest standards in every project — quality construction, on-time delivery, cost-effective solutions and sustainable living.",
    ],
    pillars: [
      { title: "Expertise & Experience", text: "Experienced engineers and skilled professionals on every project." },
      { title: "Superior Quality", text: "Durable materials and precise workmanship, built to last." },
      { title: "Timely Completion", text: "Clear planning, transparent process and on-time delivery." },
      { title: "Customer-Centric", text: "Innovative, cost-effective solutions designed around you." },
    ],
    process: [
      { title: "Consult", text: "Share your plans — a home, a building or a repair job." },
      { title: "Design & Plan", text: "Transparent proposal, design, schedule and budget." },
      { title: "Build", text: "Quality construction with supervision and safety at every stage." },
      { title: "Handover", text: "Final checks, handover and after-service support." },
    ],
    serviceDetails: {
      "Residential homes (modern & luxury)": "Contemporary, energy-efficient homes with high durability and comfortable living.",
      "Commercial buildings": "Offices, shops and complexes designed and built to specification.",
      "Construction and civil engineering": "Infrastructure projects and civil works delivered with engineering precision.",
      "Renovation and remodelling": "Transform your space — upgrades, extensions and complete remodels.",
      "Industrial building construction": "Factories, warehouses and industrial structures.",
      "Electrical services": "Wiring, switchgear, installations and electrical maintenance.",
      "Engineering services": "Technical engineering support, supervision and consultation.",
      "Engine repairs": "Diagnostics, overhauls and maintenance for heavy and light engines.",
      "Generator repairs": "Servicing, repair and maintenance of power generators.",
      "Motor repairs": "Rewinding, repair and maintenance of electric motors.",
    },
    ctaTitle: "Let's build your dream home together.",
    ctaLabel: "Request a consultation",
    vision:
      "To be the most trusted and innovative engineering and construction company in Sri Lanka and beyond, creating sustainable communities for a better tomorrow.",
    mission:
      "To deliver exceptional construction and housing solutions through quality, safety, innovation and integrity, while enriching the lives of our clients and communities.",
  },
};
