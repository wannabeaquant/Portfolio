"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills as groups, projects } from "@/lib/content";

const counts = new Map<string, number>();
for (const p of projects) for (const t of p.stack) counts.set(t, (counts.get(t) ?? 0) + 1);
const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10);
const topMax = top[0][1];

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="border-t border-rule px-8 lg:px-16 py-28">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-start justify-between mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="label mb-3">&ldquo;SKILLS&rdquo;</div>
            <h2 className="section-title text-paper">WHAT<br />I USE</h2>
          </motion.div>
          <div className="index-num hidden lg:block">08</div>
        </div>

        {/* Most used across projects */}
        <div className="mb-16">
          <div className="label mb-2">&ldquo;MOST USED&rdquo;</div>
          <div className="font-display font-bold text-paper text-xl mb-6">
            TOP 10 TECHNOLOGIES ACROSS {projects.length} PROJECTS
          </div>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-3">
            {top.map(([name, n], i) => (
              <div key={name} className="grid grid-cols-[9.5rem_1fr_1.5rem] items-center gap-3">
                <span className="label text-paper-dim">{name}</span>
                <div className="h-3 bg-ink-soft">
                  <motion.div
                    className="h-full bg-paper origin-left"
                    style={{ width: `${(n / topMax) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 0.7, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
                <span className="vt text-paper text-right">{n}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Skill grid */}
        <div className="space-y-0">
          {groups.map((g, gi) => (
            <motion.div
              key={g.label}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: gi * 0.1 + 0.2 }}
              className="border-t border-rule py-8 grid md:grid-cols-4 gap-8 items-start"
            >
              <div className="label">&ldquo;{g.label}&rdquo;</div>
              <div className="md:col-span-3 flex flex-wrap gap-2">
                {g.skills.map((s, si) => (
                  <motion.span
                    key={s}
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: gi * 0.1 + si * 0.03 + 0.3 }}
                    className="font-display font-semibold text-paper text-lg hover:opacity-40 transition-opacity duration-150 cursor-default"
                    data-hover
                  >
                    {s}
                    {si < g.skills.length - 1 && <span className="text-rule mx-2 font-light">/</span>}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}

          {/* Exploring row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.7 }}
            className="border-t border-rule py-8 grid md:grid-cols-4 gap-8 items-start"
          >
            <div className="label">&ldquo;EXPLORING&rdquo;</div>
            <div className="md:col-span-3 flex flex-wrap gap-2">
              {["Voice agent latency", "On-chain agent payments", "Prediction markets", "Agent evals"].map((s, si, arr) => (
                <span key={s} className="font-display font-semibold text-paper-muted text-lg cursor-default">
                  {s}
                  {si < arr.length - 1 && <span className="text-rule mx-2 font-light">/</span>}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
