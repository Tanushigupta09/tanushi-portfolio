export type Discipline = "Full Stack" | "Frontend" | "Mobile";

export interface Project {
  index: string;
  title: string;
  tagline: string;
  discipline: Discipline[];
  year: string;
  role: string;
  stack: string[];
  bullets: string[];
  metrics?: { label: string; value: string }[];
  href?: string;
  images?: string[];
  imageAlt?: string;
  surface?: "web" | "mobile";
}

export const profile = {
  name: "Tanushi Gupta",
  role: "Frontend-Heavy Engineer",
  subRoles: ["Frontend", "React Native", "Backend"],
  location: "Gurugram, IN",
  email: "guptadeepali1972@gmail.com",
  phone: "+91 9756703490",
  linkedin: "https://www.linkedin.com/in/tanushi/",
  blurb:
    "Frontend-heavy engineer building production interfaces end to end — from AI-powered web platforms and real-time SaaS to React Native apps live on iOS & Android. Backend, infra and mobile in the same hands. Two years at UIX Labs taking enterprise software from 0 to 1.",
  longBlurb:
    "I'm a frontend-heavy engineer who lives in the interface — building UIs that feel inevitable, then wiring the APIs, infra and React Native clients that make them work. Six production platforms across web and native, all owned end-to-end. I think a lot about state, motion, and the seams between systems.",
};

export const stack = {
  frontend: [
    "React",
    "Next.js (App Router)",
    "React Native",
    "TypeScript",
    "Tailwind",
    "MaterialUI",
    "Framer Motion",
  ],
  state: [
    "Redux Toolkit",
    "Zustand",
    "React Query",
    "Context API",
    "React Hook Form",
    "Zod",
  ],
  backend: [
    "Nest.js",
    "Node.js",
    "REST APIs",
    "Server-Sent Events",
    "PostgreSQL",
    "ClickHouse",
    "Redshift",
    "Gemini AI",
  ],
  infra: [
    "GitHub Actions CI/CD",
    "AppsOnAir",
    "App Store Connect",
    "Google Play Console",
    "TestFlight",
    "Firebase (Auth, Firestore, Remote Config)",
    "OTA updates",
    "Stripe",
    "Razorpay",
  ],
};

export const experience = {
  company: "UIX Labs",
  location: "Gurugram",
  role: "Software Engineer",
  period: "June 2024 — Present",
  summary:
    "Owning the frontend (and stretching into backend, mobile and release infra) for six production platforms spanning B2B SaaS, AI tooling, and consumer mobile.",
  highlights: [
    "Shipped two production React Native apps (iOS + Android) end-to-end — spec to store release, with the full mobile interface, navigation and offline behaviour in my hands.",
    "Built the frontend of four 0→1 web platforms in Next.js + React, taking interfaces from Figma through deployment — and stretching into Nest.js / Gemini work on Attelion and Plnnr when full-stack ownership was the fastest path.",
    "Designed mobile release infrastructure from scratch: code signing, CI/CD, OTA updates via CodePush, in-app maintenance flows — so the UI work I shipped could actually reach users without friction.",
    "Drove measurable interface wins: −28% cart abandonment, +60% engagement, LCP 3.8s → 1.4s, 93% chatbot latency improvement.",
  ],
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Attelion",
    tagline: "AI-powered database analytics SaaS.",
    discipline: ["Full Stack"],
    year: "2025",
    role: "Full-stack ownership · Next.js · Nest.js · Gemini",
    stack: ["Next.js", "Nest.js", "Gemini AI", "PostgreSQL", "Redshift", "ClickHouse"],
    bullets: [
      "Multi-tenant SaaS where organisations connect Postgres, Redshift or ClickHouse via SSH tunnel or direct connection in under 60 seconds — including encrypted credential storage, automatic schema introspection, and per-tenant connection pooling.",
      "Natural-language query interface: analysts type plain-English questions and receive charts, tables and AI insights — powered by a Gemini-backed NLP-to-SQL pipeline with strict read-only enforcement (no DELETE / UPDATE / DROP statements ever reach the database).",
      "Designed the prompt + tool-use pipeline so Gemini emits SQL, executes it through a sandboxed runner, then summarises results — surfacing the generated SQL alongside data so analysts can verify, iterate and learn.",
      "Built the visualisation layer: auto-detects column types and proposes the right chart (bar / line / area / pivot table) with editable axes and persistent saved views.",
      "GitHub integration auto-detects service errors via webhook listeners, raises a PR with a Gemini-suggested fix, and assigns the right reviewer based on CODEOWNERS — reducing incident triage time from hours to minutes.",
      "Owned the full surface: multi-step onboarding wizard, schema explorer, query history with star/share, CSV / Parquet exports, role-based access control, audit log, and per-workspace billing.",
      "Architected the Nest.js backend with separate gateway / orchestrator / runner services, BullMQ job queues, and ClickHouse-backed metrics for query observability.",
    ],
    href: "https://attelion.com",
    images: ["/projects/attelion.png"],
    imageAlt: "Attelion homepage — Raw data to structured business insights",
    surface: "web",
  },
  {
    index: "02",
    title: "Plnnr",
    tagline: "A Linear alternative, built in-house.",
    discipline: ["Full Stack"],
    year: "2025",
    role: "Architecture · API design · Frontend delivery",
    stack: ["Next.js", "Nest.js", "PostgreSQL", "Real-time"],
    bullets: [
      "End-to-end project management platform purpose-built to replace Linear — cut external SaaS spend and gave engineering full control over schema, billing model, and roadmap.",
      "Full project / ticket CRUD with optimistic UI: cmd-K palette for instant ticket creation, drag-to-reorder backlog, inline edit on every field — keystroke-level responsiveness matched to Linear's bar.",
      "Bandwidth-aware auto-assignment: computes each engineer's open-ticket load and capacity from sprint config, then suggests the lightest-loaded assignee on ticket creation — eliminating manual triage in standups.",
      "Real-time status / comment / @-mention sync via a WebSocket layer — presence indicators show who's viewing the same ticket, with conflict-free collaborative edits on rich-text descriptions.",
      "Sprint engine: project + sprint creation, ticket triage with priority, labels, attachments, sub-tasks; sprint planning view that warns when sprint scope exceeds aggregated team bandwidth.",
      "Granular analytics dashboards — team velocity, individual completion rates, open-issue aging, throughput vs. WIP — built directly on Postgres aggregates with materialised views for sub-200ms dashboard loads.",
      "Webhooks + REST API surface for downstream integrations (CI status, deploy events, Slack reminders) and a Linear-style cmd-K shortcut sheet.",
    ],
    href: "https://plnnr.co",
    images: ["/projects/plnnr.png"],
    imageAlt: "Plnnr — Linear-alternative project management",
    surface: "web",
  },
  {
    index: "03",
    title: "Demandify",
    tagline: "Enterprise demand-gen & outbound campaigns.",
    discipline: ["Frontend"],
    year: "2024",
    role: "End-to-end frontend ownership",
    stack: ["React", "Next.js", "TanStack Query", "React Hook Form", "Zod", "Stripe", "Razorpay"],
    bullets: [
      "Enterprise B2B campaign platform targeting a curated database of software engineers worldwide — owned the end-to-end frontend for audience targeting, email composition, follow-up sequences, deliverability and reporting.",
      "Multi-step campaign wizard with React Hook Form + Zod: every field schema-validated, server errors mapped back to fields, debounced draft auto-save to the API every 4s, step-level validation gates, and resume-where-you-left-off UX to prevent data loss across long workflows.",
      "Audience-targeting UI stays responsive at 100K+ rows by combining TanStack Query cursor pagination with windowed (virtualized) row rendering, server-side filters (role, seniority, geo, company size), saved segments, and bulk-action toolbar.",
      "Configurable follow-up sequence builder: drag-to-reorder steps via dnd-kit, per-step delays, conditional triggers (opened / clicked / replied), dynamic merge-field variables, and a live preview pane that renders the templated email exactly as the recipient will see it.",
      "Email composer with HTML + plaintext modes, AI subject-line suggestions, spam-score linting, attachment handling and per-account sending-warmup awareness.",
      "Integrated Stripe + Razorpay end-to-end for plan purchases and seat upgrades: 3DS challenges, SCA flows, webhook-driven entitlement updates, idempotent retries, failed-payment recovery with smart dunning, and proration on mid-cycle plan changes.",
      "Built a delivery-tracking dashboard surfacing opens / clicks / replies / bounces with cohort segmentation and CSV exports — gave revenue teams a single source of truth.",
      "Hardened the form / payment flows with Sentry instrumentation, structured logging and replay sessions — drove a measurable drop in support tickets around campaign creation.",
    ],
    href: "https://demandifymedia.com",
    images: ["/projects/demandify.png"],
    imageAlt: "Demandify Media — enterprise demand generation",
    surface: "web",
  },
  {
    index: "04",
    title: "Stackforce",
    tagline: "AI recruiting agent for hiring teams.",
    discipline: ["Frontend"],
    year: "2024",
    role: "Frontend · streaming UI · perf",
    stack: ["Next.js App Router", "Server-Sent Events", "Suspense", "TypeScript"],
    bullets: [
      "AI recruiting platform where hiring managers describe roles in plain English and the agent autonomously sources, vets and reaches out to candidates across LinkedIn — owned the entire frontend surface.",
      "Built the conversational role-definition interface: chat-style prompt UI that streams the agent's interpretation (role, skills, location, experience, industry) via Server-Sent Events with token-by-token typing, scroll-anchoring, graceful reconnection on drop, and per-message retry / regenerate controls.",
      "Designed the candidate pipeline view: sortable / filterable table of vetted candidates with fit scores, skill breakdowns and per-criterion match badges; click-through opens a detail drawer with projects, career trajectory and an AI-generated 60-second summary.",
      "Built the outreach composer that pre-fills personalised messages using candidate context, lets recruiters edit before send, and tracks send / open / reply state in real time with optimistic updates.",
      "Optimised the initial load via Next.js App Router code-splitting, deferred hydration of heavy candidate tables, route-level prefetching and Suspense-driven skeletons — brought LCP from 3.8s to 1.4s on mid-tier connections.",
      "Implemented the streaming-state machine that handles partial tokens, tool-call deltas, error frames and EventSource reconnection — eliminating the dropped-message bugs that plagued the previous fetch-based implementation.",
      "Built micro-interactions across the agent UI: typing indicators, soft scroll anchoring during streams, copy-to-clipboard with toast feedback, keyboard-first shortcuts — making the agent feel as responsive as a native app.",
    ],
    metrics: [
      { label: "LCP", value: "3.8s → 1.4s" },
      { label: "Streaming UI", value: "SSE" },
      { label: "Owned surface", value: "100%" },
    ],
    href: "https://www.stackforce.co",
    images: ["/projects/stackforce.png"],
    imageAlt: "Stackforce — AI recruiting agent",
    surface: "web",
  },
  {
    index: "05",
    title: "UIX Club",
    tagline: "Members-only professional community app.",
    discipline: ["Mobile"],
    year: "2025",
    role: "Architect + ship · iOS & Android",
    stack: [
      "React Native",
      "TypeScript",
      "Apollo GraphQL",
      "Hasura",
      "Reanimated",
      "CodePush",
      "Sentry",
      "Mixpanel",
    ],
    bullets: [
      "Architected and shipped a members-only community app for pre-vetted designers, developers and tech talent — owned the full lifecycle from spec through release on App Store Connect and Google Play, on both iOS and Android.",
      "Role-based onboarding (Job Seeker / Community Member / Talent Scout) wired to OTP-based auth + LinkedIn identity import, with deep linking via uix:// and https://uix.app for cross-app and email-link entry.",
      "Built Stackforce job matching, wishlisting, referral tracking and lead-generation flows — connecting candidates and hiring teams entirely inside the app with realtime application status.",
      "Time-logging module with engagement / retainer settings, billable / non-billable splits, monthly summaries and CSV export — giving the talent network granular visibility into work patterns.",
      "Curated drops with category filters, interactive stories with autoplay + tap-through navigation, and playbook walkthroughs that gate access by member tier.",
      "Searchable member directory with skill profiles, fuzzy-search across name / role / tags, plus a socials hub for blogs (podcasts coming).",
      "GraphQL data layer over Hasura with Apollo client cache, persisted queries, and optimistic mutations across feed, drops and directory.",
      "Push notifications via Notifee + MoEngage with deep-link routing; OTA updates via CodePush for non-binary changes; product analytics via Mixpanel; crash + perf monitoring via Sentry.",
      "Shipped the full mobile release pipeline from scratch: provisioning profiles, code signing, TestFlight + Play internal tracks, GitHub Actions builds with cached gradle / pods, and a release-notes generator hooked into CI.",
    ],
    href: "https://apps.apple.com/us/app/uix-club/id6740177256",
    images: [
      "https://play-lh.googleusercontent.com/pvql5btEu1isMezIe1gYNVWadLqp7o3KpKZw-71ZmAKOMtmGNClOCGVt7-wowRuy4nw=w5120-h2880-rw",
      "https://play-lh.googleusercontent.com/5HNq7P_Knv2xKJo_2GPT2E0jex0_F1SuEQX9TuOTHup6b0ZmTRLsbQ9wNM88g2NnalXc=w5120-h2880-rw",
      "https://play-lh.googleusercontent.com/Kru5fxsf9tDT3izNKd6Elo4-hzwSnC89lstkoyg-_omEzm-zmkv8N02F1Zx7GI6B6HI=w5120-h2880-rw",
    ],
    imageAlt: "UIX Club app preview",
    surface: "mobile",
  },
  {
    index: "06",
    title: "Jiffy by Spencer's",
    tagline: "Spencer's quick-commerce app — 20-minute delivery.",
    discipline: ["Mobile"],
    year: "2025",
    role: "React Native · widget engine · checkout · loyalty",
    stack: [
      "React Native",
      "TypeScript",
      "Juspay",
      "Redux Toolkit",
      "Reanimated",
      "CodePush",
      "Sentry",
      "Mixpanel",
    ],
    bullets: [
      "Spencer's Retail's entry into India's quick-commerce market — 20-30 minute delivery of groceries, FMCG, personal care, snacks and electronics. Powered by Spencer's existing physical stores + third-party fleets (vs Blinkit / Zepto / Swiggy Instamart's dark-store model), keeping infrastructure costs low.",
      "Discovery module: fully config-driven widget system across multiple widget types and pages, assembled at runtime from CMS-controlled definitions — non-technical teams personalise layouts (bg / text colour, aspect ratio, image size, CTA labels) without shipping code, drove a 60% uplift in engagement.",
      "Custom Juspay checkout flow replacing the default SDK UI — owned every screen end-to-end: item review, address selection with saved addresses, payment method picker, loading / error / confirmation states, branded micro-copy. Cut cart abandonment 28% by giving the team full UX control.",
      "Chatbot module: dynamic widget-rendering engine that conditionally renders UI components from real-time REST responses based on user selections. Diagnosed a 3s UI bottleneck caused by a race condition between fetch + state updates — introduced controlled async sequencing and state sync, dropping response delay to under 200ms (93% improvement).",
      "Loyalty module: Zomato Gold-style rewards membership — earn loyalty points on purchases, tracked on a monthly cycle, redeemable at checkout. Scaled to 10,000+ active users at a 50% redemption rate, with reward-balance computation, expiry logic and real-time redemption flows fully wired to backend APIs.",
      "Migrated the app from the legacy architecture to a scalable component-driven structure: reusable widgets, shared theming, and a single source for analytics events — improved render performance and shrank engineering iteration cycles.",
      "Built the full mobile release infrastructure from scratch: App Store Connect, Google Play Console, AppsOnAir distribution, code signing, provisioning profiles, TestFlight + Play internal tracks, GitHub Actions CI/CD pipelines, CodePush OTA, and in-app maintenance-mode flows.",
      "Integrated Firebase Remote Config + Feature Flags for dynamic toggles, controlled A/B experiments, and live behaviour changes pushed to production users in real time — letting the business iterate without binary releases.",
      "Implemented offline-first navigation patterns, local storage with cache invalidation, and connection-aware retries for reliable UX across spotty network conditions typical of Indian quick-commerce traffic.",
    ],
    metrics: [
      { label: "Cart abandonment", value: "−28%" },
      { label: "Discovery engagement", value: "+60%" },
      { label: "Chatbot latency", value: "3s → 200ms" },
    ],
    href: "https://apps.apple.com/in/app/jiffy-by-spencers/id1156464267",
    images: [
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/8f/aa/98/8faa9846-5bac-64c6-6242-011969970f75/1242__U00d7_2688_1__U00281_U0029.png/460x996bb.webp",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/9f/e3/df/9fe3dff0-665e-d996-f533-9c74bcb351b0/1242__U00d7_2688_2__U00281_U0029.png/460x996bb.webp",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/6f/94/01/6f9401f5-2ba4-6872-f155-d19fc68f3764/1242__U00d7_2688_3__U00281_U0029.png/460x996bb.webp",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/48/de/5e/48de5e91-0ac5-bab7-cf9d-d6fbf0055104/1242__U00d7_2688_4__U00281_U0029.png/460x996bb.webp",
      "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/70/29/91/70299158-0586-f893-b0b1-81c16cd8c367/1242__U00d7_2688_5__U00281_U0029.png/460x996bb.webp",
    ],
    imageAlt: "Jiffy by Spencer's — quick commerce app",
    surface: "mobile",
  },
];

export const education = [
  {
    school: "Dr. A.P.J Abdul Kalam Technical University",
    detail: "B.Tech, Computer Science",
    period: "2020 — 2024",
    note: "CGPA 8.0 / 10",
  },
  {
    school: "Jawahar Vedic Public School",
    detail: "Higher Secondary",
    period: "2019 — 2020",
    note: "83.6%",
  },
];
