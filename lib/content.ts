export const profile = {
  email: "atharvasingh0405@gmail.com",
  github: "https://github.com/wannabeaquant",
  linkedin: "https://www.linkedin.com/in/atharva-singh-/",
  studio: "https://aperturecm.in",
};

/** Commits under my name by hour of day (IST), June 2025 to December 2026.
 *  Excludes repositories that scheduled agents write to. 1,314 commits in total. */
export const commitsByHour = [
  93, 51, 55, 12, 13, 21, 25, 32, 27, 27, 52, 67, 60, 82, 45, 60, 74, 88, 107, 80, 33, 48, 60, 102,
];

export const principles = [
  {
    label: "RULES",
    title: "Put the rules in code",
    body: "Chief of Staff chases a founder's team for updates over Telegram. The model reads messages and writes replies. Sending rules, quiet hours, message caps, approvals and the check that a task is finished are ordinary code. A task counts as done only when the shared link opens.",
    see: "Chief of Staff, Dayline",
  },
  {
    label: "CERTIFICATION",
    title: "Certify agents before they get tools",
    body: "At Himitsu, every generated worker sits three exams before it ships: on its tools, on its safety behaviour and on held-out cases, with a cap on revisions. A worker that can change data or systems also gets a human interview first.",
    see: "Himitsu Lab",
  },
  {
    label: "EVIDENCE",
    title: "Mark what is unverified",
    body: "SiteDraft turns room scans into drawing packs, and any measurement without enough evidence stays red until a designer checks it. When regex scraping turned ad-tag IDs into phone numbers on a lead list, I rebuilt the step around manual checks. Of 135 candidates, 67 ended with a verified number.",
    see: "SiteDraft, Aperture lead pipeline",
  },
  {
    label: "COST",
    title: "Show what every model call costs",
    body: "DegenAI pays for each market-data call on-chain, so the agent weighs a call before it makes one. In the PR review tool, a cheap router sends about two thirds of pull requests down a fixed path at roughly $0.0001 each, and saves the agent loop, $0.10 to $0.30 a run, for the hard ones.",
    see: "DegenAI, PR review context",
  },
];

export type Feature = {
  id: string;
  label: string;
  title: string;
  year: string;
  body: string[];
  facts: string[];
  stack: string[];
  media?: { mp4: string; poster: string; alt: string; fit?: "cover" | "contain"; caption: string };
  status: string;
  href?: string;
};

export const features: Feature[] = [
  {
    id: "ops",
    label: "CALLING OPERATIONS",
    title: "APERTURE OPS",
    year: "2026",
    body: [
      "A calling platform for BPO floors: dialer, scoped CRM, quality review, incentives and client reporting in one install. Built for a 700-person BPO and set up again for a second 24/7 floor. It has four workspaces: caller, supervisor, owner and a restricted client viewer.",
      "Live calls run over Asterisk. Quality scoring runs after the call so it never slows a live one. When post-call scoring stalled, the cause was one shared token-rate limit: I capped scoring output at 750 tokens, made live turns fail fast, and made queued jobs release the worker on a 429 and wait for the window to drain.",
    ],
    facts: ["23 of 23 backend tests", "3 of 3 gateway tests", "Packaged Windows app"],
    stack: ["FastAPI", "Postgres", "React", "Electron", "Asterisk"],
    media: {
      mp4: "/media/ops.mp4",
      poster: "/media/ops.webp",
      alt: "Agent workspace showing a finished voice call with a synchronized transcript and next-best-action panel",
      fit: "cover",
      caption: "Agent workspace, demo data",
    },
    status: "CLIENT WORK",
  },
  {
    id: "dayline",
    label: "STUDIO TASK APP",
    title: "DAYLINE",
    year: "2026",
    body: [
      "A desktop app for small studios. A manager assigns work by text, voice note or photo. Employees get pop-ups for the next task and the end-of-day close-out, and it works offline and syncs when the laptop is back online.",
      "It includes an assistant with six tools. Claude Code's built-in tools are switched off, and every action goes through the same path as the UI, as the signed-in manager. It has no tool that reads chat, so it cannot leak direct messages. Plans are drafted, never applied without approval.",
    ],
    facts: ["17 integration tests", "Offline sync", "Windows and Mac"],
    stack: ["Electron", "Node", "SQLite", "Preact"],
    media: {
      mp4: "/media/dayline.mp4",
      poster: "/media/dayline.webp",
      alt: "Dayline manager dashboard with the assign work dialog open",
      fit: "cover",
      caption: "Assigning a task, demo workspace",
    },
    status: "PRIVATE",
  },
  {
    id: "axiom",
    label: "AGENT KITS",
    title: "AXIOM",
    year: "2026",
    body: [
      "Installable AI agent kits that you own as files. A kit copies into your repo, so you edit the prompts and schemas yourself and run it with your own model key. The flagship kit reviews a release for blockers, risky files, missing tests and release notes.",
      "A CLI and a local dashboard keep run history with the cost of every run, and replay any earlier run.",
    ],
    facts: ["Replay and cost per run", "Bring your own model key"],
    stack: ["TypeScript", "Turborepo", "Claude Agent SDK", "Next.js"],
    media: {
      mp4: "/media/axiom.mp4",
      poster: "/media/axiom.webp",
      alt: "Axiom dashboard with an agent catalog and run history showing token cost per run",
      fit: "cover",
      caption: "Agent catalog and run history",
    },
    status: "PRIVATE",
  },
  {
    id: "medusa",
    label: "FACE-SPECIFIC MAKEUP",
    title: "MEDUSA",
    year: "2026",
    body: [
      "Upload a selfie and get a makeup tutorial built for that face. Landmarks are extracted in the browser with MediaPipe, so raw photos never reach the database. Claude reads the face, a skin tone and undertone match is chosen from the photos, and each step is painted back onto the user's own photo.",
      "Both model flows are checked automatically and stored in Postgres: step counts per look, required and forbidden zones, skin prep first, under-eye coverage, false-lash rules. Every failed check becomes an issue row.",
    ],
    facts: ["2 server-side model flows scored", "No raw photo bytes stored"],
    stack: ["Next.js", "Claude", "MediaPipe", "Postgres"],
    media: {
      mp4: "/media/medusa.mp4",
      poster: "/media/medusa.webp",
      alt: "Medusa tutorial step showing highlighter placement painted on the user's face next to written technique",
      fit: "cover",
      caption: "Step view with overlay on the user's photo",
    },
    status: "PRIVATE",
  },
  {
    id: "whatsapp",
    label: "WHATSAPP FOLLOW-UPS",
    title: "FOLLOW-UP DEMOS",
    year: "2026",
    body: [
      "Interactive demos for real-estate developers. A buyer fills a lead form at 9:42 pm and the assistant replies in Hinglish on WhatsApp, asks what the sales team would ask, and books a site visit from the team's calendar. After the sale it sends instalment reminders and collects missing documents.",
      "Each demo has a second tab, what your team sees, which shows the lead record, the visit and the voice note from the salesperson after the visit.",
    ],
    facts: ["Hinglish and English", "Sample data in all demos"],
    stack: ["WhatsApp", "Voice notes", "CRM sync"],
    media: {
      mp4: "/media/whatsapp.mp4",
      poster: "/media/whatsapp.webp",
      alt: "Phone mockup of a WhatsApp conversation in Hinglish booking a site visit",
      fit: "contain",
      caption: "Buyer view, sample data",
    },
    status: "CLIENT DEMO",
  },
  {
    id: "film",
    label: "GENERATED FILMS",
    title: "PLOT TO VILLA",
    year: "2026",
    body: [
      "A film for a residential developer that runs from an empty plot to a framed structure to the finished villa and the front door. I generated the finished house first, then edited that exact image backwards into each construction stage, and rendered each leg between two locked stills so the house never changes identity mid-shot.",
      "The same method produced a studio brand film for a beauty founder, from a blank set to a branded shoot.",
    ],
    facts: ["Two films", "First-frame to last-frame legs"],
    stack: ["Veo", "Image editing", "FFmpeg"],
    media: {
      mp4: "/media/chplus.mp4",
      poster: "/media/chplus.webp",
      alt: "Residential villa under construction with scaffolding, from a generated film",
      fit: "cover",
      caption: "Structure stage, generated frame",
    },
    status: "CLIENT WORK",
  },
  {
    id: "voice",
    label: "VOICE AGENT EVALUATION",
    title: "HINGLISH VOICE TEST",
    year: "2026",
    body: [
      "We evaluated a Hinglish voice-agent platform against our own stack for outbound calling: 761 sessions, 579 completed, scripted callers with noise, interruptions and numbers given in pieces. The report is qualitative where the use cases differ, and it lists the limits of the harness, including a hang-up bug that ended 12 to 26% of calls early in later batches.",
      "The platform answered about 0.6 to 0.75 s after the caller stopped on one day and about 1.4 s on another. Our stack reached a real reply about 1.7 s after, behind a filler. I also built a local voice agent on one provider whose first model token arrives in about 0.3 s.",
    ],
    facts: ["761 sessions", "579 completed", "Limits stated in the report"],
    stack: ["Pipecat", "Groq", "Asterisk", "Python"],
    status: "CLIENT REPORT",
  },
  {
    id: "himitsu",
    label: "AT HIMITSU LAB",
    title: "AGENT PLATFORM",
    year: "2025 TO NOW",
    body: [
      "An enterprise platform that turns a job brief into a certified, deployable AI worker. I lead it, and built the generation, certification and post-deployment monitoring pipelines. A worker is certified on its tools, on safety and on held-out cases before it ships.",
      "I also lead a trading-research terminal with portfolio and risk analytics, including VaR, CVaR, stress tests and Monte Carlo runs. Moving from eight separate fetches to two batched calls and fixing four bottlenecks made it usable on live data.",
    ],
    facts: ["Go and React", "NATS and Postgres", "Private repositories"],
    stack: ["Go", "React", "Postgres", "NATS", "Milvus"],
    status: "PRIVATE",
  },
];

export type Group = "himitsu" | "aperture" | "personal";

export const groupLabel: Record<Group, string> = {
  himitsu: "HIMITSU",
  aperture: "APERTURE",
  personal: "PERSONAL",
};

export type Project = {
  name: string;
  line: string;
  group: Group;
  year: string;
  stack: string[];
  href?: string;
  badge?: string;
  status: string;
};

export const projects: Project[] = [
  {
    name: "AGENT PLATFORM",
    line: "Turns a job brief into a certified, deployable AI worker.",
    group: "himitsu",
    year: "2025",
    stack: ["Go", "React"],
    status: "PRIVATE",
  },
  {
    name: "AGENT CHAT AND STUDIO",
    line: "Chat product with attachments, sandbox preview, tool rendering, and editing for presentations and social content.",
    group: "himitsu",
    year: "2025",
    stack: ["TypeScript", "React"],
    status: "PRIVATE",
  },
  {
    name: "TRADING TERMINAL",
    line: "Research terminal with portfolio and risk analytics: VaR, CVaR, stress tests and Monte Carlo.",
    group: "himitsu",
    year: "2026",
    stack: ["Go", "React", "Postgres"],
    status: "PRIVATE",
  },
  {
    name: "APERTURE OPS",
    line: "Calling operations platform: dialer, quality review, incentives and client reporting.",
    group: "aperture",
    year: "2026",
    stack: ["FastAPI", "Postgres", "Asterisk"],
    status: "CLIENT WORK",
  },
  {
    name: "CHIEF OF STAFF",
    line: "Turns a founder's Telegram messages into tracked tasks and chases the owners. Code decides, the model writes.",
    group: "aperture",
    year: "2026",
    stack: ["Node", "Claude Agent SDK"],
    status: "PRIVATE",
  },
  {
    name: "DAYLINE",
    line: "Offline-first desktop task app for studios. Its assistant can only act as the signed-in manager.",
    group: "aperture",
    year: "2026",
    stack: ["Electron", "Node", "SQLite"],
    status: "PRIVATE",
  },
  {
    name: "ARTY",
    line: "Website assistant for an interior design studio. Answers from the studio's own facts and hands qualified leads to the team.",
    group: "aperture",
    year: "2026",
    stack: ["Node", "SSE", "Shadow DOM"],
    status: "CLIENT WORK",
  },
  {
    name: "PRIBHUM NEST",
    line: "PG management and student rewards app for owners and students.",
    group: "aperture",
    year: "2026",
    stack: ["Expo", "React", "Supabase"],
    status: "CLIENT WORK",
  },
  {
    name: "SITEDRAFT",
    line: "Room scans in, measured floor plans, elevations and layered DXF files out. Weak measurements stay red.",
    group: "aperture",
    year: "2026",
    stack: ["FastAPI", "React"],
    status: "PRIVATE",
  },
  {
    name: "APERTURE ATELIER",
    line: "Concept studio where designers test room directions with a client in an afternoon instead of weeks.",
    group: "aperture",
    year: "2026",
    stack: ["Next.js", "Workers AI"],
    status: "PRIVATE",
  },
  {
    name: "INDUSTRIAL 3D",
    line: "Floor-plan PDF to an interactive 3D building, with photo and video redesign per room.",
    group: "aperture",
    year: "2026",
    stack: ["Next.js", "Three.js"],
    status: "PRIVATE",
  },
  {
    name: "APERTURE GROWTH",
    line: "Scheduled agents that check search rank and AI answers daily and publish pages through a quality gate.",
    group: "aperture",
    year: "2026",
    stack: ["Python", "Claude tasks"],
    status: "PRIVATE",
  },
  {
    name: "APERTURE GUIDES",
    line: "Ten buyer guides built to rank in Google and in AI answers, feeding the studio's chat.",
    group: "aperture",
    year: "2026",
    stack: ["Next.js"],
    status: "PRIVATE",
  },
  {
    name: "LEAD PIPELINE",
    line: "Finds agencies, scores them for fit and prepares a manual approval batch for outreach.",
    group: "aperture",
    year: "2026",
    stack: ["FastAPI", "Postgres", "Redis"],
    href: "https://github.com/wannabeaquant/Aperture",
    status: "PUBLIC",
  },
  {
    name: "AXIOM",
    line: "Installable AI agent kits you own as files. A CLI and a local dashboard with replay.",
    group: "personal",
    year: "2026",
    stack: ["TypeScript", "Claude Agent SDK"],
    status: "PRIVATE",
  },
  {
    name: "DEGENAI",
    line: "Autonomous trading agent on Base that pays per data call with x402, with a dry-run mode that keeps spend near zero.",
    group: "personal",
    year: "2026",
    stack: ["TypeScript", "Base", "x402"],
    href: "https://github.com/wannabeaquant/DegenAI",
    badge: "ELSA HYPERTHON",
    status: "PUBLIC",
  },
  {
    name: "PR REVIEW CONTEXT",
    line: "Decides what extra code context an LLM reviewer needs, inside an 8K-token budget.",
    group: "personal",
    year: "2026",
    stack: ["Python", "Claude"],
    href: "https://github.com/wannabeaquant/pr-review-context",
    status: "PUBLIC",
  },
  {
    name: "MEDUSA",
    line: "Makeup guidance from a selfie. Landmarks stay in the browser and only derived data is stored.",
    group: "personal",
    year: "2026",
    stack: ["Next.js", "Claude", "MediaPipe"],
    status: "PRIVATE",
  },
  {
    name: "CIVITAS",
    line: "OSINT monitoring prototype for incident triage, verification and predictive risk.",
    group: "personal",
    year: "2026",
    stack: ["FastAPI", "SQLite"],
    href: "https://github.com/wannabeaquant/CIVITAS",
    status: "PUBLIC",
  },
  {
    name: "BLISS",
    line: "Gamified crypto trading app, built at CapxAI.",
    group: "personal",
    year: "2025",
    stack: ["React Native", "TypeScript"],
    status: "PRIVATE",
  },
  {
    name: "POLYMARKET BOT",
    line: "Prediction-market trading with market making, adverse-selection detection and Kelly sizing. Tested dry-run on live data.",
    group: "personal",
    year: "2025",
    stack: ["Python"],
    href: "https://github.com/wannabeaquant/Polymarket-Bot",
    status: "PUBLIC",
  },
  {
    name: "ATLAS-V2",
    line: "Paper-trading scaffold with deterministic execution, a separate risk engine and auditable scoring.",
    group: "personal",
    year: "2025",
    stack: ["Python", "SQLite"],
    href: "https://github.com/wannabeaquant/ATLAS-v2",
    status: "PUBLIC",
  },
  {
    name: "FINSIGHT",
    line: "Financial report analysis with structured prompting, retrieval and grounding.",
    group: "personal",
    year: "2025",
    stack: ["Python", "RAG"],
    href: "https://github.com/wannabeaquant/FinSight_backend",
    badge: "2ND / 300+ TEAMS",
    status: "PUBLIC",
  },
  {
    name: "GHOSTLAN",
    line: "Simulated LAN tournaments where AI players cheat on purpose, for testing anti-cheat before live events.",
    group: "personal",
    year: "2025",
    stack: ["Python", "FastAPI", "Duality AI"],
    href: "https://github.com/wannabeaquant/GhostLAN",
    status: "PUBLIC",
  },
  {
    name: "DHARA",
    line: "Crowd management and navigation for the Simhastha Kumbh Mela, planned around 75 million pilgrims.",
    group: "personal",
    year: "2025",
    stack: ["FastAPI", "TypeScript"],
    href: "https://github.com/wannabeaquant/DHARA",
    status: "PUBLIC",
  },
  {
    name: "NOESIS",
    line: "Document understanding with semantic search and summaries.",
    group: "personal",
    year: "2025",
    stack: ["Python", "JavaScript"],
    href: "https://github.com/wannabeaquant/NOESIS_",
    status: "PUBLIC",
  },
  {
    name: "CLAUDE-DOTFILES",
    line: "My Claude Code and Codex setup: commit guards, skills and a weekly review, installed on any machine.",
    group: "personal",
    year: "2026",
    stack: ["PowerShell", "Shell"],
    href: "https://github.com/wannabeaquant/claude-dotfiles",
    status: "PUBLIC",
  },
];

export const experience = [
  {
    company: "HIMITSU LAB LIMITED",
    role: "Founding Engineer",
    period: "Jun 2025 — Present",
    location: "Remote / Yokohama, Japan",
    tag: "FOUNDING MEMBER",
    bullets: [
      "Lead an enterprise platform that turns job briefs into deployable AI workers. Built its generation, certification and post-deployment monitoring pipelines.",
      "Built the chat and studio surface of the company's agent product: auth and history, attachments, sandbox preview, tool and search rendering, and editing for presentations and social content on three platforms.",
      "Lead a Go and React trading-research terminal with VaR, CVaR, stress tests and Monte Carlo.",
      "Built RAG pipelines on embeddings and Milvus, and evaluation loops for retrieval quality, tool selection and regressions.",
      "Cut serving latency by 40% and end-to-end task time by more than 50% with async work, batching and caching.",
    ],
    stack: ["Go", "React", "RAG", "Milvus", "Evals"],
  },
  {
    company: "APERTURE STUDIO",
    role: "Co-founder",
    period: "May 2026 — Present",
    location: "Gurgaon, India",
    tag: "AGENCY",
    bullets: [
      "Two-person studio. I run discovery, technical design and delivery for clients in fintech, trading, education, property, interiors and BPO operations.",
      "Voice and chat agents, workflow integrations, calling-operations software, web and mobile apps and dashboards.",
    ],
    stack: ["FastAPI", "Postgres", "React Native", "Supabase", "Asterisk"],
  },
  {
    company: "PROJECT0 AND CAPXAI",
    role: "Product Builder",
    period: "Jul — Dec 2025",
    location: "Remote",
    tag: "PRODUCT",
    bullets: [
      "Integrated Composio, MCP servers, the Claude Agent SDK and reusable skills into the agent runtime, and enforced skill-driven tool execution.",
      "Built four reusable agent workflows for market research, data retrieval, content generation and deployment, with tool routing, streamed execution and a task UI.",
    ],
    stack: ["Claude Agent SDK", "MCP", "Composio"],
  },
  {
    company: "180 DEGREES CONSULTING, VIPS",
    role: "Core Member, R&D Tech Team",
    period: "2025 — Present",
    location: "Gurgaon, India",
    tag: "TECH TEAM",
    bullets: ["Built the chapter's website and support the consulting team with engineering."],
    stack: ["Next.js", "Web"],
  },
];

export const wins = [
  { rank: "1ST", event: "CODEX 2.0", detail: "1st in problem track", scale: "1500+ registrations" },
  { rank: "2ND", event: "NEXIFY'25", detail: "2nd nationally, with FinSight", scale: "300+ teams" },
  { rank: "TOP 10", event: "ALGOVERSE'25", detail: "Top 10 national finish", scale: "1500+ teams" },
];

export const honors = [
  {
    label: "GOVERNMENT RECOGNITION",
    title: "INSPIRE MANAK AWARDEE",
    body: "Awarded by the Department of Science and Technology, Government of India, for a school-level innovation.",
  },
  {
    label: "INTELLECTUAL PROPERTY",
    title: "CO-INVENTOR, INDIAN PATENT FILED",
    body: "Co-inventor on an application filed with the Indian Patent Office.",
  },
  {
    label: "FINALS",
    title: "FINALIST AT 5+ NATIONAL HACKATHONS",
    body: "EY Techathon, HackRX 6.0, Hackhazards, IGDTUW and others.",
  },
];

export const skills = [
  { label: "LANGUAGES", skills: ["Python", "Go", "TypeScript", "JavaScript", "SQL", "C++"] },
  {
    label: "AGENTS AND MODELS",
    skills: ["Claude Agent SDK", "MCP", "Tool use", "RAG", "Embeddings", "Milvus", "Structured outputs", "Evals", "Observability"],
  },
  {
    label: "PRODUCT",
    skills: ["FastAPI", "React", "Next.js", "React Native", "Electron", "Supabase", "PostgreSQL", "Redis", "WebSockets"],
  },
  {
    label: "INFRASTRUCTURE",
    skills: ["Docker", "Git", "CI/CD", "Playwright", "Asterisk and SIP", "Groq", "Cloudflare Workers AI"],
  },
];
