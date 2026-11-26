export interface Experience {
  company: string;
  role: string;
  period: string;
  discipline: string;
  summary: string;
  responsibilities: readonly string[];
}

export interface Project {
  id: "smurl" | "authcore";
  number: string;
  name: string;
  subtitle: string;
  description: string;
  category: string;
  challenge: string;
  decision: string;
  stack: readonly string[];
  highlights: readonly string[];
  rationale: string;
  tradeoff: string;
  nextStep: string;
  githubUrl?: string;
  demoUrl?: string;
}

export const profile = {
  name: "Sharooq N.E",
  title: "Full-Stack Software Engineer",
  location: "Kochi, India",
  email: "sharooqne786@gmail.com",
  github: "https://github.com/Sharooq-Ebrahim",
  linkedin: "https://www.linkedin.com/in/sharooq-n-e-96716a141/",
  resume: "/Sharooq-NE-Resume.pdf",
  headline: ["I build what you see,", "and what makes it work."],
  summary:
    "Five years building web applications with React, TypeScript, and Go. Comfortable working across both frontend and backend.",
  stats: [
    { value: "05", label: "Years experience" },
    { value: "03", label: "Golang" },
    { value: "02", label: "React + TypeScript" },
  ],
  about: [
    "I’m a Full-Stack Software Engineer, comfortable working on both frontend and backend. I build interfaces with React and TypeScript, services with Go, and the APIs that connect them.",
    "My professional experience includes reusable UI components, complex forms, microservices, gRPC communication, and third-party remittance integrations.",
    "I care about how the whole application works: clear interfaces, reliable APIs, maintainable code, and good performance on both sides of the stack.",
  ],
  contact:
    "Interested in collaborating, discussing an engineering challenge, or exploring an opportunity? I'd be glad to connect.",
} as const;

export const navigation = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export const experiences: readonly Experience[] = [
  {
    company: "Finnest Technologies Pvt Ltd",
    role: "Frontend Developer",
    period: "March 2024 — Present",
    discipline: "React & TypeScript",
    summary:
      "Building responsive web interfaces and connecting them to the systems behind them.",
    responsibilities: [
      "Develop responsive interfaces and reusable React components with TypeScript, Tailwind CSS, and Bootstrap.",
      "Connect interfaces to REST APIs using Fetch API and manage shared application state with React Context.",
      "Build complex forms with React Hook Form, improve existing screens, and resolve frontend bugs.",
    ],
  },
  {
    company: "Thoughtbox Online Pvt. Ltd.",
    role: "Backend Developer",
    period: "March 2021 — March 2024",
    discipline: "Golang",
    summary:
      "Developed backend services and integration middleware for third-party remittance providers.",
    responsibilities: [
      "Developed backend modules in Go and implemented provider communication through gRPC.",
      "Built middleware for third-party remittance integrations, including request and response transformations.",
      "Improved backend performance and reliability, and troubleshot production issues.",
    ],
  },
];

export const projects: readonly Project[] = [
  {
    id: "smurl",
    number: "01",
    name: "Smurl",
    subtitle: "URL Shortener & Analytics Platform",
    category: "Full-stack application",
    challenge: "Keep redirects fast while collecting useful click analytics.",
    decision:
      "Look up links in Redis first, fall back to PostgreSQL, and send click events to a separate Kafka consumer.",
    description:
      "A Go + React application for creating short links, managing destinations, and exploring click activity. The backend separates redirect lookups from analytics storage.",
    stack: [
      "Go",
      "Gin",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "Docker",
    ],
    highlights: [
      "Redis-first lookups with cache invalidation on updates",
      "Kafka click events processed by a background consumer",
      "Custom aliases, link controls & downloadable QR codes",
      "JWT-protected management APIs",
      "React 19 with runtime API configuration",
    ],
    rationale:
      "Cache-first lookups keep the redirect path separate from primary storage on a hit. A Kafka consumer handles analytics persistence independently of the HTTP handler.",
    tradeoff:
      "Analytics are eventually consistent. Link changes also need targeted cache invalidation so cached destinations stay current.",
    nextStep:
      "Add explicit retry and failure handling to the analytics consumer, alongside integration tests for cache invalidation and expired links.",
    githubUrl: "https://github.com/Sharooq-Ebrahim/smurl",
    demoUrl: "https://smurl-chi.vercel.app",
  },
  {
    id: "authcore",
    number: "02",
    name: "AuthCore",
    subtitle: "Authentication & Authorization Microservice",
    category: "Go backend service",
    challenge:
      "Authenticate clients and users while keeping identity rules independent of HTTP and database code.",
    decision:
      "Separate domain rules, use cases, infrastructure, and HTTP delivery. Use API keys for client identity and JWTs for user access.",
    description:
      "An identity service built with Go’s net/http and PostgreSQL. Handles email/password login, Google OAuth, token refresh, client API keys, and role-based access.",
    stack: [
      "Go",
      "PostgreSQL",
      "Docker",
      "OAuth2",
      "JWT",
      "Clean Architecture",
    ],
    highlights: [
      "Short-lived JWT access tokens & refresh-token flow",
      "Client API-key middleware & role-based permissions",
      "Google OAuth with linked user accounts",
      "Mutex-protected, per-IP rate limiting",
      "PostgreSQL migrations & Docker packaging",
    ],
    rationale:
      "Domain interfaces allow the authentication use cases to depend on contracts, while HTTP handlers and PostgreSQL adapters stay at the edges.",
    tradeoff:
      "The current per-IP rate limiter stores state in process memory. Separate instances would enforce independent limits.",
    nextStep:
      "Introduce shared rate-limit state for multi-instance deployments and add integration coverage for token refresh, client keys, and OAuth flows.",
    githubUrl: "https://github.com/Sharooq-Ebrahim/authcore",
  },
];

export const moreProjects = [
  {
    number: "03",
    name: "AI Gateway",
    type: "Multi-provider API gateway",
    description:
      "A unified Go API for OpenAI and Gemini. Provider-specific behavior sits behind a shared interface, with health-aware routing, transient-error retries, and a configured fallback.",
    decision:
      "Separate provider orchestration from chat persistence and usage recording.",
    stack: "Go / PostgreSQL / Redis / REST",
    flow: ["Request", "Router", "OpenAI · Gemini"],
    url: "https://github.com/Sharooq-Ebrahim/ai-gateway",
  },
  {
    number: "04",
    name: "Huddle",
    type: "Messaging backend & mobile client",
    description:
      "A Go messaging API paired with a React Native and Expo client. The backend checks conversation membership before message access and uses cursor pagination for message history.",
    decision:
      "Keep message validation, membership rules, and persistence in separate layers.",
    stack: "Go / Gin / PostgreSQL / React Native",
    flow: ["Message API", "Membership", "PostgreSQL"],
    url: "https://github.com/Sharooq-Ebrahim/huddle-api",
    secondaryUrl: "https://github.com/Sharooq-Ebrahim/huddle-mobile",
    secondaryLabel: "Mobile client",
    preview: {
      src: "/projects/huddle-chats.webp",
      alt: "Actual Huddle Expo conversation list showing the repository's built-in sample conversations.",
      width: 390,
      height: 844,
      caption: "Actual Expo UI · built-in sample conversations",
    },
  },
] as const;

export const additionalProjects = [
  {
    name: "PollStream",
    description: "Live polling with Go & WebSockets",
    url: "https://github.com/Sharooq-Ebrahim/pollstream",
  },
] as const;

export const smurlPreview = {
  src: "/projects/smurl-links.webp",
  srcSet:
    "/projects/smurl-links-640.webp 640w, /projects/smurl-links.webp 1280w",
  sizes:
    "(width > 960px) min(58vw, 780px), calc(100vw - 72px)",
  width: 1280,
  height: 720,
  alt: "Actual Smurl link-management interface with sample links, search, and link actions.",
  caption: "Actual Smurl UI · local preview with sample data",
} as const;

export const skillGroups = [
  {
    name: "Backend",
    number: "01",
    skills: [
      "Golang",
      "Gin",
      "gRPC",
      "REST APIs",
      "Concurrency",
      "Redis",
      "Apache Kafka",
    ],
  },
  {
    name: "Frontend",
    number: "02",
    skills: ["React", "TypeScript", "Axios", "React Hook Form", "Tailwind CSS"],
  },
  { name: "Databases", number: "03", skills: ["PostgreSQL", "MongoDB"] },
  {
    name: "Architecture & Security",
    number: "04",
    skills: ["Microservices", "Clean Architecture", "JWT", "OAuth2"],
  },
  {
    name: "DevOps & Tools",
    number: "05",
    skills: ["Docker", "Nginx", "Git", "Linux"],
  },
] as const;

export const credentials = [
  {
    type: "Education",
    title: "Bachelor of Technology",
    detail: "A P J Abdul Kalam Technological University",
    date: "2015 — 2019",
    suffix: "B.Tech",
  },
  {
    type: "Certification",
    title: "Docker & Kubernetes Fundamentals",
    detail: "Scaler Masterclass",
    date: "October 2025",
    suffix: "Certificate",
  },
] as const;
