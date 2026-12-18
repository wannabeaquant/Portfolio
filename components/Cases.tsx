import type { ReactNode } from "react";
import { projects } from "@/lib/content";

type Case = {
  id: string;
  where: string;
  name: string;
  body: string[];
  facts: [string, string][];
  figure: ReactNode;
  shot?: { src: string; alt: string; caption: string };
};

const check = (name: string, desc: string, extra = "") => ({ name, desc, check: true, extra });
const step = (name: string, desc: string) => ({ name, desc, check: false, extra: "" });

const certification = [
  step("Job brief", "Role, skills, tools and rules."),
  step("Worker generated", "A worker is assembled from the brief."),
  check("Tools exam", "Does it pick and use the right tools?"),
  check("Safety exam", "Does it stay inside its rules?"),
  check("Held-out exam", "Does it cope with cases it was not shaped on?"),
  check("Human interview", "Only for workers that can change data or systems."),
  step("Deployed", "The worker goes live."),
  step("Monitored", "Runs are watched after release."),
];

const cycle: { name: string; desc: string; kind?: "check" | "paid" }[] = [
  { name: "Read memory", desc: "Load what earlier cycles learned." },
  { name: "Local analytics", desc: "Run free analysis on stored prices." },
  { name: "Balances", desc: "See what the wallet holds." },
  { name: "Gas check", desc: "Stop here if Base gas is too high.", kind: "check" },
  { name: "Baseline price", desc: "Pay to fetch the WETH price.", kind: "paid" },
  { name: "Flagged tokens", desc: "Pay for prices only where it matters.", kind: "paid" },
  { name: "Dip and size", desc: "Compute conviction and tranche size." },
  { name: "Act", desc: "Buy, hold, take profit or stop loss." },
  { name: "Write memory", desc: "Save the cycle for the next one." },
];

const cases: Case[] = [
  {
    id: "intelliscout",
    where: "Himitsu Lab, 2025 to now",
    name: "IntelliScout",
    body: [
      "IntelliScout turns a job brief into an AI worker that can be deployed inside a company. I lead it, and I built the three pipelines behind it: generation, certification and monitoring after release.",
      "A worker is certified in three stages, on its tools, its safety behavior and cases held out from its training, with a cap on how many times it can be revised. A worker that can change data or systems also gets a human interview before it goes live. I also built the Academy screens where training and exam runs are queued, retried and reviewed.",
    ],
    facts: [
      ["My part", "Led the product and built the pipelines"],
      ["Stack", "Go, React"],
      ["Code", "Private, company repository"],
    ],
    figure: (
      <div className="figure">
        <p className="figure__title">How a worker reaches production</p>
        <ol className="flow">
          {certification.map((s) => (
            <li key={s.name} className={s.check ? "is-check" : undefined}>
              <span className="flow__dot" aria-hidden="true" />
              <span className="flow__name">
                {s.name}
                {s.check ? <span className="sr-only"> (check)</span> : null}
              </span>
              <span className="flow__desc">{s.desc}</span>
            </li>
          ))}
        </ol>
        <p className="figure__note">
          Blue bars are checks. A worker that fails an exam goes back for revision, up to the cap.
        </p>
      </div>
    ),
  },
  {
    id: "tigersigma",
    where: "Himitsu Lab, 2026",
    name: "TigerSigma",
    body: [
      "A trading-research terminal that I led from scratch, with a Go API and a React front end. It covers portfolio and risk analytics, including VaR, CVaR, stress tests and Monte Carlo runs, with an LLM layer on top of live market data.",
      "Most of my time went into reliability. I fixed four bottlenecks in the LLM and market-data layers, including a terminal page that made eight separate fetches and now makes two.",
    ],
    facts: [
      ["My part", "Led the build"],
      ["Stack", "Go, React, Postgres, NATS"],
      ["Code", "Private, company repository"],
    ],
    figure: (
      <div className="figure">
        <p className="figure__title">Fetches made by one terminal view</p>
        <div className="compare">
          <div className="compare__row">
            <div className="compare__label">
              Before<small>8 fetches</small>
            </div>
            <div className="compare__bars" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <i key={i} />
              ))}
            </div>
          </div>
          <div className="compare__row compare__row--after">
            <div className="compare__label">
              After<small>2 batched calls</small>
            </div>
            <div className="compare__bars" aria-hidden="true">
              <i />
              <i />
            </div>
          </div>
        </div>
        <dl className="compare__metrics">
          <div>
            <dt>Risk measures</dt>
            <dd>VaR, CVaR, stress, Monte Carlo</dd>
          </div>
          <div>
            <dt>Bottlenecks fixed</dt>
            <dd>4 in the LLM and market-data layers</dd>
          </div>
        </dl>
      </div>
    ),
  },
  {
    id: "ops",
    where: "Aperture Studio, 2026",
    name: "Aperture Ops",
    body: [
      "A calling operations platform for BPOs. Callers, supervisors, administrators and clients each get their own workspace on top of the same records. It was built for a 700-person BPO and then set up again for a second, 24/7 floor serving enterprise partners.",
      "It handles inbound and outbound voice through Asterisk and SIP, preview and progressive dialing with a do-not-call registry, quality review that links every score to timestamped evidence, incentives, attendance and payroll export, and reports that clients can open only for their own campaigns.",
    ],
    facts: [
      ["My part", "Design and build, with my co-founder"],
      ["Stack", "FastAPI, Postgres, React, Electron, Asterisk"],
      ["Code", "Client work"],
    ],
    shot: {
      src: "/work/quality-review.webp",
      alt: "Quality review screen in Aperture CX showing automatic scores on the left and, on the right, evidence lines with timestamps and a reviewer score field.",
      caption:
        "The quality review screen from the Aperture CX demo build, with demo data. Each score links to timestamped lines from the call. A human reviewer can override a score but cannot overwrite the original.",
    },
    figure: (
      <div className="figure">
        <p className="figure__title">Four workspaces, one set of records</p>
        <ul className="roles">
          <li>
            <b>Callers</b>
            <span>Campaign dialer, assigned customers, callbacks, wrap-up and their own rewards.</span>
          </li>
          <li>
            <b>Supervisors and QA</b>
            <span>Live floor, long-call review, scoring with evidence, coaching and incentive approvals.</span>
          </li>
          <li>
            <b>Owners and admins</b>
            <span>Attendance, shifts, contracts, billing preview, payroll export, access control and the audit trail.</span>
          </li>
          <li>
            <b>Client viewers</b>
            <span>Volume, outcomes, handle time and reviewed quality for their own campaigns only.</span>
          </li>
        </ul>
        <p className="roles__base">
          <b>Shared underneath:</b> identity, permissions, customers and interactions. Clients cannot reach internal
          workforce, reward, configuration or audit records.
        </p>
      </div>
    ),
  },
  {
    id: "chief",
    where: "Aperture Studio, 2026",
    name: "Chief of Staff",
    body: [
      "An agent that keeps a founder's team on track. The founder sends tasks once on Telegram. The agent turns them into tracked tasks, chases owners in their own language, reads their replies, and sends the founder a digest of only what needs attention.",
      "The model classifies, writes and chooses tools. Everything with consequences is plain code. Dayline, a desktop task app for studios, follows the same rule: its assistant has six tools, acts only as the signed-in manager, and has no tool that reads private chat.",
    ],
    facts: [
      ["My part", "Design and build"],
      ["Stack", "Node, Claude Agent SDK, Telegram"],
      ["Code", "Private"],
    ],
    figure: (
      <div className="figure">
        <p className="figure__title">Who decides what</p>
        <div className="duties">
          <div>
            <h4>Plain code decides</h4>
            <ul>
              <li>Who may be messaged, and when</li>
              <li>Quiet hours and daily message caps</li>
              <li>Which messages need approval first</li>
              <li>Whether a task is really done: the shared link has to open</li>
              <li>When silence escalates to the founder</li>
            </ul>
          </div>
          <div>
            <h4>The model does</h4>
            <ul>
              <li>Classifies each incoming message</li>
              <li>Writes the reply in the person&rsquo;s language</li>
              <li>Chooses which tool to call</li>
            </ul>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "context",
    where: "Personal, 2026",
    name: "PR review context",
    body: [
      "Built as a take-home assignment. Given a pull request diff and a repository checkout, it works out which extra code an LLM reviewer needs: callers, callees, tests, git history and type definitions. It keeps the total inside an 8K-token budget.",
      "A small model first routes the pull request. The fixed path runs every retriever and packs the best results, so it costs almost nothing. The agent path is a Claude loop with ten tools and a turn limit.",
    ],
    facts: [
      ["My part", "Everything"],
      ["Stack", "Python, Claude"],
      ["Code", "Public on GitHub"],
    ],
    figure: (
      <div className="figure">
        <p className="figure__title">Where each pull request goes</p>
        <div className="router">
          <div className="router__in">
            Router
            <small>Haiku, with a heuristic fallback</small>
          </div>
          <div className="router__paths">
            <div className="router__path">
              <div className="router__big">~66%</div>
              <b>Fixed path</b>
              <span>Runs every retriever, ranks and packs to the budget. A router call costs about $0.0001.</span>
            </div>
            <div className="router__path router__path--agent">
              <div className="router__big">$0.10 to $0.30</div>
              <b>Agent path</b>
              <span>Ten tools, up to eight turns, hard budget cap. For cross-file refactors.</span>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "degenai",
    where: "Elsa Agentic Hyperthon, 2026",
    name: "DegenAI",
    body: [
      "An autonomous trading agent on Base that buys dips. Every market-data call is paid for with x402 micropayments, so the agent sees what a call costs before it makes one, and it pays for live data only when its free local analysis says a token is worth a look.",
      "Each cycle reads memory from earlier ones and writes it back, and a dry-run mode exercises the whole loop without spending anything. Every decision leaves a trace that can be audited afterwards.",
    ],
    facts: [
      ["My part", "Everything"],
      ["Stack", "TypeScript, Base, x402"],
      ["Code", "Public on GitHub"],
    ],
    figure: (
      <div className="figure">
        <p className="figure__title">One trading cycle</p>
        <ol className="cycle">
          {cycle.map((c) => (
            <li key={c.name} className={c.kind ? `is-${c.kind}` : undefined}>
              <b>{c.name}</b>
              {c.desc}
            </li>
          ))}
        </ol>
        <p className="cycle__key">
          <span style={{ ["--k" as string]: "#2b3bff" }}>Check</span>
          <span style={{ ["--k" as string]: "#0c1633" }}>Paid call</span>
        </p>
      </div>
    ),
  },
];

export default function Cases() {
  return (
    <section className="section" id="work" aria-labelledby="work-h">
      <div className="wrap">
        <div className="split" style={{ marginBottom: "clamp(32px,5vw,56px)" }}>
          <div className="split__head">
            <h2 id="work-h">Selected work</h2>
          </div>
          <div className="split__body">
            <p style={{ maxWidth: "34em", fontSize: "1.1875rem" }}>
              Six projects in detail. The full list of {projects.length} is below, including what is public.
            </p>
          </div>
        </div>
        <div className="cases">
          {cases.map((c) => (
            <article className="case" key={c.id} id={c.id}>
              <div className="case__row">
              <div className="case__text">
                <p className="case__where">{c.where}</p>
                <h3>{c.name}</h3>
                {c.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                <dl className="facts">
                  {c.facts.map(([k, v]) => (
                    <div key={k}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="case__figure">{c.figure}</div>
              </div>
              {c.shot ? (
                <figure className="case__shot">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.shot.src} alt={c.shot.alt} width={1600} height={900} loading="lazy" decoding="async" />
                  <figcaption>{c.shot.caption}</figcaption>
                </figure>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
