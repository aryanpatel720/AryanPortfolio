import { site } from "@/config/site";

export const profile = {
  headline: site.role,
  introduction:
    "I’m Aryan Savaliya. I build Android and iOS apps, websites, SaaS products and ERP systems that fit how people and businesses work.",
  summary:
    "Mobile app and custom software developer with professional experience since December 2022. I build Android and iOS apps, web applications and business systems, including ERP and SaaS, and take them through testing, store publishing and web deployment. My work includes backend APIs, real-time communication, multimedia and generative AI integrations.",
  languages: ["Gujarati · Native", "Hindi · Fluent", "English · Professional"],
} as const;

type Role = {
  title: string;
  employer: string;
  period: string;
  current?: boolean;
  summary: string;
  details: readonly string[];
  tools: readonly string[];
};

export const experience: readonly Role[] = [
  {
    title: "Senior Mobile App Developer",
    employer: "Xentrix Labs",
    period: "June 2024 – Present",
    current: true,
    summary: "Build production mobile applications across OTT, communication, fintech, logistics, utilities and AI.",
    details: [
      "Develop mobile architecture and integrate real-time communication, streaming and media processing.",
      "Integrate AI APIs, payments, PDF features and Firebase push notifications, and contribute to REST API development.",
      "Collaborate with clients and engineering teams on debugging, testing and production delivery.",
    ],
    tools: ["Flutter", "WebRTC", "FFmpeg", "RTMP", "Firebase", "Node.js", "GetX", "Riverpod"],
  },
  {
    title: "Flutter Developer",
    employer: "Mavani Solution",
    period: "December 2022 – May 2024",
    summary: "Built client applications from scratch and carried them through production deployment.",
    details: [
      "Integrated REST APIs, Firebase Authentication, realtime services and offline and online storage.",
      "Implemented AdMob and Facebook Audience Network and improved responsive layouts and performance.",
    ],
    tools: ["Flutter", "Dart", "REST APIs", "Firebase", "AdMob"],
  },
];

export const skills = [
  { title: "Mobile & state", items: ["Flutter", "Dart", "Kotlin", "Swift", "Java", "React Native", "XML", "GetX", "Riverpod", "Provider"] },
  { title: "Web & APIs", items: ["React.js", "Next.js", "JavaScript", "HTML", "CSS", "Node.js", "Express.js", "REST APIs"] },
  { title: "Systems languages", items: ["C", "C++"] },
  { title: "Data & cloud", items: ["Firebase", "Firestore", "Realtime Database", "Cloud Functions", "MongoDB", "MySQL", "Supabase", "SQLite"] },
  { title: "Real-time & AI", items: ["WebRTC", "Agora", "FFmpeg", "RTMP", "OpenAI API", "Claude API", "Gemini API"] },
  { title: "Tooling & release", items: ["Git", "GitHub", "Android Studio", "Xcode", "VS Code", "Google Play Console", "Apple App Store", "Web hosting"] },
] as const;

export const technologyStrip = [
  "Flutter", "Swift", "Kotlin", "Java", "JavaScript", "Node.js", "Next.js", "Express.js", "HTML",
  "CSS", "C++", "C", "Dart", "XML", "React.js", "React Native", "Firebase", "MongoDB",
  "WebRTC", "FFmpeg", "Gemini API",
] as const;

export const education = [
  { title: "B.Tech in Computer Engineering", school: "Swarnim Startup & Innovation University, Gandhinagar", status: "In progress · External study" },
  { title: "Diploma in Computer Engineering", school: "Swarnim University", status: "Completed in 2025" },
] as const;

export const industries = [
  "OTT / video streaming", "Audio / podcasts", "Chat / messaging", "Calling", "Live streaming",
  "Cricket / sports", "Food delivery", "Taxi / ride booking", "Logistics / GPS", "E-commerce / marketplaces",
  "Fintech / payments", "Dating", "Social media", "AI chatbots", "Health / fitness", "ERP", "CRM", "Utilities",
  "Booking", "Customer / partner apps", "News / content", "Web", "Admin panels", "Backend", "File / cloud storage",
  "Security / privacy", "Image, audio & video editing",
] as const;

export const services = [
  { title: "Mobile applications", summary: "Android and iOS development, from architecture and integrations through device testing and store release." },
  { title: "Websites & SaaS", summary: "Public websites, authenticated web apps and backend APIs built around the product’s workflows." },
  { title: "ERP & business software", summary: "Custom dashboards and systems for stock, sales, staff access and day-to-day operations." },
  { title: "AI & real-time features", summary: "Generative AI integrations, audio and video calling, live streaming and multimedia workflows." },
] as const;

export const process = [
  { title: "Scope", summary: "Clarify the problem, platform and release requirements." },
  { title: "Build", summary: "Design the architecture, develop the interface and integrate services." },
  { title: "Test", summary: "Debug core flows, check device layouts and tune performance." },
  { title: "Release", summary: "Prepare app store submissions or deploy the web application." },
] as const;

export const faq = [
  { question: "Do you work remotely?", answer: "Yes. I’m based in Surat, India and open to remote roles and freelance projects." },
  { question: "Can you take an app through release?", answer: "Yes. I handle Android and iOS publishing through Google Play and the Apple App Store, as well as web hosting and deployment." },
  {
    question: "What platforms and systems do you work on?",
    answer:
      "I build Android and iOS mobile applications (Flutter, Kotlin, Swift, React Native), public websites and authenticated web apps (Next.js, React, Node.js, Express), custom business ERPs, and AI or real-time communication integrations.",
  },
  {
    question: "How do we kick off a project?",
    answer:
      "Use the project brief form below to open a prefilled WhatsApp message, or email me directly. We can review your platform goals, scope, and target timeline before writing code.",
  },
] as const;
