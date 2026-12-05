import type {
  FaqItem,
  PortfolioSettings,
  Project,
  ServiceItem,
  WorkflowStep,
} from "@/types/portfolio";

export const DEFAULT_SETTINGS: PortfolioSettings = {
  heroHeadline: "Building Digital Experiences. Powered by Code & AI.",
  heroTagline:
    "AI-assisted Full-Stack Developer in Kannur, Kerala — focused on development speed, clean implementation, responsive UI, authentication, and secure APIs.",
  aboutHeadline: "AI-Assisted Full-Stack Developer.",
  aboutBio:
    "I build websites and web applications using AI-assisted development workflows. I focus on development speed, clean implementation, responsive UI, authentication, authorization, API integration, security checks, and user experience.",
  availabilityText: "Open for freelance projects",
  contactEmail: "syamjithLoq@mail.com",
  contactPhone: "+91 9447572837",
  location: "Kannur, Kerala, India",
};

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "filmfy",
    title: "Filmfy",
    category: "OTT Platform",
    description:
      "A modern OTT platform with a clean interface to browse and watch available movie trailers.",
    image: "/images/Filmfy.webp",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    liveLink: "https://filmfy.netlify.app",
    githubLink: "https://github.com/syamjith-dev",
    published: true,
    sortOrder: 1,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "she-and-shine",
    title: "She & Shine E-Commerce",
    category: "E-Commerce",
    description:
      "A modern e-commerce website with a clean, responsive storefront and interactive UI/UX design.",
    image: "/images/SheAndShine.webp",
    technologies: ["Node.js", "Express", "MongoDB", "Hbs"],
    liveLink: "https://she-and-shine.onrender.com",
    githubLink: "https://github.com/syamjith-dev",
    published: true,
    sortOrder: 2,
    createdAt: "2026-01-02T00:00:00.000Z",
    updatedAt: "2026-01-02T00:00:00.000Z",
  },
];

export const CORE_SKILLS = [
  { name: "HTML", category: "Frontend" },
  { name: "CSS", category: "Frontend" },
  { name: "JavaScript", category: "Language" },
  { name: "TypeScript", category: "Language" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "Node.js", category: "Backend" },
  { name: "Express.js", category: "Backend" },
  { name: "REST APIs", category: "Backend" },
  { name: "MongoDB", category: "Database" },
  { name: "Git & GitHub", category: "Version Control" },
] as const;

export const AI_TOOLS = [
  {
    name: "ChatGPT",
    role: "Architecture & Problem Solving",
  },
  {
    name: "Antigravity",
    role: "Agentic Coding & Verification",
  },
  {
    name: "Codex",
    role: "Code Generation & Refactoring",
  },
  {
    name: "GitHub Copilot",
    role: "Inline Pair Programming",
  },
  {
    name: "Claude",
    role: "System Design & Code Review",
  },
] as const;

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Scope & Architecture",
    description:
      "Define user flows, data models, and component boundaries upfront before writing code.",
    focus: ["Requirements", "Wireframes", "Data Schema"],
  },
  {
    step: "02",
    title: "AI-Assisted Implementation",
    description:
      "Combine React, Next.js, TypeScript, and Node.js with AI tooling to ship clean, modular code faster.",
    focus: ["Clean Components", "Responsive UI", "Rapid Iteration"],
  },
  {
    step: "03",
    title: "Auth, APIs & Security Checks",
    description:
      "Implement server-side validation, authentication, authorization, and basic security hygiene.",
    focus: ["Input Validation", "Protected Routes", "API Integration"],
  },
  {
    step: "04",
    title: "Polish & Deployment",
    description:
      "Refine typography, motion, accessibility, and Core Web Vitals before shipping to production.",
    focus: ["Accessibility", "SEO Metadata", "Production Build"],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Landing Pages & Business Sites",
    description:
      "Modern, responsive landing pages designed to communicate your message clearly and convert visitors.",
    deliverables: ["Responsive layout", "SEO metadata", "Contact integration"],
  },
  {
    number: "02",
    title: "Portfolio & Personal Brands",
    description:
      "Clean, distinctive portfolio websites with thoughtful typography, subtle motion, and fast page loads.",
    deliverables: ["Custom UI", "GSAP motion", "Dark & light mode"],
  },
  {
    number: "03",
    title: "Full-Stack Web Applications",
    description:
      "End-to-end web apps and e-commerce storefronts with authentication, databases, and API integrations.",
    deliverables: ["Next.js / React", "Node.js & APIs", "Admin dashboards"],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: "What type of websites do you build?",
    answer:
      "I build business websites, portfolio websites, landing pages, e-commerce storefronts, and full-stack React and Next.js web applications.",
  },
  {
    id: 2,
    question: "How do you use AI in your development workflow?",
    answer:
      "I use tools like ChatGPT, Antigravity, Codex, GitHub Copilot, and Claude to speed up scaffolding, refactoring, and debugging while personally reviewing architecture, security checks, and UI quality.",
  },
  {
    id: 3,
    question: "What technologies do you work with?",
    answer:
      "My core stack includes HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Node.js, Express.js, REST APIs, and MongoDB.",
  },
  {
    id: 4,
    question: "Are the websites responsive and accessible?",
    answer:
      "Yes. Every site is built mobile-first with semantic HTML, keyboard navigation support, and consistent layouts across mobile, tablet, and desktop.",
  },
  {
    id: 5,
    question: "Can you integrate authentication, APIs, and a backend?",
    answer:
      "Yes. I can implement server-side API routes, authentication and authorization flows, database integration, and admin panels.",
  },
  {
    id: 6,
    question: "How can I start a project with you?",
    answer:
      "Send a message through the contact form below with your project goal, timeline, and any reference links, and I will reply with the next step.",
  },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/syamjith-dev",
  instagram: "https://instagram.com/im_syam_jith",
  whatsapp: "https://wa.me/919447572837",
  linkedin: "https://www.linkedin.com",
};
