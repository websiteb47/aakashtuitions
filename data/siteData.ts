export const SITE_INFO = {
  name: "Aakash Bright Kids",
  tagline: "Learning from LKG to Graduation & Competitive Exams",
  phoneDisplay: "+91 77949 14477",
  phoneHref: "tel:+917794914477",
  whatsappNumber: "917794914477",
  whatsappBaseUrl: "https://wa.me/917794914477",
  locationShort: "Guntur, Andhra Pradesh",
  addressLine: "1-on-1 Home Tuition Service across Guntur, Andhra Pradesh, India",
  timings: "Mon – Sun: Flexible Home Visit Timings (6:00 AM – 9:00 PM)",
  email: "admissions@aakashbrightkids.in",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3829.206873510408!2d80.44107797514103!3d16.312370584403233!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDE4JzQ0LjUiTiA4MMKwMjYnMzcuMiJF!5e0!3m2!1sen!2sin!4v1796103383762!5m2!1sen!2sin",
  mapsExternalUrl:
    "https://www.google.com/maps/search/?api=1&query=16.312370584403233,80.44107797514103",
};

export function getWhatsAppLink(customMessage?: string): string {
  const defaultMsg =
    "Hello Aakash Bright Kids, I would like to enquire about 1-on-1 home tuition in Guntur.";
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
      "Gentle, caring 1-on-1 home tuition that builds curiosity, phonics fluency, handwriting, and early number sense right at home.",
    badge: "LKG & UKG",
    courses: [
      {
        id: "lkg",
        name: "LKG (Lower Kindergarten)",
        description:
          "Patient home tutor guidance for alphabets, phonics, counting, storytelling, and fine-motor habits in the comfort and safety of your home.",
        subjects: [
          "English Phonics & Rhymes",
          "Telugu Varnamala",
          "Basic Numbers & Shapes",
          "General Awareness & Drawing",
        ],
        medium: "Telugu / English",
        highlight: "1-on-1 Home Care",
      },
      {
        id: "ukg",
        name: "UKG (Upper Kindergarten)",
        description:
          "Prepares young learners for primary school with confident reading, two-digit numbers, neat handwriting, and joyful home study habits.",
        subjects: [
          "Reading & Sentence Building",
          "Telugu Reading & Writing",
          "Early Addition & Subtraction",
          "EVS & Conversation Skills",
        ],
        medium: "Telugu / English",
        highlight: "School-Readiness at Home",
      },
    ],
  },
  {
    id: "school-education",
    title: "School Education",
    subtitle:
      "Personalized concept-first home tuition for State (AP SSC) and CBSE students with daily homework help and regular tests.",
    badge: "Classes 1 – 10",
    courses: [
      {
        id: "classes-1-5",
        name: "Classes 1–5 (Primary Foundation)",
        description:
          "Dedicated home tutor support building rock-solid fundamentals in reading comprehension, arithmetic accuracy, handwriting, and daily homework discipline.",
        subjects: [
          "Mathematics",
          "English Grammar & Reading",
          "Telugu & Hindi",
          "Environmental Science (EVS)",
        ],
        medium: "Telugu / English",
        highlight: "Daily Homework & Basics",
      },
      {
        id: "classes-6-8",
        name: "Classes 6–8 (Middle School Concept Builder)",
        description:
          "One-on-one mentoring that deepens analytical thinking in Science and Mathematics while introducing logical reasoning and early competitive foundations.",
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
          "Focused home preparation for board exams with chapter-wise tests, model question papers, answer-presentation coaching, and score tracking.",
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
      "Dedicated subject home tutors for Junior and Senior Intermediate students balancing IPE board scores and entrance aptitude.",
    badge: "1st & 2nd Year",
    courses: [
      {
        id: "inter-1st-year",
        name: "Intermediate 1st Year (MPC / BiPC / CEC)",
        description:
          "Smooth transition from Class 10 to Intermediate depth with personal derivation clarity, problem-solving drills, and weekly home tests.",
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
          "High-scoring board revision at home combined with timed practice papers, error analysis, and instant doubt resolution.",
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
      "One-on-one undergraduate and graduate-level home tuition tailored to semester syllabi, practicals, and core subjects.",
    badge: "UG & PG Support",
    courses: [
      {
        id: "degree-graduation-support",
        name: "Undergraduate & Graduate Subject Support",
        description:
          "Targeted home tutoring for B.Sc, B.Com, B.A, and graduate learners who need clear conceptual explanations, problem-solving practice, and semester exam readiness.",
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
      "Personalized 1-on-1 home mentoring built on conceptual depth, speed, accuracy, and exam temperament for top entrance tests.",
    badge: "Entrances & Olympiads",
    courses: [
      {
        id: "iit-jee",
        name: "IIT-JEE Preparation (Foundation & Mains)",
        description:
          "Dedicated home coaching for multi-concept problem solving in Physics, Chemistry, and Mathematics with daily practice sheets and mock test reviews.",
        subjects: [
          "Engineering Mathematics",
          "Mechanics, Electrodynamics & Modern Physics",
          "Physical, Organic & Inorganic Chemistry",
          "Full-Length Practice Test Analysis",
        ],
        medium: "Telugu / English",
        highlight: "1-on-1 Rank Mentoring",
      },
      {
        id: "iiit-entrance",
        name: "IIIT Entrance Preparation (RGUKT & Foundation)",
        description:
          "Focused home preparation targeting RGUKT IIIT entrance patterns and Class 10 merit benchmarks with high-accuracy objective drills.",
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
          "Individual home coaching for AP EAPCET / EAMCET, POLYCET, APRJC, Navodaya, Sainik School, and Mathematics/Science Olympiads.",
        subjects: [
          "Quantitative Aptitude & Logical Reasoning",
          "Physics, Chemistry & Mathematics / Biology",
          "Previous Years Question Paper Drills",
          "Speed & Accuracy Practice",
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
      "Verified subject specialists visit your home, explain every topic from the basics, and teach comfortably in Telugu or English medium.",
    icon: "award" as const,
  },
  {
    title: "Individual Attention",
    description:
      "Dedicated 1-on-1 home tuition means 100% of the tutor's focus is on your child—no crowded rooms, no hesitation to ask questions.",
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
      "Weekly home tests and transparent parent progress updates help spot learning gaps early and build steady exam confidence.",
    icon: "chart" as const,
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "My daughter started home tuition in Class 8 when she struggled with Mathematics. Within a few months with Aakash Bright Kids, her fear disappeared and she scored 96% in her Class 10 Board Exams.",
    author: "Smt. Padmavathi R.",
    role: "Parent of Class 10 Student, Guntur",
  },
  {
    quote:
      "Having a dedicated tutor come home for Intermediate Physics and Maths made a huge difference. Weekly tests and personal doubt clearing helped me gain confidence for JEE Mains.",
    author: "Karthikeya V.",
    role: "Intermediate 2nd Year & IIT-JEE Aspirant",
  },
  {
    quote:
      "As working parents, home tuition gives us complete peace of mind—no travel stress and total safety at home. Regular updates in both Telugu and English helped our son improve in every subject.",
    author: "Sri Srinivas Rao K.",
    role: "Parent of Class 6 Student, Guntur",
  },
];

export const METHODOLOGY_PILLARS = [
  {
    step: "01",
    title: "Concept-Based Teaching",
    summary:
      "Every chapter begins with foundational intuition, real-life examples, and clear explanations at your home study table before moving to textbook problems.",
    points: [
      "Strong fundamentals from LKG phonics to Degree & JEE derivations",
      "Bilingual clarity available in both Telugu and English mediums",
      "Custom chapter notes tailored to the student's textbook and syllabus",
    ],
  },
  {
    step: "02",
    title: "Individual Attention",
    summary:
      "Unlike group classes, 1-on-1 home tuition gives the student undivided focus. The tutor observes every step, notebook habit, and concept gap live.",
    points: [
      "100% personal focus during every home visit",
      "Pace adjusted daily for shy, foundational, or fast learners",
      "Direct communication with parents right after sessions",
    ],
  },
  {
    step: "03",
    title: "Practice Sessions",
    summary:
      "Knowledge turns into exam confidence through supervised daily practice sitting alongside the tutor at home.",
    points: [
      "Guided worksheets, homework completion, and problem-solving drills",
      "Graded difficulty progression from basic to competitive level",
      "Answer-writing and neat presentation coaching for board exams",
    ],
  },
  {
    step: "04",
    title: "Regular Assessments",
    summary:
      "Frequent, low-stress weekly and monthly tests conducted at home build exam stamina and remove last-minute test anxiety.",
    points: [
      "Weekly chapter quizzes and cumulative monthly tests",
      "Board-pattern model exams and competitive practice papers",
      "Immediate paper correction showing exact marks lost and why",
    ],
  },
  {
    step: "05",
    title: "Student Progress Tracking",
    summary:
      "Parents stay informed at every milestone with clear performance feedback, study consistency notes, and actionable improvement plans.",
    points: [
      "Regular progress updates shared directly with parents at home",
      "Subject-wise strength and gap identification",
      "Targeted revision plans before school unit tests and board exams",
    ],
  },
  {
    step: "06",
    title: "Doubt Clarification",
    summary:
      "Without peer pressure, students ask every question—big or small—until the concept clicks completely.",
    points: [
      "Immediate on-the-spot doubt resolution during every visit",
      "Extra revision before tough chapters or upcoming exams",
      "Supportive 1-on-1 atmosphere where every question is welcomed",
    ],
  },
];

export const WHY_CHOOSE_FEATURES = [
  {
    title: "Experienced Faculty",
    description:
      "Learn from verified, experienced home tutors who bring deep subject expertise across Primary, High School, Intermediate, Degree, and IIT-JEE / IIIT preparation.",
    highlight: "Verified Home Tutors",
  },
  {
    title: "Personal Attention",
    description:
      "Every student receives dedicated 1-on-1 mentoring, daily notebook supervision, and a study plan tailored to their exact strengths and pace.",
    highlight: "100% 1-on-1 Focus",
  },
  {
    title: "Flexible Learning Support",
    description:
      "Choose morning or evening home visit slots that fit school and college timings, with instruction in Telugu or English medium and zero commute stress.",
    highlight: "Flexible Home Timings",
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
      "Learning takes place right inside your own home in Guntur—giving parents complete safety, visibility, and peace of mind.",
    highlight: "Safety at Your Home",
  },
];

export const FACULTY_PROFILES = [
  {
    name: "Mathematics & IIT-JEE Wing",
    role: "Senior Home Tutors",
    qualification: "M.Sc. Mathematics / B.Tech Educators",
    experience: "10+ Years Teaching Experience",
    focus:
      "Specialists providing home tuition for School Maths, Intermediate MPC, Degree Mathematics, and IIT-JEE / IIIT problem solving.",
  },
  {
    name: "Physical & Biological Sciences Wing",
    role: "Science & BiPC Home Mentors",
    qualification: "M.Sc. Physics, Chemistry & Life Sciences",
    experience: "8+ Years Teaching Experience",
    focus:
      "1-on-1 conceptual clarity at home for Classes 6–10, Intermediate Physics/Chemistry/Biology, and EAPCET/IIIT preparation.",
  },
  {
    name: "Early & Primary Foundation Wing",
    role: "LKG – Class 5 Home Educators",
    qualification: "B.Ed. & Early Childhood Specialists",
    experience: "7+ Years Teaching Experience",
    focus:
      "Patient, caring home tutors guiding phonics, bilingual reading (Telugu & English), handwriting, and arithmetic.",
  },
  {
    name: "Commerce, Languages & Degree Wing",
    role: "UG & Humanities Home Tutors",
    qualification: "M.Com, M.A. English & Telugu Scholars",
    experience: "9+ Years Teaching Experience",
    focus:
      "Dedicated home coaching for CEC, B.Com Accounting & Finance, English grammar, and Telugu literature.",
  },
];

export type GalleryCategory =
  | "All"
  | "Home Study Sessions"
  | "Teaching Activities"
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
    id: "real-study-1",
    title: "Focused Home Desk Study Session",
    category: "Home Study Sessions",
    image: "/images/WhatsApp%20Image%202026-11-25%20at%2010.06.54.jpeg",
    caption:
      "Consistent daily practice and neat written work right at the student's home study desk in Guntur.",
    permissionNote: "Shared with parent/guardian permission",
  },
  // {
  //   id: "real-teaching-1",
  //   title: "1-on-1 Guided Home Supervision",
  //   category: "Teaching Activities",
  //   image: "/images/WhatsApp%20Image%202026-11-25%20at%2010.07.02%20(1).jpeg",
  //   caption:
  //     "Dedicated home tutor closely observing problem-solving steps and offering calm personal guidance.",
  //   permissionNote: "Shared with parent/guardian permission",
  // },
  // {
  //   id: "real-teaching-2",
  //   title: "Personal Attention During Practice",
  //   category: "Teaching Activities",
  //   image: "/images/WhatsApp%20Image%202026-11-25%20at%2010.07.02.jpeg",
  //   caption:
  //     "Real-time notebook review and instant doubt clarification in a quiet, supportive home atmosphere.",
  //   permissionNote: "Shared with parent/guardian permission",
  // },
  {
    id: "real-student-1",
    title: "Early Foundation Number Practice",
    category: "Student Activities",
    image: "/images/WhatsApp%20Image%202026-11-25%20at%2010.06.52.jpeg",
    caption:
      "Young learner practicing grid number writing with neatness and focus during a home tuition session.",
    permissionNote: "Shared with parent/guardian permission",
  },
  {
    id: "study-1",
    title: "1-on-1 Home Study Table Session",
    category: "Home Study Sessions",
    image: "/images/home-tuition-hero.jpg",
    caption:
      "Focused home tuition right at the student's study desk in Guntur—calm, distraction-free, and comfortable.",
  },
  // {
  //   id: "teaching-1",
  //   title: "One-on-One Notebook & Concept Guidance",
  //   category: "Teaching Activities",
  //   image: "/images/gallery-teaching.jpg",
  //   caption:
  //     "Home tutor checking individual steps, clarifying doubts on the spot, and building neat problem-solving habits.",
  // },
];
