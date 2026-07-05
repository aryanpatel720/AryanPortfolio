import type { Project } from "@/types";

export const portfolioContent: Project[] = [
  {
    id: "beemxyz",
    title: "Beemz — Taxi & Ride Booking App",
    category: "Mobile / Flutter",
    problem:
      "Passengers and taxi service providers needed an efficient, real-time platform for booking, scheduling, and tracking rides securely.",
    solution:
      "Engineered a cross-platform mobile application in Flutter featuring Google Maps, Polyline routing for tracking, and payment integrations.",
    result:
      "Launched on both Android and iOS, enabling seamless ride scheduling and real-time navigation for drivers and passengers.",
    technologies: ["Flutter", "Dart", "Google Maps", "Polyline", "Firebase"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.beemxyz",
    appStoreLink: "https://apps.apple.com/us/app/beemz/id1609866877",
    status: "Live on Store",
    featured: true,
  },
  {
    id: "valveye",
    title: "ValvEye — Water Valve Management",
    category: "Mobile / Flutter",
    problem:
      "Monitoring and managing large industrial water flow valves manually was inefficient, time-consuming, and prone to oversight.",
    solution:
      "Developed a robust Flutter application integrated with IoT sensors to track water valve status, flow levels, and issue alerts in real time.",
    result:
      "Greatly simplified valve inspection workflows and prevented failures through automated remote notifications and data logging.",
    technologies: ["Flutter", "Dart", "IoT Integration", "Real-Time Databases"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.valve.eye.valveye",
    appStoreLink: "https://apps.apple.com/us/app/valveye-app/id6755808491",
    status: "Live on Store",
    featured: true,
  },
  {
    id: "dramawibe",
    title: "DramaWibe — Short Video & Store Box",
    category: "Mobile / Flutter",
    problem:
      "Users needed a central mobile app to watch short dramas, buy box office tickets, and purchase related digital media.",
    solution:
      "Developed a Flutter entertainment application with custom video players, ticket-booking features, and payment gateways.",
    result:
      "Provided users a fast, high-definition streaming experience with integrated retail store elements.",
    technologies: ["Flutter", "Dart", "Video Player", "Stripe API", "Node.js"],
    status: "Completed Project",
    featured: true,
  },
  {
    id: "flirza",
    title: "Flirza — Modern Dating App",
    category: "Mobile / Flutter",
    problem:
      "Dating platforms often suffer from slow matchmaking, spam profiles, and unintuitive swipe interactions.",
    solution:
      "Built a modern matchmaking app in Flutter with quick swiping, geolocation filters, and real-time private chat integration.",
    result:
      "Created an engaging dating experience with verified profile matching and fluid user interfaces.",
    technologies: ["Flutter", "Dart", "Node.js", "Firebase", "Google Maps API"],
    status: "Completed Project",
    featured: true,
  },
  {
    id: "indianchat",
    title: "Indian Chat — Live Chat & Social Dating",
    category: "Mobile / Flutter",
    problem:
      "Users needed a secure and localized social platform for real-time video, voice, and text chatting to make meaningful connections.",
    solution:
      "Created a Flutter-based chat app featuring real-time messaging, secure match algorithms, and interactive social profiles.",
    result:
      "Acquired a strong user base with high daily active usage and seamless regional matching.",
    technologies: ["Flutter", "Dart", "Firebase", "Real-Time Messaging"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.deccanappz.livechat.indianchat",
    status: "Live on Play Store",
    featured: false,
  },
  {
    id: "prameo",
    title: "Prameo — Calling & Messaging App",
    category: "Mobile / Flutter",
    problem:
      "Users required a stable, low-latency mobile calling app with secondary communication features such as messaging and file sharing.",
    solution:
      "Built a custom VoIP calling and text messaging app in Flutter, optimized for low bandwidth networks.",
    result:
      "Delivered crystal-clear voice calls and highly responsive text messaging, achieving excellent user retention.",
    technologies: ["Flutter", "Dart", "VoIP", "WebRTC", "Firebase"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.call.prameo",
    status: "Live on Play Store",
    featured: false,
  },
  {
    id: "bharatchat",
    title: "BharatChat — Social Networking",
    category: "Mobile / Flutter",
    problem:
      "A demand existed for a modern, secure social and messaging platform specifically designed for localized Indian communities.",
    solution:
      "Designed and built a Flutter social chat application with multi-language support, real-time messaging, and media sharing.",
    result:
      "Provided a localized social space, ensuring user privacy and rapid real-time messaging performance.",
    technologies: ["Flutter", "Dart", "Node.js", "MongoDB", "Socket.io"],
    status: "Completed Project",
    featured: false,
  },
  {
    id: "espera",
    title: "Espera — Voice & Chat Messaging",
    category: "Mobile / Flutter",
    problem:
      "Users required an immersive and secure voice-first social chat experience with seamless group conversations.",
    solution:
      "Implemented a Flutter messaging app utilizing high-quality audio streaming, group channels, and real-time chatting.",
    result:
      "Users experienced clear voice communication and low latency messaging in group settings.",
    technologies: ["Flutter", "Dart", "Firebase", "Agora SDK", "State Management"],
    status: "Completed Project",
    featured: false,
  },
  {
    id: "eurosales",
    title: "Euro Sales App",
    category: "Mobile / Flutter",
    problem:
      "Sales teams needed a mobile tool to manage leads, orders, and client data on the go without relying on desktop software.",
    solution:
      "Built a Flutter sales management application with offline capabilities and real-time data sync for field sales teams.",
    result:
      "Reduced paperwork and faster order processing, resulting in a measurable increase in sales pipeline velocity.",
    technologies: ["Flutter", "Dart", "REST APIs", "Firebase"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.euro.sales.app",
    status: "Live on Play Store",
    featured: false,
  },
  {
    id: "foodtango",
    title: "FoodTango",
    category: "Mobile / Flutter",
    problem:
      "Restaurants and food businesses needed a mobile ordering and delivery platform to reach customers directly without third-party commissions.",
    solution:
      "Built a Flutter food ordering app with menu management, real-time order tracking, and payment integration.",
    result:
      "Increased restaurant direct order volume and saved on commission fees while boosting customer loyalty.",
    technologies: ["Flutter", "Dart", "Firebase", "Payment Gateway"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.foodtango.app",
    status: "Live on Play Store",
    featured: false,
  },
  {
    id: "freegi",
    title: "Freegi",
    category: "Mobile / Flutter",
    problem:
      "Users needed access to free services and digital resources through a simple, well-designed mobile interface.",
    solution:
      "Developed a Flutter application providing access to curated free services with a smooth, user-friendly experience.",
    result:
      "Created a simple portal that achieved thousands of downloads and streamlined resource access.",
    technologies: ["Flutter", "Dart", "REST APIs"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.user.freegi",
    status: "Live on Play Store",
    featured: false,
  },
  {
    id: "foodsage",
    title: "FoodSage",
    category: "Mobile / Flutter",
    problem:
      "Restaurants needed smart tools to reduce food waste, manage inventory, and make data-driven decisions about their menus.",
    solution:
      "Developed a Flutter application with inventory tracking, waste monitoring, and AI-driven menu recommendations.",
    result:
      "Helped test restaurants cut down food waste by optimizing inventory and aligning preparation with predictive data.",
    technologies: ["Flutter", "Dart", "Firebase", "AI Integration"],
    playStoreLink: "https://play.google.com/store/apps/details?id=com.foodsage",
    status: "Live on Play Store",
    featured: false,
  },
];

export const portfolioIntro = {
  heading: "A Look at What I've Built",
  subheading:
    "Here's a selection from more than 40 mobile applications and 50 web platforms delivered across business management, AI tools, healthcare, productivity, and e-commerce.",
};
