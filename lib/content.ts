export const profile = {
  name: "Atharva Singh",
  email: "atharvasingh0405@gmail.com",
  github: "https://github.com/wannabeaquant",
  linkedin: "https://www.linkedin.com/in/atharva-singh-/",
  studio: "https://aperturecm.in",
};

export const now = [
  {
    where: "Himitsu Lab",
    what: "Founding engineer. I lead IntelliScout and TigerSigma, and work on the SOMA chat product.",
    since: "Since June 2025",
  },
  {
    where: "Aperture Studio",
    what: "Co-founder. Voice agents, workflow software and calling-operations platforms for clients.",
    since: "Since May 2026",
  },
  {
    where: "VIPS, Delhi",
    what: "B.Tech in AI and ML, class of 2028.",
    since: "Third year",
  },
];

export const principles = [
  {
    title: "Put the rules in code",
    body: "Chief of Staff is an agent that chases a founder's team for updates. The model classifies messages and writes replies. Sending rules, quiet hours, message caps, approvals and the check that a task is really finished are ordinary code. A task counts as done only when the shared link opens.",
    see: ["Chief of Staff", "Dayline"],
  },
  {
    title: "Certify agents before they get tools",
    body: "At Himitsu, every generated worker sits three exams before deployment, on its tools, its safety behavior and held-out cases, with a cap on revisions. A worker that can change data or systems also faces a human interview first.",
    see: ["IntelliScout"],
  },
  {
    title: "Mark what is unverified",
    body: "SiteDraft turns room scans into drawing packs for interior designers, and any measurement without enough evidence stays red until a designer checks it. When regex scraping turned ad-tag IDs into phone numbers on one of our lead lists, I rebuilt it around manual checks. Of 135 candidates, 67 ended with a verified number.",
    see: ["SiteDraft"],
  },
  {
    title: "Show what every model call costs",
    body: "DegenAI pays for each market-data call on-chain, so the agent weighs a call before making it. In the PR-review context tool, a cheap router sends about two thirds of pull requests down a fixed path and keeps the agent loop for the hard ones.",
    see: ["DegenAI", "PR review context"],
  },
];

export type Group = "himitsu" | "aperture" | "personal";

export const groupLabel: Record<Group, string> = {
  himitsu: "Himitsu Lab",
  aperture: "Aperture",
  personal: "Personal and hackathons",
};

export type Project = {
  name: string;
  line: string;
  group: Group;
  year: string;
  stack: string;
  href?: string;
  note?: string;
};

export const projects: Project[] = [
  {
    name: "IntelliScout",
    line: "Turns a job brief into a certified, deployable AI worker.",
    group: "himitsu",
    year: "2025 to now",
    stack: "Go, React",
    note: "Private",
  },
  {
    name: "SOMA chat and Studio",
    line: "Chat product with attachments, sandbox preview, tool rendering and presentation and social-content editing.",
    group: "himitsu",
    year: "2025 to now",
    stack: "TypeScript, React",
    note: "Private",
  },
  {
    name: "TigerSigma",
    line: "Trading-research terminal with portfolio and risk analytics.",
    group: "himitsu",
    year: "2026",
    stack: "Go, React",
    note: "Private",
  },
  {
    name: "Aperture Ops",
    line: "Calling operations platform: dialer, quality review, incentives and client reporting.",
    group: "aperture",
    year: "2026",
    stack: "FastAPI, Postgres, Electron, Asterisk",
    note: "Client work",
  },
  {
    name: "Chief of Staff",
    line: "Agent that turns a founder's Telegram messages into tracked tasks and chases the owners.",
    group: "aperture",
    year: "2026",
    stack: "Node, Claude Agent SDK",
    note: "Private",
  },
  {
    name: "Dayline",
    line: "Offline-first desktop task app for studios, with an assistant that acts only as the signed-in manager.",
    group: "aperture",
    year: "2026",
    stack: "Electron, Node, SQLite",
    note: "Private",
  },
  {
    name: "Arty",
    line: "Website assistant for an interior design studio. Answers from the studio's own facts and hands qualified leads to the team.",
    group: "aperture",
    year: "2026",
    stack: "Node, SSE, Shadow DOM",
    note: "Client work",
  },
  {
    name: "PriBhum Nest",
    line: "PG management and student rewards app for owners and students.",
    group: "aperture",
    year: "2026",
    stack: "Expo, React, Supabase",
    note: "Client work",
  },
  {
    name: "SiteDraft",
    line: "Room scans in, measured floor plans, elevations and layered DXF files out.",
    group: "aperture",
    year: "2026",
    stack: "FastAPI, React",
    note: "Private",
  },
  {
    name: "Aperture Atelier",
    line: "Concept studio where designers test room directions with a client in an afternoon instead of weeks.",
    group: "aperture",
    year: "2026",
    stack: "Next.js, Workers AI",
    note: "Private",
  },
  {
    name: "Industrial 3D",
    line: "Floor-plan PDF to an interactive 3D building, with photo and video redesign per room.",
    group: "aperture",
    year: "2026",
    stack: "Next.js, Three.js",
    note: "Private",
  },
  {
    name: "Aperture Growth",
    line: "Scheduled agents that check search rank and AI answers daily and publish pages through a quality gate.",
    group: "aperture",
    year: "2026",
    stack: "Python, Claude tasks",
    note: "Private",
  },
  {
    name: "Aperture Guides",
    line: "Ten buyer guides built to rank in Google and in AI answers, feeding the studio's chat.",
    group: "aperture",
    year: "2026",
    stack: "Next.js",
    note: "Private",
  },
  {
    name: "Aperture lead pipeline",
    line: "Finds agencies, scores them for fit and prepares a manual approval batch for outreach.",
    group: "aperture",
    year: "2026",
    stack: "FastAPI, Postgres, Redis",
    href: "https://github.com/wannabeaquant/Aperture",
  },
  {
    name: "Axiom",
    line: "Installable AI agent kits you own as files. 18 agents across 7 categories, a CLI and a local dashboard with replay.",
    group: "personal",
    year: "2026",
    stack: "TypeScript, Claude Agent SDK",
    note: "Private",
  },
  {
    name: "DegenAI",
    line: "Autonomous trading agent on Base that pays per data call with x402.",
    group: "personal",
    year: "2026",
    stack: "TypeScript",
    href: "https://github.com/wannabeaquant/DegenAI",
  },
  {
    name: "PR review context",
    line: "Decides what extra code context an LLM reviewer needs, within a token budget.",
    group: "personal",
    year: "2026",
    stack: "Python, Claude",
    href: "https://github.com/wannabeaquant/pr-review-context",
  },
  {
    name: "Medusa",
    line: "Makeup guidance from a selfie. Landmarks stay in the browser and only derived data is stored.",
    group: "personal",
    year: "2026",
    stack: "Next.js, Claude, MediaPipe",
    note: "Private",
  },
  {
    name: "CIVITAS",
    line: "OSINT monitoring prototype for incident triage, verification and predictive risk.",
    group: "personal",
    year: "2026",
    stack: "FastAPI, SQLite",
    href: "https://github.com/wannabeaquant/CIVITAS",
  },
  {
    name: "Polymarket bot",
    line: "Prediction-market trading with market making, adverse-selection detection and Kelly sizing. Tested dry-run on live data.",
    group: "personal",
    year: "2025",
    stack: "Python",
    href: "https://github.com/wannabeaquant/Polymarket-Bot",
  },
  {
    name: "ATLAS-v2",
    line: "Paper-trading scaffold with deterministic execution, separate risk engine and auditable scoring.",
    group: "personal",
    year: "2025",
    stack: "Python, SQLite",
    href: "https://github.com/wannabeaquant/ATLAS-v2",
  },
  {
    name: "FinSight",
    line: "Financial report analysis with retrieval and grounded prompts. 2nd of 300+ teams at Nexify'25.",
    group: "personal",
    year: "2025",
    stack: "Python, RAG",
    href: "https://github.com/wannabeaquant/FinSight_backend",
  },
  {
    name: "GhostLAN",
    line: "Simulated LAN tournaments where AI players cheat on purpose, for testing anti-cheat before live events.",
    group: "personal",
    year: "2025",
    stack: "Python, FastAPI, Duality AI",
    href: "https://github.com/wannabeaquant/GhostLAN",
  },
  {
    name: "DHARA",
    line: "Crowd management and navigation for the Simhastha Kumbh Mela, planned around 75 million pilgrims.",
    group: "personal",
    year: "2025",
    stack: "FastAPI, TypeScript",
    href: "https://github.com/wannabeaquant/DHARA",
  },
  {
    name: "Noesis",
    line: "Document understanding with semantic search and summaries.",
    group: "personal",
    year: "2025",
    stack: "Python, JavaScript",
    href: "https://github.com/wannabeaquant/NOESIS_",
  },
  {
    name: "claude-dotfiles",
    line: "My Claude Code and Codex setup: commit guards, skills and a weekly review, installed on any machine.",
    group: "personal",
    year: "2026",
    stack: "PowerShell, shell",
    href: "https://github.com/wannabeaquant/claude-dotfiles",
  },
];

export const experience = [
  {
    when: "June 2025 to now",
    role: "Founding engineer",
    org: "Himitsu Lab, Yokohama",
    points: [
      "Lead IntelliScout, an enterprise platform that turns job briefs into deployable AI workers. Built its generation, certification and post-deployment monitoring pipelines.",
      "Built SOMA's chat and Studio surface: auth and history, attachments, sandbox preview, tool and search rendering, and editing for presentations and social content on three platforms. Wired dynamic tool selection and visible reasoning events into the runtime.",
      "Lead TigerSigma, a Go and React trading-research terminal with VaR, CVaR, stress tests and Monte Carlo.",
      "Built RAG pipelines on embeddings and Milvus, and evaluation loops for retrieval quality, tool selection and regressions.",
      "Cut serving latency by 40% and end-to-end task time by more than 50% with async work, batching and caching.",
    ],
  },
  {
    when: "May 2026 to now",
    role: "Co-founder",
    org: "Aperture Studio, Gurugram",
    points: [
      "Two-person studio. I run discovery, technical design and delivery for clients in fintech, cybersecurity, trading, education, property and interiors.",
      "Built voice and chat agents, workflow integrations, calling-operations software, web and mobile apps and dashboards with FastAPI, PostgreSQL, Redis, React Native and Supabase.",
    ],
  },
  {
    when: "July to December 2025",
    role: "Product builder",
    org: "Project0 and CapxAI",
    points: [
      "Integrated Composio, MCP servers, the Claude Agent SDK and reusable skills into the agent runtime, and enforced skill-driven tool execution.",
      "Built four reusable agent workflows for market research, data retrieval, content generation and deployment, with tool routing, streamed execution, a task UI and end-to-end checks.",
    ],
  },
  {
    when: "2025 to now",
    role: "R&D tech team",
    org: "180 Degrees Consulting, VIPS",
    points: ["Built the chapter's website and support the consulting team with engineering."],
  },
  {
    when: "August 2024 to 2028",
    role: "B.Tech, AI and Machine Learning",
    org: "Vivekananda Institute of Professional Studies, Delhi",
    points: ["CGPA 8.69."],
  },
];

export const recognition = [
  {
    mark: "INSPIRE MANAK",
    text: "Awarded by the Department of Science and Technology, Government of India, for a school-level innovation.",
  },
  {
    mark: "Patent",
    text: "Co-inventor on a filed application with the Indian Patent Office.",
  },
  {
    mark: "1st",
    text: "Codex 2.0, problem track, out of 1,500+ registrations.",
  },
  {
    mark: "2nd",
    text: "Nexify'25 with FinSight, among 300+ teams nationally.",
  },
  {
    mark: "Top 10",
    text: "Algoverse'25, out of 1,500+ teams.",
  },
  {
    mark: "Finalist",
    text: "EY Techathon, HackRX 6.0, Hackhazards, IGDTUW and others. Five or more national finals.",
  },
];

export const stack = [
  { label: "Languages", items: "Python, Go, TypeScript, JavaScript, SQL" },
  {
    label: "Agents and models",
    items:
      "Claude Agent SDK, MCP, Composio, tool use, RAG, embeddings, Milvus, structured outputs, evals, observability",
  },
  {
    label: "Product",
    items: "FastAPI, React, Next.js, React Native, Supabase, PostgreSQL, Redis, WebSockets",
  },
  {
    label: "Infrastructure",
    items: "Docker, Git, CI/CD, Playwright, Asterisk and SIP, Groq, Cloudflare Workers AI",
  },
];

/** Commits under my name by hour of day (IST), June 2025 to December 2026.
 *  Excludes repositories that are written by automated agents (outbound operations, scheduled growth tasks, dotfiles). */
export const commitsByHour = [93, 51, 55, 12, 13, 21, 25, 32, 27, 27, 52, 67, 60, 82, 45, 60, 74, 88, 107, 80, 33, 48, 60, 102];
