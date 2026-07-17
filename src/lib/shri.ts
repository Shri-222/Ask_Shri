export const profile = {
  name: "Shreyash Chougale",
  shortName: "Shri",
  title: "Junior Full Stack, React Native and AI Application Developer",
  tagline: "I build practical web, mobile, AI-assisted, and automation-focused products.",
  about:
    "Early-career developer from Kolhapur with eight months of practical MERN and React Native internship experience, plus hands-on product work across web, mobile, AI APIs, and automation.",
  email: "shreyashchougale1308@gmail.com",
  github: "https://github.com/Shri-222",
  linkedin: "https://www.linkedin.com/in/shreyash-chougale-22b276318/",
  resumeUrl: "/resume/Shreyash-Chougale-Resume.pdf",
  location: "Kolhapur, Maharashtra, India",
  availability: "Available for junior software-development opportunities",
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  duration: string;
  highlights: string[];
  timeline: { title: string; detail: string }[];
};

export const experience: Experience[] = [
  {
    role: "Full Stack MERN & React Native Developer Intern",
    company: "E-Sutra Technologies",
    period: "Feb 2025 - Sep 2025",
    duration: "8 months",
    highlights: [
      "Built and improved web and mobile UI modules for SaaS-style enrollment, attendance, communication, and booking workflows.",
      "Integrated and debugged REST API flows between frontend, backend, and mobile clients.",
      "Fixed authentication, routing, API-response, form-state, and client-state issues under senior guidance.",
    ],
    timeline: [
      {
        title: "Joined the product workflow",
        detail:
          "Started as a Full Stack MERN and React Native Developer Intern working under senior guidance.",
      },
      {
        title: "Built SaaS and mobile modules",
        detail:
          "Worked on enrollment, attendance, communication, booking, dashboards, and React Native screens.",
      },
      {
        title: "Integrated and debugged APIs",
        detail:
          "Resolved response-shape, route, authentication, form, and client-state issues across web and mobile clients.",
      },
      {
        title: "Improved through delivery feedback",
        detail:
          "Tested assigned features, communicated blockers, applied review feedback, and completed the eight-month internship.",
      },
    ],
  },
];

export type ProjectStatus = "Live" | "MVP" | "Prototype";
export type ProjectVisual = "civic" | "mobile" | "workflow" | "music" | "automation";

export type Project = {
  slug: string;
  name: string;
  value: string;
  problem: string;
  built: string;
  contribution: string;
  architecture: string;
  decision: string;
  challenge: string;
  response: string;
  status: ProjectStatus;
  stack: string[];
  limitations: string;
  askQuestion: string;
  visual: ProjectVisual;
  githubUrl?: string;
  liveUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    slug: "civicpulse-ai",
    name: "CivicPulse AI",
    value:
      "Turns an image and exact map location into a structured civic-issue report with community verification workflows.",
    problem:
      "Civic reports often miss severity, urgency, location context, duplicate detection, and evidence that a repair actually happened.",
    built:
      "A Next.js reporting flow with Gemini image analysis, Firestore issue storage, community mapping, duplicate checks, civic health scoring, and before/after repair verification.",
    contribution:
      "Shreyash worked on the product concept, UI flow, AI report generation, map-based reporting, Firestore model, verification logic, and performance/deployment improvements.",
    architecture:
      "Next.js and TypeScript coordinate the UI; Gemini produces structured issue fields; Firestore stores reports; Leaflet and OpenStreetMap provide location context.",
    decision:
      "Map and PDF-related modules were lazy-loaded to protect the initial page load from heavy browser-only code.",
    challenge:
      "Gemini quotas, Cloud Run billing constraints, and a map/PDF-heavy frontend complicated shipping during a hackathon.",
    response:
      "The deployment moved to Vercel and heavy modules were split from the initial bundle while the Firestore workflow remained intact.",
    status: "Live",
    stack: ["Next.js", "TypeScript", "Firestore", "Gemini API", "Leaflet"],
    limitations:
      "A hackathon MVP: AI output and community verification improve reporting context but do not replace official civic review.",
    askQuestion: "Explain CivicPulse AI as an engineering case study.",
    visual: "civic",
    githubUrl: "https://github.com/Shri-222/CivicPlusAI",
    liveUrl: "https://civicplusai-cb.vercel.app/",
    demoUrl: "https://drive.google.com/file/d/1GtoUoNmGM2rAcEoWD8Pib34y3a95V9gR/view?usp=sharing",
  },
  {
    slug: "glassyfire",
    name: "GlassyFire",
    value:
      "Explores a mobile optical-store journey from face-scan input to inventory-aware recommendations and recharge flows.",
    problem:
      "Optical customers need a clearer way to discover frames, connect recommendations with available inventory, and handle paid scan credits.",
    built:
      "An evolving React Native MVP direction covering camera and lighting checks, inventory browsing, Gemini-assisted recommendations, and Razorpay recharge logic.",
    contribution:
      "Shreyash worked on the MVP concept, React Native flow, recommendation workflow, backend/payment thinking, and inventory direction.",
    architecture:
      "React Native drives the mobile experience; Node.js, Express, and MongoDB support catalog and session flows; Gemini and Razorpay support recommendations and recharge.",
    decision:
      "Package pricing and scan credits remain backend-authoritative, with webhook confirmation intended to protect balance updates.",
    challenge:
      "Camera permissions, lighting quality, async mobile state, API requests, and payment integrity create device-specific edge cases.",
    response:
      "The work was scoped as a learning-focused MVP with explicit permission, state, catalog, and backend-payment boundaries.",
    status: "MVP",
    stack: ["React Native", "Node.js", "Express.js", "MongoDB", "Gemini API", "Razorpay"],
    limitations: "It is an evolving product prototype, not a launched commercial optical platform.",
    askQuestion: "Explain GlassyFire and its React Native architecture.",
    visual: "mobile",
  },
  {
    slug: "assemble-it",
    name: "Assemble-It",
    value:
      "Converts mobile image input into structured resource or inventory information for blueprint-style workflows.",
    problem:
      "Manually identifying parts from an image and comparing them with resource requirements is slow and error-prone.",
    built:
      "A React Native concept using Gemini-style vision analysis to turn unstructured image input into predictable resource data.",
    contribution:
      "Shreyash developed the product direction, mobile interaction, image-to-structured-output flow, and inventory use-case thinking.",
    architecture:
      "React Native captures the input and presents results; AI vision interpretation produces structured data for inventory or readiness workflows.",
    decision:
      "The early scope focuses on a clear input-to-structured-output loop before expanding into a larger inventory system.",
    challenge:
      "AI image responses can be inconsistent when the expected resource schema is not explicit.",
    response:
      "The concept treats structured output design and honest MVP scope as core constraints.",
    status: "Prototype",
    stack: ["React Native", "Gemini API", "Vision input"],
    limitations:
      "The approved knowledge describes a concept/MVP, not a finished commercial product.",
    askQuestion: "Explain Assemble-It as an AI mobile project.",
    visual: "workflow",
    githubUrl: "https://github.com/Shri-222/How-to-assemble-anything",
  },
  {
    slug: "rapify",
    name: "Rapify",
    value:
      "Gives Spotify users a focused dashboard for top tracks, artists, and recent listening history.",
    problem:
      "Spotify listening data needs authenticated API access, token management, and a readable dashboard.",
    built:
      "A React dashboard with a Node.js and Express backend for Spotify OAuth, token-related flows, and analytics endpoints.",
    contribution:
      "Shreyash worked on the full-stack structure, Spotify integration, backend routes, token handling, and dashboard presentation.",
    architecture:
      "The frontend owns login state and visualization while the backend handles OAuth callbacks, token exchange, refresh, and Spotify API requests.",
    decision:
      "Third-party API communication is separated from the dashboard UI through backend routes.",
    challenge:
      "OAuth adds callback, access-token, refresh-token, protected-route, and error-state complexity.",
    response:
      "The project separated frontend rendering from backend token and Spotify API responsibilities.",
    status: "MVP",
    stack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Spotify API"],
    limitations: "No verified public project URLs are present in the approved portfolio knowledge.",
    askQuestion: "Explain Rapify technically.",
    visual: "music",
  },
  {
    slug: "banking-finance-suite",
    name: "Banking & Finance Suite RPA",
    value:
      "Demonstrates repeatable finance-style automation through safe, simulation-based desktop workflows.",
    problem:
      "Back-office practice workflows involve repetitive browser, Excel, logging, and document-extraction steps.",
    built:
      "Power Automate Desktop simulations for demo portal navigation, transaction-style logging, Excel automation, OCR extraction, and monitoring exercises.",
    contribution:
      "Shreyash designed and practiced flows, selectors, variables, Excel handling, OCR extraction, and condition-based error handling.",
    architecture:
      "Desktop flows coordinate demo browser actions, Excel data, OCR output, conditions, variables, and process logs.",
    decision:
      "The project uses simulated finance scenarios instead of representing access to production banking systems.",
    challenge:
      "UI selectors and document extraction can break when screens or source formats change.",
    response:
      "The exercises use explicit variables, conditions, logs, and error-handling practice.",
    status: "Prototype",
    stack: ["Power Automate Desktop", "Excel", "Web automation", "OCR"],
    limitations: "This is learning-focused simulation work, not production banking automation.",
    askQuestion: "Explain Shri's RPA automation project.",
    visual: "automation",
  },
];

export const skillGroups = [
  {
    label: "Strongest",
    items: [
      "JavaScript and TypeScript",
      "React.js and Next.js",
      "React Native",
      "REST API integration",
      "Frontend and API debugging",
    ],
  },
  {
    label: "Hands-on",
    items: [
      "Node.js and Express.js",
      "MongoDB and Firebase Firestore",
      "Gemini API integration",
      "Git, GitHub, and Postman",
      "Power Automate Desktop",
    ],
  },
  {
    label: "Growing",
    items: [
      "Python basics",
      "Cloud and deployment basics",
      "Testing fundamentals",
      "System design basics",
    ],
  },
];

export const education = [
  {
    degree: "BE Computer Engineering",
    institution: "Mumbai University",
    period: "2021 - 2024",
  },
  {
    degree: "Diploma in Computer Engineering",
    institution: "Dr. Bapuji Salunkhe Polytechnic, Kolhapur",
    period: "2018 - 2021",
  },
];

export const recruiterSummary = {
  overview:
    "Early-career full-stack and React Native developer with eight months of E-Sutra internship experience and verified projects across civic-tech AI, mobile product concepts, Spotify APIs, and RPA simulations.",
  strengths: skillGroups,
  recommendedRoles: [
    "Junior Full Stack Developer",
    "Junior MERN Developer",
    "Junior Frontend / React Developer",
    "Junior React Native Developer",
    "Junior AI Application Developer",
    "Junior Automation / RPA Developer",
    "Implementation Engineer",
    "Junior Solutions Engineer",
    "Forward Deployed Engineer where relevant",
  ],
};

export const suggestedQuestions = [
  "What roles is Shri best suited for?",
  "Tell me about Shri's experience.",
  "Show me Shri's strongest project.",
  "What did Shri build at E-Sutra?",
  "Why should we interview Shri?",
  "How can I contact Shri?",
];

export const engineeringApproach = [
  "Understand the real problem",
  "Break it into a small working version",
  "Build and integrate",
  "Test edge cases",
  "Debug the actual root cause",
  "Improve security and reliability",
  "Containerize and deploy when the project needs it",
  "Document limitations honestly",
];
