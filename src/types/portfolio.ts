export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  liveLink: string;
  githubLink: string;
  published: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface PortfolioSettings {
  heroHeadline: string;
  heroTagline: string;
  aboutHeadline: string;
  aboutBio: string;
  availabilityText: string;
  contactEmail: string;
  contactPhone: string;
  location: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
  read: boolean;
}

export interface PortfolioStore {
  settings: PortfolioSettings;
  projects: Project[];
}

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
  focus: string[];
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
}
