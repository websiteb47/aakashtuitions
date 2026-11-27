export const SITE_INFO = {
  name: "Aakash Bright Kids",
  tagline: "Learning from LKG to Graduation & Competitive Exams",
  phoneDisplay: "+91 77949 14477",
  phoneHref: "tel:+917794914477",
  whatsappNumber: "917794914477",
  whatsappBaseUrl: "https://wa.me/917794914477",
  locationShort: "Guntur, Andhra Pradesh",
  addressLine: "Aakash Bright Kids Tuition & Coaching Centre, Guntur, Andhra Pradesh, India",
  timings: "Mon – Sat: 6:30 AM – 8:30 PM | Sunday: Special Doubt & Test Sessions",
  email: "admissions@aakashbrightkids.in",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Guntur,Andhra+Pradesh,India&t=&z=13&ie=UTF8&iwloc=&output=embed",
  mapsExternalUrl:
    "https://www.google.com/maps/search/?api=1&query=Guntur+Andhra+Pradesh",
};

export function getWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    "Hello Aakash Bright Kids, I would like to enquire about admissions and batch details.";
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `${SITE_INFO.whatsappBaseUrl}?text=${text}`;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/methodology", label: "Methodology" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact Us" },
];

export type CourseItem = {
  id: string;
  name: string;
  description: string;
  subjects: string[];
  medium: "Telugu / English";
  highlight?: string;
};

export type CourseCategory = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  courses: CourseItem[];
};

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: "early-education",
    title: "Early Education",
    subtitle:
      "Joyful, nurturing foundational learning that builds curiosity, phonics fluency, and early number sense.",
    badge: "LKG & UKG",
    courses: [
      {
        id: "lkg",
        name: "LKG (Lower Kindergarten)",
        description:
          "Gentle introduction to alphabets, phonics, counting, storytelling, and fine-motor habits in a caring, safe environment.",
        subjects: [
          "English Phonics & Rhymes",
          "Telugu Varnamala",
          "Basic Numbers & Shapes",
          "General Awareness & Drawing",
        ],
        medium: "Telugu / English",
        highlight: "Activity-led & Care-Focused",
      },
      {
        id: "ukg",
        name: "UKG (Upper Kindergarten)",
        description:
          "Prepares young learners for primary school with confident reading, two-digit numbers, neat handwriting, and joyful classroom habits.",
        subjects: [
          "Reading & Sentence Building",
          "Telugu Reading & Writing",
          "Early Addition & Subtraction",
          "EVS & Conversation Skills",
        ],
        medium: "Telugu / English",
        highlight: "School-Readiness Bridge",
      },
    ],
  },
  {
    id: "school-education",
    title: "School Education",
    subtitle:
      "Structured concept-first tuition for State (AP SSC) and CBSE students with regular tests and personal follow-up.",
    badge: "Classes 1 – 10",
    courses: [
      {
        id: "classes-1-5",
        name: "Classes 1–5 (Primary Foundation)",
        description:
          "Builds rock-solid fundamentals in reading comprehension, arithmetic accuracy, handwriting, and daily homework discipline.",
        subjects: [
          "Mathematics",
          "English Grammar & Reading",
          "Telugu & Hindi",
          "Environmental Science (EVS)",
        ],
        medium: "Telugu / English",
        highlight: "Daily Homework & Concept Support",
      },
      {
        id: "classes-6-8",
        name: "Classes 6–8 (Middle School Concept Builder)",
        description:
          "Deepens analytical thinking in Science and Mathematics while introducing logical reasoning and early competitive foundations.",
        subjects: [
          "Mathematics",
          "Physical & Biological Science",
          "Social Studies",
          "English, Telugu & Hindi",
        ],
        medium: "Telugu / English",
        highlight: "Strong Conceptual Base",
      },
      {
        id: "classes-9-10",
        name: "Classes 9–10 (Board Exam Excellence)",
        description:
          "Intensive board preparation with chapter-wise tests, model question papers, answer-presentation coaching, and rank improvement tracking.",
        subjects: [
          "Mathematics (Paper I & II)",
          "Physics & Chemistry",
          "Biology",
          "Social Studies & Languages",
        ],
        medium: "Telugu / English",
        highlight: "SSC & CBSE Board Focus",
      },
    ],
  },
  {
    id: "intermediate",
    title: "Intermediate",
    subtitle:
      "Rigorous subject mastery for Junior and Senior Intermediate students balancing IPE board scores and entrance aptitude.",
    badge: "1st & 2nd Year",
    courses: [
      {
        id: "inter-1st-year",
        name: "Intermediate 1st Year (MPC / BiPC / CEC)",
        description:
          "Smooth transition from Class 10 to Intermediate depth with derivation clarity, problem-solving drills, and weekly cumulative tests.",
        subjects: [
          "Mathematics (1A & 1B) / Botany & Zoology",
          "Physics & Chemistry",
          "Commerce, Economics & Civics (CEC)",
          "English & Second Language",
        ],
        medium: "Telugu / English",
        highlight: "IPE + Foundation Sync",
      },
      {
        id: "inter-2nd-year",
        name: "Intermediate 2nd Year (MPC / BiPC / CEC)",
        description:
          "High-scoring board revision combined with timed mock examinations, error analysis, and dedicated doubt-clearing clinics.",
        subjects: [
          "Mathematics (2A & 2B) / Biology",
          "Physics & Chemistry",
          "Commerce, Accountancy & Economics",
          "English & Practical Guidance",
        ],
        medium: "Telugu / English",
        highlight: "Board + Entrance Readiness",
      },
    ],
  },
  {
    id: "degree-graduation",
    title: "Degree & Graduation",
    subtitle:
      "Focused undergraduate and graduate-level subject support tailored to semester syllabi, practicals, and core concepts.",
    badge: "UG & PG Support",
    courses: [
      {
        id: "degree-graduation-support",
        name: "Undergraduate & Graduate Subject Support",
        description:
          "Targeted mentoring for B.Sc, B.Com, B.A, and graduate learners who need clear conceptual explanations, problem-solving practice, and semester exam readiness.",
        subjects: [
          "B.Sc Mathematics, Physics & Chemistry",
          "Statistics & Computer Science Fundamentals",
          "B.Com Accounting, Finance & Taxation",
          "Core Degree & PG Exam Preparation",
        ],
        medium: "Telugu / English",
        highlight: "Semester & Backlog Support",
      },
    ],
  },
  {
    id: "competitive-exams",
    title: "Competitive Exams",
    subtitle:
      "Strategic coaching built on conceptual depth, speed, accuracy, and exam temperament for top entrance tests.",
    badge: "Entrances & Olympiads",
    courses: [
      {
        id: "iit-jee",
        name: "IIT-JEE Preparation (Foundation & Mains)",
        description:
          "Multi-concept problem solving in Physics, Chemistry, and Mathematics with daily practice sheets (DPPs), rank boosters, and mock test analytics.",
        subjects: [
          "Engineering Mathematics",
          "Mechanics, Electrodynamics & Modern Physics",
          "Physical, Organic & Inorganic Chemistry",
          "Full-Length CBT Practice Tests",
        ],
        medium: "Telugu / English",
        highlight: "Concept-to-Rank Coaching",
      },
      {
        id: "iiit-entrance",
        name: "IIIT Entrance Preparation (RGUKT & Foundation)",
        description:
          "Specialized preparation targeting RGUKT IIIT entrance patterns and Class 10 merit benchmarks with high-accuracy objective drills.",
        subjects: [
          "Core Mathematics & Problem Solving",
          "Physical Science (Physics & Chemistry)",
          "Biological Science",
          "Logical Reasoning & Timed Mock Tests",
        ],
        medium: "Telugu / English",
        highlight: "Targeted IIIT Track",
      },
      {
        id: "other-competitive",
        name: "Other Approved Competitive Exams",
        description:
          "Structured coaching for AP EAPCET / EAMCET, POLYCET, APRJC, Navodaya, Sainik School, and Mathematics/Science Olympiads.",
        subjects: [
          "Quantitative Aptitude & Logical Reasoning",
          "Physics, Chemistry & Mathematics / Biology",
          "Previous Years Question Paper Drills",
          "Speed & Accuracy Workshops",
        ],
        medium: "Telugu / English",
        highlight: "POLYCET • EAPCET • APRJC • Olympiads",
      },
    ],
  },
];

export const HOME_WHY_CHOOSE_US = [
  {
    title: "Experienced Teachers",
    description:
      "Dedicated subject specialists who explain every topic from the basics and adapt to each student's pace in Telugu or English medium.",
    icon: "award" as const,
  },
  {
    title: "Individual Attention",
    description:
      "Small, focused batches ensure every learner is noticed, guided personally, and encouraged to ask questions freely.",
    icon: "users" as const,
  },
  {
    title: "Concept-Based Learning",
    description:
      "We move beyond rote memorization so students truly understand the 'why' behind every formula, rule, and principle.",
    icon: "lightbulb" as const,
  },
  {
    title: "Regular Tests and Progress Reports",
    description:
      "Weekly topic assessments and transparent parent progress reports help spot learning gaps early and build steady confidence.",
    icon: "chart" as const,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "My daughter joined in Class 8 when she struggled with Mathematics. Within a few months at Aakash Bright Kids, her fear disappeared and she scored 96% in her Class 10 Board Exams.",
    author: "Smt. Padmavathi R.",
    role: "Parent of Class 10 Student, Guntur",
  },
  {
    quote:
      "The teachers explain Intermediate Physics and Maths in such a clear, step-by-step way. Weekly tests and personal doubt sessions helped me gain confidence for JEE Mains.",
    author: "Karthikeya V.",
    role: "Intermediate 2nd Year & IIT-JEE Aspirant",
  },
  {
    quote:
      "As working parents, we deeply appreciate the safe atmosphere and regular progress updates. Both Telugu and English clarity helped our son improve across every subject.",
    author: "Sri Srinivas Rao K.",
    role: "Parent of Class 6 Student, Guntur",
  },
];

export const METHODOLOGY_PILLARS = [
  {
    step: "01",
    title: "Concept-Based Teaching",
    summary:
      "Every chapter begins with foundational intuition, real-life examples, and visual board explanations before moving to textbook problems.",
    points: [
      "Strong fundamentals from LKG phonics to Degree & JEE derivations",
      "Bilingual clarity available in both Telugu and English mediums",
      "Structured chapter notes for effortless revision",
    ],
  },
  {
    step: "02",
    title: "Individual Attention",
    summary:
      "No student is left behind in a crowded hall. Mentors actively observe classwork, notebook discipline, and comprehension daily.",
    points: [
      "Controlled batch sizes for meaningful teacher-student interaction",
      "Pace adjusted for shy, foundational, or advanced learners",
      "Direct mentor check-ins after every unit test",
    ],
  },
  {
    step: "03",
    title: "Practice Sessions",
    summary:
      "Knowledge turns into exam confidence only through guided, consistent practice inside and outside the classroom.",
    points: [
      "Daily supervised worksheets and problem-solving drills",
      "Graded difficulty progression from basic to competitive level",
      "Answer-writing and presentation practice for board exams",
    ],
  },
  {
    step: "04",
    title: "Regular Assessments",
    summary:
      "Frequent, low-stress weekly and monthly tests build exam stamina and remove last-minute test anxiety.",
    points: [
      "Weekly chapter quizzes and cumulative monthly tests",
      "Board-pattern model exams and OMR/CBT competitive mocks",
      "Detailed paper review showing exact marks lost and why",
    ],
  },
  {
    step: "05",
    title: "Student Progress Tracking",
    summary:
      "Parents stay informed at every milestone with clear performance records, attendance insights, and actionable improvement plans.",
    points: [
      "Periodic progress cards shared directly with parents",
      "Subject-wise strength and gap identification",
      "Targeted remedial plans before major school or board exams",
    ],
  },
  {
    step: "06",
    title: "Doubt Clarification",
    summary:
      "Students are encouraged to ask every question—big or small—until the concept clicks completely.",
    points: [
      "Dedicated post-class and weekend doubt-clearing clinics",
      "One-on-one help for missed classes or tough topics",
      "Supportive environment where asking doubts is celebrated",
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: "Experienced Faculty",
    description:
      "Learn from seasoned educators who bring deep subject expertise across Primary, High School, Intermediate, Degree, and IIT-JEE / IIIT entrance coaching.",
    highlight: "Dedicated Subject Specialists",
  },
  {
    title: "Personal Attention",
    description:
      "Every student receives individual mentoring, notebook checks, and customized guidance tailored to their unique strengths and learning needs.",
    highlight: "Small Batch Mentoring",
  },
  {
    title: "Flexible Learning Support",
    description:
      "Convenient batch timings, bilingual instruction in Telugu and English mediums, and extra catch-up sessions ensure school and college schedules stay stress-free.",
    highlight: "Telugu & English Mediums",
  },
  {
    title: "Exam-Focused Preparation",
    description:
      "Systematic syllabus completion, model question papers, time-management strategies, and competitive problem drills maximize board and entrance scores.",
    highlight: "Boards + Entrances",
  },
  {
    title: "Safe and Trusted Learning Environment",
    description:
      "A disciplined, warm, and respectful campus in Guntur where young children and senior students alike feel secure, motivated, and valued by parents.",
    highlight: "Parent-Trusted Campus",
  },
];

export const FACULTY_PROFILES = [
  {
    name: "Mathematics & IIT-JEE Wing",
    role: "Senior Faculty Team",
    qualification: "M.Sc. Mathematics / B.Tech Educators",
    experience: "10+ Years Teaching Experience",
    focus:
      "Specialists in School Maths, Intermediate MPC, Degree Mathematics, and IIT-JEE / IIIT problem solving.",
  },
  {
    name: "Physical & Biological Sciences Wing",
    role: "Science & BiPC Mentors",
    qualification: "M.Sc. Physics, Chemistry & Life Sciences",
    experience: "8+ Years Teaching Experience",
    focus:
      "Hands-on conceptual clarity for Classes 6–10, Intermediate Physics/Chemistry/Biology, and EAPCET/IIIT preparation.",
  },
  {
    name: "Early & Primary Foundation Wing",
    role: "LKG – Class 5 Educators",
    qualification: "B.Ed. & Early Childhood Specialists",
    experience: "7+ Years Teaching Experience",
    focus:
      "Patient, caring mentors guiding phonics, bilingual reading (Telugu & English), handwriting, and arithmetic.",
  },
  {
    name: "Commerce, Languages & Degree Wing",
    role: "UG & Humanities Faculty",
    qualification: "M.Com, M.A. English & Telugu Scholars",
    experience: "9+ Years Teaching Experience",
    focus:
      "Dedicated coaching for CEC, B.Com Accounting & Finance, English grammar, and Telugu literature.",
  },
];

export type GalleryCategory =
  | "All"
  | "Classroom Photos"
  | "Teaching Activities"
  | "Faculty Photos"
  | "Student Activities";

export type GalleryPhoto = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  caption: string;
  permissionNote?: string;
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "classroom-1",
    title: "Bright & Organized Study Classroom",
    category: "Classroom Photos",
    image: "/images/gallery-classroom.jpg",
    caption:
      "Well-lit, distraction-free classrooms in Guntur designed for focused daily learning and small-group interaction.",
  },
  {
    id: "classroom-2",
    title: "Interactive Whiteboard Learning Hall",
    category: "Classroom Photos",
    image: "/images/hero-learning.jpg",
    caption:
      "Spacious seating arrangement giving every student a clear view of the board and comfortable posture during classes.",
  },
  {
    id: "teaching-1",
    title: "One-on-One Notebook & Concept Guidance",
    category: "Teaching Activities",
    image: "/images/gallery-teaching.jpg",
    caption:
      "Faculty checking individual steps, clarifying doubts on the spot, and reinforcing problem-solving habits.",
  },
  {
    id: "teaching-2",
    title: "Concept-First Board Explanations",
    category: "Teaching Activities",
    image: "/images/hero-learning.jpg",
    caption:
      "Step-by-step concept demonstrations with active student participation across Telugu and English mediums.",
  },
  {
    id: "faculty-1",
    title: "Dedicated Aakash Bright Kids Faculty",
    category: "Faculty Photos",
    image: "/images/gallery-faculty.jpg",
    caption:
      "Our approachable and experienced mentors committed to academic excellence and personal student care.",
  },
  {
    id: "student-1",
    title: "Guided Practice & Activity Session",
    category: "Student Activities",
    image: "/images/gallery-student-activity.jpg",
    caption:
      "Young learners building confidence through collaborative worksheets, flashcards, and mentored practice.",
    permissionNote: "Shared with parent/guardian permission",
  },
];
