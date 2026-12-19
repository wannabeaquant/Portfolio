"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHead from "./SectionHead";
import { commitsByHour } from "@/lib/content";

const totalCommits = commitsByHour.reduce((a, b) => a + b, 0);
const lateShare = Math.round(
  (commitsByHour.reduce((a, n, h) => (h >= 16 || h <= 2 ? a + n : a), 0) / totalCommits) * 100
);

const stats = [
  { value: "8.69", label: "CGPA", sub: "B.TECH AI/ML, VIPS" },
  { value: "−40%", label: "LATENCY", sub: "SERVING TIME AT HIMITSU" },
  { value: "1500+", label: "TEAMS", sub: "CODEX 2.0, 1ST PLACE" },
  { value: "27", label: "PROJECTS", sub: "BUILT SINCE 2024" },
];

const max = Math.max(...commitsByHour);
const late = (h: number) => h >= 16 || h <= 2;

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" ref={ref} className="border-t border-rule px-8 lg:px-16 py-28">
      <div className="max-w-7xl mx-auto">
        <SectionHead label="ABOUT" title={<>WHO<br />I AM</>} index="02" inView={inView} />

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: bio */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-paper text-xl lg:text-2xl font-normal leading-relaxed mb-6"
            >
              I&apos;m a third-year AI and ML student at VIPS, an AI engineer at Himitsu Lab, and a co-founder of Aperture Studio.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-paper-dim text-[1.05rem] font-normal leading-[1.7] mb-5"
            >
              At Himitsu I lead an enterprise AI-worker platform and a trading-research terminal. At Aperture I build voice agents, workflow software and calling platforms for clients.
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25, duration: 0.6 }}
              className="text-paper-dim text-[1.05rem] font-normal leading-[1.7] mb-10"
            >
              My work is the part after the demo: what an agent may do, how you know it did it, and what each run costs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.35 }}
              className="border border-rule"
            >
              {[
                ["HANDLE", "wannabeaquant"],
                ["FOCUS", "Agents, voice, workflow systems"],
                ["NOW", "Himitsu Lab (Yokohama) and Aperture Studio (Gurgaon)"],
                ["STATUS", "Open to opportunities"],
              ].map(([key, val], i) => (
                <div
                  key={key}
                  className={`flex items-start gap-6 px-5 py-3 ${i < 3 ? "border-b border-rule" : ""}`}
                >
                  <span className="label w-20 shrink-0 pt-0.5">{key}</span>
                  <span className="text-paper text-[0.88rem] font-mono">{val}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: stats */}
          <div className="grid grid-cols-2 gap-px bg-rule self-start">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.1 * i + 0.3 }}
                className="bg-ink p-7 flex flex-col justify-between hover:bg-ink-soft transition-colors duration-200"
                data-hover
              >
                <div className="font-display font-extrabold text-5xl text-paper leading-none tracking-tight mb-4">
                  {s.value}
                </div>
                <div>
                  <div className="vt text-paper mb-1">{s.label}</div>
                  <div className="label">{s.sub}</div>
                </div>
              </motion.div>
            ))}

            {/* Commit hours */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.55 }}
              className="col-span-2 bg-ink p-7"
            >
              <div className="label mb-2">&ldquo;WHEN I COMMIT&rdquo;</div>
              <div className="font-display font-bold text-paper text-xl mb-1">
                {totalCommits.toLocaleString("en")} COMMITS BY HOUR OF DAY
              </div>
              <div className="text-paper-dim text-[0.95rem] font-normal leading-relaxed mb-6">
                {lateShare}% land between 4 pm and 3 am IST.
              </div>
              <div
                className="flex items-end gap-[3px] h-24"
                role="img"
                aria-label="Bar chart of commits by hour of day in IST. Activity is highest from 4 pm to 3 am."
              >
                {commitsByHour.map((n, h) => (
                  <div
                    key={h}
                    className={late(h) ? "bg-paper flex-1" : "bg-rule-bright flex-1"}
                    style={{ height: `${Math.max(4, (n / max) * 100)}%` }}
                    title={`${String(h).padStart(2, "0")}:00, ${n} commits`}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-2 label">
                <span>00</span>
                <span>06</span>
                <span>12</span>
                <span>18</span>
                <span>23</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
