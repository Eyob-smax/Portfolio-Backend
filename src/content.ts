/*
 * Everything the site says about Eyob, as plain data.
 *
 * The backend answers chat questions from an identical copy of this file, so it
 * must not import anything. After editing, run `npm run sync:content`.
 */

export type Category = "backend" | "full-stack" | "frontend" | "bots" | "tools";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  details: string[];
  categories: Category[];
  tags: string[];
  /** Paths under src/assets/projects, without the extension. */
  images: string[];
  source?: string;
  visit?: string;
  visitLabel?: string;
  /** Shown in place of links when the work cannot be shared. */
  privateNote?: string;
}

export interface Job {
  org: string;
  role: string;
  period: string;
  place: string;
  summary: string;
  result?: { figure: string; label: string };
}

export const profile = {
  name: "Eyob Simachew",
  role: "Full-stack engineer",
  location: "Addis Ababa, Ethiopia",
  intro:
    "Full-stack engineer in Addis Ababa with 5+ years of production work, now remote with teams in London and Texas. Mostly TypeScript: NestJS, Bun, Next.js and PostgreSQL.",
  email: "eyobsmax@gmail.com",
  phone: "+251 98 026 3141",
  languages: ["Amharic (native)", "English (fluent)"],
  links: [
    { label: "GitHub", href: "https://github.com/Eyob-smax" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/eyob-simachew" },
    { label: "Telegram", href: "https://t.me/alnova19" },
    { label: "X", href: "https://x.com/eyoba_smax" },
    { label: "Instagram", href: "https://www.instagram.com/eyoba_smax" },
  ],
  channel: "https://t.me/devwitheyob",
};

export const jobs: Job[] = [
  {
    org: "Propily",
    role: "Full-stack developer",
    period: "Oct 2026 – now",
    place: "Remote, London",
    summary:
      "A property viewing scheduler where agencies never see each other's data and no slot is ever booked twice, with a calendar that stays live on every open screen.",
    result: { figure: "20 at once", label: "end as 1 booking and 19 clean conflicts" },
  },
  {
    org: "Rem Assistance",
    role: "Full-stack engineer",
    period: "Jun 2026 – now",
    place: "Remote, Texas",
    summary:
      "I own the Next.js and TanStack frontend, and the integrations, of a platform that trains Ethiopian professionals and connects them with US companies.",
    result: { figure: "61 to 96", label: "mobile PageSpeed score, with SEO at 100" },
  },
  {
    org: "Addis Ababa University",
    role: "Backend engineer, contract",
    period: "Sep 2025 – Feb 2026",
    place: "Addis Ababa",
    summary:
      "The NestJS and Bun backend of a national voice data platform in Amharic, Afaan Oromo and Somali, with automatic and human review of every recording.",
    result: { figure: "100K+", label: "audio submissions collected" },
  },
  {
    org: "Certa Technologies",
    role: "Backend and AI automation engineer",
    period: "Jan 2024 – May 2026",
    place: "Addis Ababa",
    summary:
      "Backend, AI and automation work for 8+ clients in education, healthcare and marketing. I led a live AI service from PHP to Bun and mentored 5+ junior developers.",
    result: { figure: "40% faster", label: "AI service after the move to Bun" },
  },
  {
    org: "Eaglepoint AI",
    role: "Full-stack engineer, team lead",
    period: "Jun 2024 – Feb 2025",
    place: "Remote, New York",
    summary:
      "Infrastructure for collecting and reviewing AI training data, plus reference solutions and test suites used to train ByteDance's Seed model. I led a team of four.",
    result: { figure: "20+", label: "experts using the review system" },
  },
  {
    org: "Dashen Breweries",
    role: "Full-stack engineer, contract",
    period: "May – Aug 2023",
    place: "Addis Ababa",
    summary:
      "A recruitment platform covering courses, candidate screening and hiring, delivered in full within a four-month contract.",
    result: { figure: "7,000+", label: "graduates trained, certified and hired" },
  },
  {
    org: "Brana Technologies",
    role: "Backend engineer",
    period: "Apr 2021 – Jun 2022",
    place: "Addis Ababa",
    summary: "The REST API behind a tourist guiding platform for Ethiopia.",
  },
];

export const alongside = [
  {
    title: "Eskista Marketplace",
    text: "Founder and backend engineer of an equipment-rental marketplace for Ethiopia, built as a Telegram Mini App. In development, with 200+ API endpoints.",
  },
  {
    title: "Freelance automation",
    text: "Booking and reminders for 5 dental clinics, and a video pipeline that saves one client about 10 hours a week. Rated 5.0 on Upwork.",
  },
  {
    title: "Teaching and community",
    text: "I run the DevWithEyob channel on Telegram, mentored Node.js students at Google Developer Groups AAU, and lead the volunteers building free apps for GBI Gubae.",
  },
];

/** Grouped by how deep the experience goes, from the skill profile. */
export const skills = [
  {
    level: "Know in depth",
    items: ["TypeScript", "Node.js", "NestJS", "REST API design", "Prisma", "Telegram bots and Mini Apps"],
  },
  {
    level: "Use across many projects",
    items: [
      "PostgreSQL", "Redis", "Bun", "Hono", "Express", "React", "Next.js", "TanStack",
      "Tailwind CSS", "Drizzle", "MongoDB", "Supabase", "BullMQ", "WebSockets", "OAuth and RBAC",
      "Docker", "Linux", "Nginx", "GitHub Actions", "Vitest", "LLM integration", "n8n",
    ],
  },
  {
    level: "Have worked with",
    items: ["Go", "Python", "FastAPI", "Java", "GraphQL", "tRPC", "Fastify", "AWS", "MCP and AI agents", "RAG"],
  },
];

export const education = [
  "BSc in Computer Science, Addis Ababa University",
  "Software Engineering Program, ALX Africa",
  "Software Design and Engineering, Frontend Masters",
  "Mentor certificate, Google Developer Groups",
];

export const projects: Project[] = [
  {
    slug: "propily-viewing-scheduler",
    title: "Propily viewing scheduler",
    summary:
      "Property viewings for several agencies at once. The database itself refuses double bookings and keeps every agency's data apart.",
    details: [
      "Letting agencies share one system, but must never see each other's diaries. Row-level security in PostgreSQL enforces that for every query, so a bug in the app cannot leak another agency's data.",
      "Double bookings are blocked by the database too, for both the property and the agent. When 20 people go for the same slot, one gets it and 19 get a clear answer straight away.",
      "The calendar supports drag and drop, stays in sync across open windows, and handles the days when UK clocks change. The public repository runs with one command and made-up demo data.",
    ],
    categories: ["full-stack", "backend"],
    tags: ["Next.js 15", "TypeScript", "PostgreSQL 16", "Row-level security", "Server-Sent Events", "MapLibre", "Docker"],
    images: ["propily/calendar", "propily/suggestions", "propily/properties"],
    source: "https://github.com/Eyob-smax/propily-viewing-scheduler",
  },
  {
    slug: "eldcp",
    title: "ELDCP, Ethiopian language data",
    summary:
      "The platform a university uses to collect and check voice recordings in Ethiopian languages, for training AI models.",
    details: [
      "Contributors receive a personal link with prompts and record themselves reading them. Each recording is checked automatically for clarity, then reviewed by people.",
      "If two reviewers disagree, the recording goes to a third to decide. Approved work turns into invoices for contributors and reviewers, and into clean datasets for export.",
      "I worked on the backend in a team of five: more than 65 endpoints and four roles, running in Docker behind Nginx.",
    ],
    categories: ["backend"],
    tags: ["NestJS", "Bun", "Prisma", "PostgreSQL", "JWT", "Docker", "Nginx", "GitHub Actions"],
    images: ["ELDCP/dashboard", "ELDCP/home", "ELDCP/submissions", "ELDCP/profile"],
    privateNote: "The code and deployment are private under an NDA.",
  },
  {
    slug: "arifqueue",
    title: "ArifQueue",
    summary:
      "Clinic queues you can join from home, with live waiting times and a map of clinics nearby.",
    details: [
      "Patients find a clinic on the map, join the queue for the service they need, and watch their place move. They are told when their turn is close.",
      "Clinic staff run the queue from a live board: calling patients, pausing, and marking no-shows. They also see waiting times and busy hours.",
      "Administrators approve staff, manage clinics across several countries, and can trace every administrative action.",
    ],
    categories: ["full-stack"],
    tags: ["Next.js", "Drizzle", "Better Auth", "Socket.IO", "Maps", "AI"],
    images: ["arifQueue/landing", "arifQueue/map", "arifQueue/queue", "arifQueue/admin", "arifQueue/ai"],
    source: "https://github.com/Eyob-smax/AfriQueue",
    visit: "https://afri-queue-ts2g.vercel.app/",
  },
  {
    slug: "techvibe-bot",
    title: "TechVibe Bot",
    summary:
      "Looks after my Telegram channel: tags posts, saves articles to the journal on this site, and suggests grammar fixes.",
    details: [
      "When I publish a post, the bot adds the channel's footer and tags without disturbing links, code or formatting. Articles are saved with their topics, and the journal on this site shows them.",
      "On request it sends a post to Google Gemini and messages me the corrected version with a button. Nothing changes on the channel until I press it.",
      "An end-to-end test runs the real bot against a simulated Telegram server and a temporary database.",
    ],
    categories: ["bots", "backend"],
    tags: ["NestJS", "TypeScript", "Telegraf", "Prisma", "PostgreSQL", "Google Gemini"],
    images: ["techvibe-bot/channel"],
    source: "https://github.com/Eyob-smax/TechVibe_bot",
    visit: "https://t.me/devwitheyob",
    visitLabel: "Open the channel",
  },
  {
    slug: "hasab-sdk",
    title: "Hasab AI SDK",
    summary:
      "A typed client for Hasab AI, whose speech and text models understand Ethiopian languages such as Amharic.",
    details: [
      "Hasab AI handles Amharic unusually well, but its API meant writing the same request code again and again. This package covers chat, transcription, translation and text to speech.",
      "It supports streaming replies, file uploads and typed errors, and is published on npm.",
    ],
    categories: ["tools"],
    tags: ["TypeScript", "Node.js", "Streaming", "npm package"],
    images: ["hasab-sdk/main", "hasab-sdk/code", "hasab-sdk/downloads"],
    source: "https://github.com/Eyob-smax/hasab_sdk",
    visit: "https://www.npmjs.com/package/hasab-sdk",
    visitLabel: "View on npm",
  },
  {
    slug: "cod-stat",
    title: "Cod Stat",
    summary:
      "A command-line tool that shows what a codebase is made of: lines, density, function sizes and the largest files.",
    details: [
      "It reads more than 15 languages, skips what you tell it to, and prints a coloured table or JSON for use in CI.",
      "Published on npm.",
    ],
    categories: ["tools"],
    tags: ["Node.js", "TypeScript", "Commander.js", "npm package"],
    images: ["cod-stat/code", "cod-stat/main", "cod-stat/condstat-downlods"],
    source: "https://github.com/Eyob-smax/cod-stat",
    visit: "https://www.npmjs.com/package/cod-stat",
    visitLabel: "View on npm",
  },
  {
    slug: "parcel-tracking",
    title: "Parcel tracking",
    summary:
      "Parcel management built for a client: create shipments, update their status and follow them on a map.",
    details: [
      "Staff create parcels and move them through each step of delivery. Customers follow progress on a map.",
      "Senders, couriers and administrators each see only what their role needs.",
    ],
    categories: ["full-stack"],
    tags: ["React", "TypeScript", "Supabase", "Redux", "Tailwind CSS"],
    images: ["parcelTracking/homePage", "parcelTracking/map", "parcelTracking/tracker"],
    source: "https://github.com/Eyob-smax/United-parcel-service",
    visit: "https://united-parcel-service.vercel.app/",
  },
  {
    slug: "gbi-gubae-portal",
    title: "Gbi Gubae portal",
    summary:
      "Student registration and administration for the 6 Kilo Gibi Gubae fellowship at Addis Ababa University.",
    details: [
      "Students register online, and administrators manage the records from a dashboard with role-based access.",
      "I lead its development as a volunteer.",
    ],
    categories: ["full-stack", "backend"],
    tags: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Supabase"],
    images: ["gbigubaeProject/adminPage", "gbigubaeProject/map", "gbigubaeProject/responsibility"],
    source: "https://github.com/Eyob-smax/6kilogbigubae",
    visit: "https://6kilogbigubae.vercel.app/",
  },
  {
    slug: "develevate",
    title: "DevElevate",
    summary:
      "Practice questions, notes, tasks and a focus timer for developers, in one installable app.",
    details: [
      "Google Gemini writes programming questions with explanations and test cases. Notes, tasks and a Pomodoro timer sit beside them.",
      "It installs on a phone and its core features work offline.",
    ],
    categories: ["full-stack"],
    tags: ["TypeScript", "Node.js", "Express", "MongoDB", "Google Gemini", "PWA"],
    images: ["DevElevate/homePage", "DevElevate/AiSection", "DevElevate/Timer"],
    source: "https://github.com/Eyob-smax/DevElevate",
  },
  {
    slug: "spacecast",
    title: "SpaceCast",
    summary: "A podcast player for searching and listening to more than four million shows, also offline.",
    details: [
      "Search comes from the Podcast Index, through a small Express server that keeps the keys private.",
      "Written without a framework, and installable on a phone or computer.",
    ],
    categories: ["frontend"],
    tags: ["JavaScript", "Node.js", "Express", "PWA"],
    images: ["podcastPlayer/desktopHomePage", "podcastPlayer/searchResults", "podcastPlayer/listenPage"],
    source: "https://github.com/Eyob-smax/SpaceCast-podcastApp",
    visit: "https://spacecast-podcastapp.onrender.com/",
  },
  {
    slug: "expense-tracker",
    title: "Expense Tracker",
    summary: "Personal spending by category, with budgets and charts.",
    details: [
      "Record what you spend, sort it into categories, and see where the money goes on an analytics page.",
    ],
    categories: ["frontend"],
    tags: ["React", "TypeScript", "Supabase", "Redux", "Tailwind CSS"],
    images: ["expenseTracker/analytics", "expenseTracker/overviewPage", "expenseTracker/EditExpense", "expenseTracker/login"],
    source: "https://github.com/Eyob-smax/Expense-Tracker",
    visit: "https://expense-tracker-one-taupe.vercel.app/",
  },
  {
    slug: "voice-to-text-bot",
    title: "Voice to text bot",
    summary:
      "Turns Telegram voice messages into text. I built it after a friend sent me one in the middle of a lecture.",
    details: [
      "Forward a voice message and the bot replies with the words, transcribed by AssemblyAI. The audio is not stored.",
    ],
    categories: ["bots"],
    tags: ["Node.js", "Telegraf", "AssemblyAI"],
    images: ["VoiceToText/transcribed1", "VoiceToText/startPage", "VoiceToText/transcribed2"],
    source: "https://github.com/Eyob-smax/Voice_To_Text-Bot",
    visit: "https://t.me/voice_T_text_bot/",
    visitLabel: "Open in Telegram",
  },
  {
    slug: "media-downloader-bot",
    title: "Media downloader bot",
    summary: "Saves videos or just their audio from a link, one at a time or in bulk.",
    details: [
      "Downloads run in parallel behind a queue, so a long list does not block everybody else.",
    ],
    categories: ["bots"],
    tags: ["Node.js", "Telegraf", "yt-dlp"],
    images: ["youtubeVideoDowloader/downloader2", "youtubeVideoDowloader/downloader1", "youtubeVideoDowloader/downloader3"],
    source: "https://github.com/Eyob-smax/Media-Downloader-bot",
    visit: "https://t.me/yt_video_dowloader_bot/",
    visitLabel: "Open in Telegram",
  },
  {
    slug: "simple-shop",
    title: "Simple shop",
    summary: "An early storefront in plain HTML, CSS and JavaScript, with collections, product pages and a cart.",
    details: ["Built without a framework, to learn the fundamentals properly."],
    categories: ["frontend"],
    tags: ["HTML", "CSS", "JavaScript"],
    images: ["SimpleEcommerce/collectionsPage", "SimpleEcommerce/mainPage", "SimpleEcommerce/subscribe"],
    source: "https://github.com/Eyob-smax/United-parcel-service/tree/main/project",
    visit: "https://project-ards.vercel.app/",
  },
];
