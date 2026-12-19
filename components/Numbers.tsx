"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHead from "./SectionHead";
import { commitsByMonth } from "@/lib/content";

const ease = [0.16, 1, 0.3, 1] as const;

function Tile({
  className = "",
  label,
  figure,
  sub,
  children,
}: {
  className?: string;
  label: string;
  figure: string;
  sub: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`bg-ink p-7 flex flex-col ${className}`}>
      <div className="label mb-4">&ldquo;{label}&rdquo;</div>
      <div className="font-display font-extrabold text-paper text-4xl lg:text-5xl leading-none tracking-tight">{figure}</div>
      <div className="vt text-paper-dim mt-2 mb-7">{sub}</div>
      <div className="mt-auto">{children}</div>
    </div>
  );
}

/** Horizontal bar that grows from the left when the section scrolls into view. */
function Bar({
  pct,
  inView,
  delay = 0,
  tone = "bright",
}: {
  pct: number;
  inView: boolean;
  delay?: number;
  tone?: "bright" | "dim" | "outline";
}) {
  const style =
    tone === "bright" ? "bg-paper" : tone === "dim" ? "bg-rule-bright" : "border border-rule-bright";
  return (
    <div className="h-3 w-full bg-ink-soft">
      <motion.div
        className={`h-full origin-left ${style}`}
        style={{ width: `${pct}%` }}
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay, ease }}
      />
    </div>
  );
}

function Row({ label, value, children }: { label: string; value: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between gap-4 mb-1.5">
        <span className="label">{label}</span>
        <span className="vt text-paper">{value}</span>
      </div>
      {children}
    </div>
  );
}

function Cells({
  total,
  filled,
  cols,
  inView,
}: {
  total: number;
  filled: number;
  cols: number;
  inView: boolean;
}) {
  return (
    <div className="grid gap-[3px]" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
      {Array.from({ length: total }).map((_, i) => (
        <motion.div
          key={i}
          className={`aspect-square ${i < filled ? "bg-paper" : "bg-rule"}`}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: Math.min(i * 0.006, 0.7), duration: 0.2 }}
        />
      ))}
    </div>
  );
}

export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const total = commitsByMonth.reduce((a, b) => a + b.n, 0);
  const peak = Math.max(...commitsByMonth.map((x) => x.n));
  const monthLabel = (m: string) =>
    new Date(m + "-01").toLocaleString("en", { month: "short", year: "2-digit" }).toUpperCase();

  // log scale for cost bars: $0.00001 to $1
  const logPct = (v: number) => ((Math.log10(v) + 5) / 5) * 100;

  return (
    <section id="numbers" ref={ref} className="border-t border-rule px-8 lg:px-16 py-28">
      <div className="max-w-7xl mx-auto">
        <SectionHead label="NUMBERS" title={<>BY THE<br />NUMBERS</>} index="03" inView={inView} />

        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-px bg-rule border border-rule">
          {/* Commits per month */}
          <Tile
            className="md:col-span-2 lg:col-span-4"
            label="ACTIVITY"
            figure={total.toLocaleString("en")}
            sub="COMMITS SINCE JUN 2025, BY MONTH"
          >
            <div
              className="flex items-end gap-[5px] h-36"
              role="img"
              aria-label={`Commits per month from June 2025 to December 2026. Peak is ${peak} in July 2026.`}
            >
              {commitsByMonth.map((x, i) => (
                <div key={x.m} className="flex-1 h-full flex flex-col justify-end items-center">
                  {x.n === peak && <span className="vt text-paper mb-1">{x.n}</span>}
                  <motion.div
                    className={`w-full origin-bottom ${x.n === peak ? "bg-paper" : "bg-rule-bright"}`}
                    style={{ height: `${Math.max(3, (x.n / peak) * 82)}%` }}
                    initial={{ scaleY: 0 }}
                    animate={inView ? { scaleY: 1 } : {}}
                    transition={{ duration: 0.6, delay: i * 0.03, ease }}
                    title={`${monthLabel(x.m)}: ${x.n}`}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 label">
              <span>JUN 25</span>
              <span className="hidden sm:inline">DEC 25</span>
              <span className="hidden sm:inline">JUN 26</span>
              <span>
                DEC 26<span className="hidden sm:inline">, TO DATE</span>
              </span>
            </div>
          </Tile>

          {/* Voice latency */}
          <Tile
            className="lg:col-span-2"
            label="VOICE LATENCY"
            figure="0.6 to 1.7 s"
            sub="REPLY TIME, TWO VOICE STACKS COMPARED"
          >
            <Row label="PLATFORM, 12 NOV" value="0.6 TO 0.75 S">
              <Bar pct={(0.75 / 2) * 100} inView={inView} />
            </Row>
            <Row label="PLATFORM, 13 NOV" value="1.4 S">
              <Bar pct={(1.4 / 2) * 100} inView={inView} delay={0.1} tone="dim" />
            </Row>
            <Row label="OUR STACK, 12 NOV" value="1.7 S">
              <Bar pct={(1.7 / 2) * 100} inView={inView} delay={0.2} tone="dim" />
            </Row>
            <div className="label mt-4">SECONDS FROM CALLER STOPPING TO A REAL REPLY</div>
          </Tile>

          {/* PR review cost */}
          <Tile
            className="lg:col-span-2"
            label="MODEL COST"
            figure="66%"
            sub="OF PRS TAKE THE CHEAP FIXED PATH"
          >
            <div className="mb-6">
              <Cells total={100} filled={66} cols={20} inView={inView} />
            </div>
            <Row label="FIXED PATH" value="$0.0001">
              <Bar pct={logPct(0.0001)} inView={inView} />
            </Row>
            <Row label="AGENT RUN" value="$0.10 TO $0.30">
              <Bar pct={logPct(0.3)} inView={inView} delay={0.1} tone="dim" />
            </Row>
            <div className="label mt-4">LOG SCALE, COST PER REVIEW</div>
          </Tile>

          {/* Himitsu before/after */}
          <Tile className="lg:col-span-2" label="AT HIMITSU" figure="−40%" sub="SERVING LATENCY, ASYNC AND CACHING">
            <Row label="LATENCY BEFORE" value="100">
              <Bar pct={100} inView={inView} tone="dim" />
            </Row>
            <Row label="LATENCY AFTER" value="60">
              <Bar pct={60} inView={inView} delay={0.15} />
            </Row>
            <Row label="TASK TIME BEFORE" value="100">
              <Bar pct={100} inView={inView} tone="dim" />
            </Row>
            <Row label="TASK TIME AFTER" value="UNDER 50">
              <Bar pct={50} inView={inView} delay={0.25} />
            </Row>
          </Tile>

          {/* Lead verification */}
          <Tile className="lg:col-span-2" label="DATA QUALITY" figure="67 / 135" sub="LEAD NUMBERS VERIFIED BY HAND">
            <Cells total={135} filled={67} cols={27} inView={inView} />
            <div className="label mt-4">REGEX SCRAPING READ AD-TAG IDS AS PHONE NUMBERS</div>
          </Tile>

          {/* Voice evaluation sessions */}
          <Tile
            className="md:col-span-1 lg:col-span-3"
            label="EVALUATION"
            figure="761"
            sub="SESSIONS RUN AGAINST A VOICE PLATFORM"
          >
            <Row label="COMPLETED" value="579">
              <Bar pct={(579 / 761) * 100} inView={inView} />
            </Row>
            <Row label="REFUSED OR ABORTED" value="182">
              <Bar pct={(182 / 761) * 100} inView={inView} delay={0.1} tone="dim" />
            </Row>
            <Row label="SCRIPTED CALLER" value="549">
              <Bar pct={(549 / 761) * 100} inView={inView} delay={0.2} tone="dim" />
            </Row>
            <Row label="PROBES" value="30">
              <Bar pct={(30 / 761) * 100} inView={inView} delay={0.3} tone="dim" />
            </Row>
          </Tile>

          {/* Tests */}
          <Tile
            className="md:col-span-1 lg:col-span-3"
            label="TESTS"
            figure="111"
            sub="TESTS ACROSS THREE PRODUCTS"
          >
            {[
              ["APERTURE OPS", 26],
              ["DAYLINE", 17],
              ["CHIEF OF STAFF", 68],
            ].map(([name, n]) => (
              <div key={name as string} className="mb-4 last:mb-0">
                <div className="flex justify-between mb-1.5">
                  <span className="label">{name}</span>
                  <span className="vt text-paper">{n}</span>
                </div>
                <div className="flex flex-wrap gap-[3px]">
                  {Array.from({ length: n as number }).map((_, i) => (
                    <motion.span
                      key={i}
                      className="w-[7px] h-[7px] bg-paper"
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: Math.min(i * 0.008, 0.8), duration: 0.2 }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </Tile>
        </div>
        <div className="label mt-4">
          SOURCES: GIT HISTORY ON THIS MACHINE, PROJECT TEST SUITES, AND THE WRITTEN EVALUATION REPORT.
        </div>
      </div>
    </section>
  );
}
