export const appCategories = [
  "AI", "Business", "Food & commerce", "Health & fitness", "Media", "Mobility", "Social & communication", "Utilities", "Sports", "Other",
] as const;

type Category = typeof appCategories[number];

type Listing = {
  name: string;
  category: Category;
  android?: string;
  ios?: string;
  knownAs?: string;
  icon?: string;
  summary?: string;
  features?: readonly string[];
  website?: string;
  admin?: string;
  caseStudy?: string;
  note?: string;
};

const appleStore = "https://apps.apple.com/in/app/";
const hawksynListing = {
  name: "Hawksyn",
  category: "AI",
  android: "com.hyumeans.hawksyn",
  ios: appleStore + "hawksyn/id6820415968",
  summary: "Career intelligence for CV analysis, interview preparation and document generation.",
  website: "https://hawksyn.com/",
} satisfies Listing;
const playStore = "https://play.google.com/store/apps/details?id=";

const inventory: readonly Listing[] = [
  {
    name: "NaturalOilMill",
    knownAs: "Natural Oil Mill ERP",
    category: "Business",
    icon: "natural-oil-mill",
    summary: "An ERP for an oil mill, with stock, sales and agent management across mobile and web.",
    features: [
      "Manage factory inventory, stock movements and sales.",
      "Give agents their own dashboard to manage their work.",
      "Provide admin dashboards in both the mobile app and web app, with access for multiple users and administrators.",
    ],
    website: "https://naturaloilmill.web.app/web",
    admin: "https://naturaloilmill.web.app/",
  },
  {
    name: "KaryaSetu",
    category: "Business",
    icon: "karyasetu",
    summary: "Inventory, dispatch and machine operations for an embroidery and loom factory.",
    features: [
      "Record stock additions, removals and parcel dispatches.",
      "Manage embroidery machines, looms and other equipment and track machine tasks.",
      "Give multiple staff members access to the same operations system.",
    ],
  },
  {
    name: "CricRoyale",
    knownAs: "CricRoyal Cric Royal",
    category: "Sports",
    summary: "A cricket scoring and tournament management app for local matches.",
    features: [
      "Score matches ball by ball and follow live scorecards.",
      "Organize tournaments, fixtures, registrations and points tables.",
      "Follow live streams and track player performance across matches.",
    ],
    caseStudy: "https://mavanisolution.com/case-studies/cricroyale-cricket-scoring-and-tournament-management-app-case-study",
  },
  {
    name: "Artha GST Calculator",
    category: "Utilities",
    icon: "artha-gst-calculator",
    summary: "A login-free GST calculator with shortcuts for repeated calculations.",
    features: ["Calculate GST quickly.", "Use supplementary calculators and shortcut keys for common tasks."],
  },
  {
    name: "MoneyMap",
    category: "Utilities",
    icon: "moneymap",
    summary: "Personal expense tracking across wallets, bank accounts and app balances.",
    features: [
      "Track expenses and money returned across multiple accounts.",
      "Record balances for offline and online wallets, bank accounts and other apps.",
      "Back up tracking data.",
    ],
  },
  {
    name: "SnehMilan",
    category: "Business",
    icon: "snehmilan",
    summary: "A shared system for coordinating in-person gifts and student applications.",
    features: [
      "Keep recipient lists and in-person gift handoffs updated as multiple people work.",
      "Capture student applications through a form and review them in the app.",
      "Use Gemini to read student results and add entries to the application list.",
    ],
    note: "Gift API integration is pending.",
  },
  {
    name: "My Notes",
    knownAs: "Notes",
    category: "Utilities",
    icon: "my-notes",
    summary: "Personal notes with sketches, reminders and sharing.",
    features: ["Pin or hide notes.", "Add sketches and organize reminders on a calendar.", "Share notes when needed."],
  },
  {
    name: "TrendyCart",
    category: "Food & commerce",
    summary: "An e-commerce app for selling clothing and managing apparel sales.",
  },
  hawksynListing,
  { name: "beemz", category: "Mobility", android: "com.beemxyz", ios: "https://apps.apple.com/us/app/beemz/id1609866877", knownAs: "Beemr" },
  { name: "ValvEye App", category: "Utilities", android: "com.valve.eye.valveye", ios: "https://apps.apple.com/us/app/valveye-app/id6755808491" },
  { name: "Flirza Live", category: "Social & communication", android: "com.codestorehub.flirza.live.android" },
  { name: "Prameo", category: "Social & communication", android: "com.call.prameo" },
  { name: "Indian Desi Audio & Video Chat", category: "Social & communication", android: "com.deccanappz.livechat.indianchat" },
  { name: "Food Tango", category: "Food & commerce", android: "com.foodtango.app", knownAs: "FoodTango FoodTengo" },
  { name: "Freegi", category: "Food & commerce", android: "com.user.freegi", ios: appleStore + "freegi-user/id6755676435", knownAs: "Freegi User", summary: "The customer app for browsing groceries and placing delivery orders." },
  { name: "Euro Savance", category: "Business", android: "com.euro.sales.app", knownAs: "Euro Sales" },
  { name: "Foodsage", category: "Health & fitness", android: "com.foodsage", ios: appleStore + "foodsage-allergy-autoimmune/id6758288940" },
  { name: "Gallery: Photo Viewer & Album", category: "Media", android: "com.codestorehub.ai.photo.gallery", knownAs: "Gallery AI" },
  { name: "CAR247", category: "Mobility", android: "com.car247.user", ios: appleStore + "car247/id6773029576", knownAs: "Car247 User" },
  { name: "Car247 Expert", category: "Mobility", android: "com.car247.expert" },
  { name: "Popup Audio", category: "Media", android: "com.popupaudio", ios: appleStore + "popup-audio/id1601759961" },
  { name: "TRIQ OEM", category: "Business", android: "com.triqinnovationsManufacturer.app" },
  { name: "Triq Processor", category: "Business", android: "com.triqinnovations.processor" },
  { name: "Triq Employee", category: "Business", android: "com.tirqinvoationempolyee.app", knownAs: "Triq Empolyee" },
  { name: "Belzy", category: "Social & communication", android: "com.app.belzy" },
  { name: "Via Veda Partner", category: "Utilities", android: "com.viaveda.astrologer", ios: appleStore + "via-veda-partner/id6744160238", knownAs: "ViaVeda Astrologer" },
  { name: "Via Veda", category: "Utilities", android: "com.viaveda.customer", ios: appleStore + "via-veda/id6744160349", knownAs: "ViaVeda Customer" },
  { name: "PT Mate Member", category: "Health & fitness", android: "net.ptmate.ptmate_client", knownAs: "PtMate" },
  { name: "Hydrosense AI", category: "AI", android: "app.com.hydrosense", ios: appleStore + "hydrosenseai/id6759246981", knownAs: "HydrosenseAI" },
  { name: "Biolityq", category: "Other", android: "com.app.hydrosens", ios: appleStore + "biolityq/id6743143246", knownAs: "Hydrosense second app" },
  { name: "Oye Talk", category: "Social & communication", android: "com.app.oyetalk", knownAs: "OyeTalk", summary: "A consumer communication app for connecting with other users." },
  { name: "DetoxPathy", category: "Health & fitness", android: "com.Detox45healthcare.DetoxPathy", ios: appleStore + "detoxpathy/id6771672169", knownAs: "FatEndFit" },
  { name: "Bharath Chat", knownAs: "BharathChat", category: "Social & communication", android: "com.chat.bharath", summary: "A social app for live chat, video calls and real-time messaging." },
  { name: "Espera", category: "Other" },
  { name: "OyeTalk Host", knownAs: "OyeTalkHost", category: "Social & communication", summary: "The host-facing companion app for Oye Talk." },
  { name: "Prameo Host", knownAs: "PrameoHost Ladyline", category: "Social & communication", android: "com.call.prameohost", summary: "A host app for chats and video calls, listed as Ladyline on Google Play." },
  { name: "GRAFT", category: "Other" },
  { name: "Dramavibe", category: "Other" },
  { name: "Freegi Driver", category: "Food & commerce", android: "com.driver.freegi_partner", ios: appleStore + "freegi-partner/id6755764782", knownAs: "Freegi Partner", summary: "The delivery partner app for handling Freegi grocery orders." },
];

export const applications = inventory.map((app) => ({
  ...app,
  icon: app.icon || app.android ? `/apps/${app.icon ?? app.android}.webp` : undefined,
  googlePlay: app.android ? playStore + app.android : undefined,
}));

export const hawksyn = {
  name: hawksynListing.name,
  googlePlay: playStore + hawksynListing.android,
  ios: hawksynListing.ios,
  website: hawksynListing.website,
  screenshots: [
    { src: "/apps/hawksyn-preview-1.webp", alt: "Hawksyn app home screen with profile analysis and Skill Clocks" },
    { src: "/apps/hawksyn-preview-2.webp", alt: "Hawksyn Skill Clocks screen with four career assessments" },
  ],
  description: "An AI-powered career intelligence platform for CV analysis, career planning, interview preparation and document generation.",
  contribution: "I developed Flutter features, contributed Node.js and Express REST endpoints, and integrated OpenAI, Claude and Gemini APIs alongside PDF features, payments and push notifications.",
  stack: ["Flutter", "Node.js", "Express", "OpenAI", "Claude", "Gemini", "Firebase"],
} as const;
