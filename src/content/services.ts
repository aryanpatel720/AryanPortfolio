import type { Service } from "@/types";

export const servicesContent: Service[] = [
  {
    id: "flutter",
    title: "Flutter App Development",
    description:
      "Building cross-platform mobile apps for iOS and Android from a single, high-performance codebase. From simple MVPs to complex AI-integrated applications — shipped to Play Store and App Store.",
    iconName: "Smartphone",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "REST APIs",
      "BLoC / Riverpod",
      "Play Store Publishing",
      "App Store Publishing",
    ],
    benefits: [
      "One codebase for iOS, Android, and Web — reducing cost significantly",
      "Native-grade performance with smooth 60–120 FPS animations",
      "AI integration within mobile apps for smart, data-driven experiences",
      "Full lifecycle: from planning to store submission and long-term support",
    ],
  },
  {
    id: "fullstack",
    title: "Full Stack Web Development",
    description:
      "Designing and building high-quality web platforms, SaaS tools, admin dashboards, and API backends. Every product is built for performance, scalability, and real business results.",
    iconName: "Globe",
    technologies: [
      "Next.js",
      "React",
      "Node.js",
      "MongoDB",
      "PostgreSQL",
      "REST & GraphQL APIs",
      "Admin Dashboards",
    ],
    benefits: [
      "Fast-loading, SEO-optimised websites that rank and convert",
      "Scalable backend APIs built for growth from day one",
      "Full-stack ownership: frontend, backend, database, and deployment",
      "AI-powered web applications that automate business workflows",
    ],
  },
  {
    id: "ai",
    title: "AI Integration & Automation",
    description:
      "Adding intelligent AI capabilities to your existing or new applications — chatbots, automation workflows, document processing, and AI-powered search — without unnecessary complexity.",
    iconName: "Cpu",
    technologies: [
      "OpenAI / Claude APIs",
      "LangChain",
      "Python",
      "FastAPI",
      "Vector Databases",
      "Workflow Automation",
    ],
    benefits: [
      "Automate repetitive tasks and free your team for higher-value work",
      "AI features that are actually useful — not just buzzwords",
      "35+ AI projects delivered across mobile, web, and business tools",
      "Built for reliability and maintainability, not just demos",
    ],
  },
  {
    id: "consulting",
    title: "Business Solutions Consulting",
    description:
      "Not sure what technology you need, or whether an app, website, or system integration is the right call? I help businesses identify the right path before spending a single rupee on development.",
    iconName: "Shield",
    technologies: [
      "MVP Strategy",
      "Technical Roadmapping",
      "System Design",
      "Founder Consulting",
      "Maintenance & Support",
      "System Scaling",
    ],
    benefits: [
      "Identify the right solution before committing to development costs",
      "Avoid expensive rebuilds by starting with a solid architecture",
      "Ongoing technical advisory — not just one-off projects",
      "Long-term support structures so your system stays healthy post-launch",
    ],
  },
];

export const servicesIntro = {
  heading: "Not Just Apps or Websites — Complete Business Solutions",
  subheading:
    "Every business is different, so every solution should be too.",
  body: "I first understand your business problem, then build the right technology to solve it.",
  closing:
    "Whether you're validating an idea, building an MVP or scaling an existing business, I can help identify the right solution and build it properly.",
};
