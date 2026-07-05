export interface HeroContent {
  greeting: string;
  rotatingTitles: string[];
  mainTitlePrefix: string;
  mainTitleHighlight: string;
  subheading: string;
  description: string;
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  outlineCta: { text: string; href: string };
  metrics: { value: string; label: string }[];
}

export interface AboutContent {
  badge: string;
  title: string;
  subtitle: string;
  mission: string;
  story: string[];
  coreValues: { title: string; description: string }[];
  keyStrengths: { title: string; description: string }[];
  quickBio: { label: string; value: string }[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  technologies: string[];
  benefits: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  phase: string;
  description: string;
  deliverables: string[];
}

export interface Project {
  id: string;
  title: string;
  category: string;
  image?: string;
  problem: string;
  solution: string;
  result: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  playStoreLink?: string;
  appStoreLink?: string;
  websiteLink?: string;
  status?: string;
  featured: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
  projectLink?: string;
  isPlaceholder?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  isPlaceholder?: boolean;
}

export interface ContactDetails {
  heading: string;
  subheading: string;
  email: string;
  whatsapp: string;
  phone?: string;
  location: string;
  workingHours: string;
  calendlyUrl?: string;
  socials: {
    platform: string;
    url: string;
    iconName: string;
  }[];
}

export interface BookingContent {
  heading: string;
  body: string;
  ctaText: string;
  ctaHref: string;
}

export interface FooterContent {
  tagline: string[];
  copyright: string;
}
