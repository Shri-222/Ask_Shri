// Single source of truth for Shri's portfolio content.
// Used by the UI (Projects, Resume, Recruiter Summary) and to ground the AI.
// Placeholder content from the design mockup — swap in real details anytime.

export const profile = {
  name: "Shreyash Chougale",
  title: "Full Stack / MERN Developer and React Native Developer",
  tagline: "I build web, mobile, AI-assisted, and automation-focused products.",
  about:
    "Full Stack / MERN Developer and React Native Developer from Kolhapur, Maharashtra, India. I build practical web and mobile applications with React, Next.js, React Native, Node.js, MongoDB, Firebase Firestore, REST APIs, Gemini API, and automation tools.",
  email: "shreyashchougale1308@gmail.com",
  github: "https://github.com/Shri-222",
  linkedin: "https://www.linkedin.com/in/shreyash-chougale-22b276318/",
  resumeUrl: "https://drive.google.com/file/d/1f-DqypzT51L9VGa9YwvLZU1MKJJCsdYL/view?usp=sharing",
  location: "Kolhapur, Maharashtra, India",
};

export const skills = [
  "React",
  "Next.js",
  "React Native",
  "javascript",
  "python",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "Firebase",
  "Git",
  "TypeScript",
  "Tailwind CSS",
  "Redux Toolkit",
  "REST APIs",
  "Gemini API",
  "Power Automate Desktop",
  "n8n basics",
  "Postman",
];

export type Experience = {
  role: string;
  company: string;
  period: string;
  duration: string;
  highlights: string[];
};

export const experience: Experience[] = [
  {
    role: "Full Stack MERN & React Native Developer Intern",
    company: "E-Sutra Technologies",
    period: "Feb 2025 - Sep 2025",
    duration: "8 Months",
    highlights: [
      "Worked on web and mobile development tasks using React.js, React Native, Node.js, Express.js, MongoDB, and REST API integrations.",
      "Built and improved UI modules for SaaS workflows including enrollment, attendance, communication, booking, and mobile app screens.",
      "Integrated and debugged REST API flows between frontend, backend, and mobile clients.",
      "Fixed frontend/backend issues related to authentication, routing, API responses, form behavior, and client-side state handling.",
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  problem: string;
  stack: string[];
  features: string[];
  askQuestion: string;
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
  linkedInPostUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "civicpulse-ai",
    name: "CivicPulse AI",
    problem:
      "Civic issue reporting needs accurate image analysis, exact map locations, duplicate detection, and transparent community verification.",
    stack: ["Next.js", "TypeScript", "Firebase Firestore", "Gemini API", "Leaflet/OpenStreetMap"],
    features: [
      "Gemini analyzes category, severity, urgency, department, risk summary, and witness-report fields",
      "Firestore issue storage, community map, duplicate nearby issue detection, and verification",
      "Health score calculation, before/after repair verification, and lazy-loaded map/PDF modules",
    ],
    askQuestion: "Explain CivicPulse AI as a case study.",
    githubUrl : 'https://github.com/Shri-222/CivicPlusAI',
    liveUrl : 'https://civicplusai-cb.vercel.app/',
    demoUrl : 'https://drive.google.com/file/d/1GtoUoNmGM2rAcEoWD8Pib34y3a95V9gR/view?usp=sharing',
  },
  {
    slug: "assemble-it",
    name: "Assemble-It",
    problem:
      "Resource management workflows can be accelerated by turning image input into structured mobile output.",
    stack: ["React Native", "Gemini Vision API"],
    features: [
      "AI-assisted mobile resource management",
      "Image input processing",
      "Structured output",
    ],
    askQuestion: "Explain Assemble-It as an AI project.",
    githubUrl : 'https://github.com/Shri-222/How-to-assemble-anything',
    // liveUrl : 'https://civicplusai-cb.vercel.app/',
    // demoUrl : 'https://drive.google.com/file/d/1GtoUoNmGM2rAcEoWD8Pib34y3a95V9gR/view?usp=sharing',
  },
  {
    slug: "glassyfire",
    name: "GlassyFire",
    problem:
      "Optical shopping can benefit from mobile face scanning, frame recommendations, backend payments, and AI recommendation logic.",
    stack: ["React Native", "Gemini API", "Backend payments"],
    features: ["Face scan concept", "Frame recommendation", "Gemini-powered recommendation logic"],
    askQuestion: "Explain GlassyFire and its React Native architecture.",
    // githubUrl : 'https://github.com/Shri-222/CivicPlusAI',
    // liveUrl : 'https://civicplusai-cb.vercel.app/',
    // demoUrl : 'https://drive.google.com/file/d/1GtoUoNmGM2rAcEoWD8Pib34y3a95V9gR/view?usp=sharing',
  },
  {
    slug: "banking-finance-suite",
    name: "Banking & Finance Suite",
    problem:
      "Banking and finance teams need repeatable practice workflows for RPA automation, logging, market data, and document extraction.",
    stack: ["Power Automate Desktop", "Power Automate Cloud", "Excel Automation", "OCR"],
    features: [
      "Demo portal navigation and transaction-style logging",
      "Market data monitoring and currency conversion practice scenarios",
      "Selectors, dynamic variables, Excel automation, and condition-based error handling",
    ],
    askQuestion: "Explain Shri's RPA automation project.",
  },
  {
    slug: "rapify",
    name: "Rapify",
    problem:
      "Spotify users need a clean dashboard to understand top tracks, top artists, and recently played listening data.",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Spotify API"],
    features: ["Spotify OAuth", "Backend REST routes", "Token handling and dashboard UI"],
    askQuestion: "Explain Rapify technically.",
  },
];

export const skillGroups = [
  {
    label: "Strong",
    items: [
      "React.js / Next.js frontend development",
      "React Native mobile development",
      "Node.js / Express.js backend APIs",
      "MongoDB / Firebase Firestore",
      "REST API integration",
      "Debugging frontend-backend contract issues",
    ],
  },
  {
    label: "Hands-on",
    items: [
      "Gemini API integration",
      "AI-assisted product workflows",
      "RAG-style portfolio assistant",
      "Power Automate Desktop",
      "n8n basics",
      "RPA / automation workflows",
      "PDF/report generation workflows",
    ],
  },
  {
    label: "Basic exposure",
    items: [
      "Python basics",
      "Agentic AI concepts",
      ".NET fundamentals",
      "Cloud/deployment basics",
    ],
  },
];

export const education = [
  {
    degree: "BE Computer Engineering",
    institution: "Mumbai University",
  },
  {
    degree: "Diploma Computer Engineering",
    institution: "Dr. Bapuji Salunkhe Polytechnic, Kolhapur",
  },
];

export const recruiterSummary = {
  overview:
    "Shreyash is a Full Stack / MERN Developer and React Native Developer with internship experience at E-Sutra Technologies and hands-on projects across civic-tech AI, Spotify analytics, RPA automation, and mobile app concepts.",
  strengths: skillGroups,
  growth: [
    "DSA and problem solving",
    "Testing fundamentals",
    "System design basics",
    "CI/CD and DevOps basics",
    "Advanced Python",
    "Production-scale architecture",
  ],
  recommendedRoles: [
    "Junior Full Stack Developer",
    "Junior MERN Developer",
    "Junior Frontend Developer",
    "Junior React Native Developer",
    "Junior AI Application Developer",
    "Junior Automation/RPA Developer",
    "Forward Deployed Engineer",
    "Implementation Engineer",
    "Solutions Engineer",
    "Technical Support Engineer",
  ],
  experienceYears: "8 months internship + projects",
  featuredProjectCount: projects.length,
  builtProjectCount: "10+",
};

export const suggestedQuestions = [
  "Tell me about Shri",
  "What projects has he built?",
  "Explain CivicPulse AI",
  "Does Shri know React Native?",
  "What experience does Shri have?",
  "How can I contact him?",
];

/** Compact, factual knowledge base injected into the AI system prompt. */
export function buildKnowledgeBase(): string {
  const projectLines = projects
    .map(
      (p) =>
        `- ${p.name}: ${p.problem} Stack: ${p.stack.join(", ")}. Features: ${p.features.join("; ")}.`,
    )
    .join("\n");
  const expLines = experience
    .map(
      (e) => `- ${e.role} at ${e.company} (${e.period}, ${e.duration}): ${e.highlights.join(" ")}`,
    )
    .join("\n");
  return [
    `NAME: ${profile.name} — ${profile.title}.`,
    `ABOUT: ${profile.about}`,
    `SKILLS: ${skills.join(", ")}.`,
    `EXPERIENCE:\n${expLines}`,
    `PROJECTS:\n${projectLines}`,
    `RECRUITER SUMMARY: ${recruiterSummary.overview} Strengths: ${skillGroups
      .map((group) => `${group.label}: ${group.items.join(", ")}`)
      .join("; ")}. Growth areas: ${recruiterSummary.growth.join(", ")}. Recommended roles: ${recruiterSummary.recommendedRoles.join(", ")}.`,
  ].join("\n\n");
}
