// ============================================================
// ADITRI SAXENA — PORTFOLIO CONTENT
// Single source of truth — all verified, no invented data
// ============================================================

export const personal = {
  name: "Aditri Saxena",
  firstName: "Aditri",
  tagline: "Beyond the Signal",
  subtitle: "Data. Intelligence. Human creativity.",
  intro:
    "I'm a Computer Science undergraduate specializing in Data Science and Machine Learning — following the signal from raw data to meaningful ideas.",
  location: "Ghaziabad, India",
  status: "Open to internships & collaborations",
  email: "aditrisaxena9a@gmail.com",
  phone: "+91 9520328226",
  github: "https://github.com/Aditri577",
  linkedin: "https://www.linkedin.com/in/aditri-saxena-5713a1320/",
  leetcode: "https://leetcode.com/u/aditri_saxena/",
  gfg: "https://www.geeksforgeeks.org/user/aditrisa6tqs/",
  portrait: "/images/aditri-portrait.jpg",
  resume: "/resume/aditri-saxena-resume.pdf",
};

export const education = [
  {
    degree: "B.Tech — Computer Science Engineering",
    specialization: "Data Science & Machine Learning",
    institution: "IMS Engineering College",
    location: "Ghaziabad, Uttar Pradesh",
    period: "2024 — 2028",
    status: "Currently Enrolled",
  },
];

export const skillGroups = [
  {
    id: "01",
    title: "Data & Core",
    description: "Transforming raw data into structured insights and strong programming fundamentals.",
    skills: ["Python", "Java (OOP Basics)", "Pandas", "NumPy", "SQL", "Excel"],
  },
  {
    id: "02",
    title: "Visualisation",
    description: "Translating complex datasets into clear narratives and trend comparisons.",
    skills: ["Matplotlib", "Seaborn"],
  },
  {
    id: "03",
    title: "Intelligence & ML",
    description: "Predictive modelling, classification, and robust machine-learning pipelines.",
    skills: ["Scikit-learn", "Regression", "Classification", "EDA", "ML Pipelines", "SVM"],
  },
  {
    id: "04",
    title: "Build & Tools",
    description: "Deploying intelligent models and full-stack interfaces with modern tooling.",
    skills: ["FastAPI", "React", "TypeScript", "Node.js", "Express.js", "MySQL", "Jupyter Notebook", "VS Code", "GitHub"],
  },
];

export const projects = [
  {
    id: "netflix",
    number: "01",
    category: "Data Analytics / Exploration",
    title: "Netflix Data Analysis",
    description:
      "Exploring Netflix Movies and TV Shows data to identify patterns in content, countries, genres, ratings and release trends.",
    longDescription:
      "An exploratory data analysis project that dives into the Netflix catalogue — uncovering content distribution across countries, genre popularity, rating patterns and how Netflix's library has grown over time.",
    tech: ["Python", "Pandas", "Matplotlib", "NumPy"],
    github: "https://github.com/Aditri577/Netflix-Data-Analysis",
    live: null,
    type: "data-analysis",
    highlight: "Identified key content trends across 8,000+ titles",
  },
  {
    id: "mental-health",
    number: "02",
    category: "ML / Predictive Analytics",
    title: "Mental Health Predictor",
    description:
      "An educational machine-learning application that explores student well-being patterns from lifestyle, sleep, academic habits, stress and social-media usage.",
    longDescription:
      "A non-clinical, educational tool built to understand what factors correlate with student mental health. Uses Scikit-learn classification models served through a FastAPI backend.",
    tech: ["Python", "Scikit-learn", "FastAPI", "Pandas"],
    github: "https://github.com/Aditri577/Mental-Health-Predictor",
    live: null,
    type: "ml",
    note: "Educational prediction tool — not a clinical diagnostic system.",
    highlight: "Machine learning pipeline with FastAPI backend",
  },
  {
    id: "squadup",
    number: "03",
    category: "AI / Full-Stack Development",
    title: "SquadUP",
    description:
      "An AI-powered teammate-matching platform for hackathon participants to discover complementary collaborators, assess skills and shape ideas together.",
    longDescription:
      "SquadUP uses Google's Gemini API to intelligently match hackathon participants based on complementary skill sets, project interests and team dynamics — making collaboration more intentional.",
    tech: ["React", "TypeScript", "Node.js", "Express.js", "Gemini API", "MySQL"],
    github: "https://github.com/Aditri577/squadup2",
    live: "https://squadup2-lilac.vercel.app",
    type: "fullstack",
    highlight: "AI-powered matching with Gemini API",
  },
];

export const leadership = [
  {
    number: "01",
    title: "Google Student Ambassador",
    org: "Gemini",
    year: "2026",
    description:
      "Exploring Gemini, product trials, technology awareness and student-focused initiatives, including Career Glow-Up Night.",
  },
  {
    number: "02",
    title: "Vice President of Technology",
    org: "Tech Triumphs — IMS Engineering College",
    year: "Current",
    description:
      "Supporting peer learning, technical sessions, student engagement and collaborative workshops at IMS Engineering College.",
  },
  {
    number: "03",
    title: "Event Manager",
    org: "HackerRank Campus Crew — IMS",
    year: "Current",
    description:
      "Coordinating technical activities and helping grow a campus culture around coding and problem-solving.",
  },
];

export const achievements = [
  {
    number: "01",
    title: "Semi-Finalist",
    org: "RIFT Hackathon by PW National",
    type: "competition",
  },
  {
    number: "02",
    title: "Problem Solving Certificate",
    org: "HackerRank",
    type: "certification",
  },
  {
    number: "03",
    title: "Python (Basic) Certificate",
    org: "HackerRank",
    type: "certification",
  },
  {
    number: "04",
    title: "Data Science Course",
    org: "Infosys Springboard",
    type: "course",
  },
  {
    number: "05",
    title: "50 Days + 1 Month Badges",
    org: "LeetCode",
    type: "badge",
  },
];

export const aspirations = {
  headline: "The journey is still unfolding.",
  body: [
    "My goal is to grow at the intersection of Data Analytics, Artificial Intelligence and Machine Learning — to work with real-world data, build reliable models and communicate insights that create real value.",
    "I'm looking for internship opportunities where I can learn from experienced professionals, strengthen my analytical approach and contribute to practical projects.",
  ],
  domains: ["Data Analytics", "Machine Learning", "Applied AI"],
  cta: "Start a conversation",
};

export const nav = [
  { label: "Home", href: "#top" },
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Background", href: "#experience" },
  { label: "Contact", href: "#contact" },
];
