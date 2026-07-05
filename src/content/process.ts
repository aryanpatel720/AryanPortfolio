import type { ProcessStep } from "@/types";

export const processContent: ProcessStep[] = [
  {
    step: 1,
    title: "Discovery",
    phase: "UNDERSTAND",
    description:
      "We start by understanding your business, your users, and the problem you're trying to solve. No assumptions, no templates — just honest conversation about what you need and what makes sense to build.",
    deliverables: [
      "Requirements Document",
      "Technical Recommendations",
      "Project Scope & Timeline",
    ],
  },
  {
    step: 2,
    title: "Planning",
    phase: "STRATEGY",
    description:
      "Before writing a single line of code, we map out the architecture — database design, API structure, user flows, and technology choices. Planning saves weeks of rework later.",
    deliverables: [
      "System Architecture Blueprint",
      "Database Schema Design",
      "Detailed Project Plan",
    ],
  },
  {
    step: 3,
    title: "Design",
    phase: "EXPERIENCE",
    description:
      "Creating clean, intuitive interfaces that match your brand and guide users naturally through your product. Design is reviewed and approved before development begins.",
    deliverables: [
      "UI/UX Wireframes",
      "Design System & Components",
      "Prototype for Review",
    ],
  },
  {
    step: 4,
    title: "Development",
    phase: "BUILD",
    description:
      "Writing clean, modular, well-documented code built for the long term. You receive regular updates, staging access, and full transparency throughout the development process.",
    deliverables: [
      "Staging Environment Access",
      "Weekly Progress Updates",
      "Source Code Repository",
    ],
  },
  {
    step: 5,
    title: "Testing",
    phase: "QUALITY",
    description:
      "Every feature is tested thoroughly — functionality, edge cases, performance, and security — before anything reaches your users. Quality is not optional.",
    deliverables: [
      "Bug-Free Functionality Report",
      "Performance & Load Testing",
      "Security Review",
    ],
  },
  {
    step: 6,
    title: "Deployment",
    phase: "LAUNCH",
    description:
      "Launching your product to the world — whether that's submitting to the Play Store and App Store, deploying to a cloud server, or going live with a web platform. Full handover included.",
    deliverables: [
      "App Store / Play Store Submission",
      "Cloud Deployment & Setup",
      "Full Code & Access Handover",
    ],
  },
  {
    step: 7,
    title: "Long-Term Support",
    phase: "SUSTAIN",
    description:
      "The relationship doesn't end at launch. I provide ongoing support, maintenance, and technical guidance to keep your product stable, secure, and evolving as your business grows.",
    deliverables: [
      "Post-Launch Monitoring",
      "Bug Fixes & Patch Updates",
      "Feature Roadmap Support",
    ],
  },
];
