"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { wins, honors as honorsData } from "@/lib/content";

export default function Achievements() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="achievements" ref={ref} className="border-t border-rule px-8 lg:px-16 py-28">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex items-start justify-between mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="label mb-3">&ldquo;ACHIEVEMENTS&rdquo;</div>
            <h2 className="section-title text-paper">WHAT<br />I&apos;VE WON</h2>
          </motion.div>
          <div className="index-num hidden lg:block">07</div>
        </div>

        {/* Hackathon wins — big row */}
        <div className="grid md:grid-cols-3 gap-px bg-rule mb-px">
          {wins.map((w, i) => (
            <motion.div
              key={w.event}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-ink p-8 hover:bg-ink-soft transition-colors group"
              data-hover
            >
              <div className="font-display font-extrabold text-paper leading-none tracking-tight mb-4"
                style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
                {w.rank}
              </div>
              <div className="font-display font-bold text-paper text-xl mb-1">{w.event}</div>
              <div className="text-paper-dim text-base mb-3">{w.detail}</div>
              <div className="label mb-5">{w.scale}</div>
              <div className="flex gap-px" aria-hidden="true">
                {Array.from({ length: 100 }).map((_, c) => (
                  <span key={c} className="h-3 flex-1 bg-rule relative overflow-hidden">
                    {c === 0 && <span className="absolute inset-y-0 left-0 bg-paper" style={{ width: `${w.pct * 100}%` }} />}
                  </span>
                ))}
              </div>
              <div className="label mt-2">{w.top}. EACH CELL IS 1% OF THE FIELD.</div>
            </motion.div>
          ))}
        </div>

        {/* Honors */}
        <div className="grid md:grid-cols-3 gap-px bg-rule">
          {honorsData.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 + 0.35, duration: 0.45 }}
              className="bg-ink p-8 hover:bg-ink-soft transition-colors"
              data-hover
            >
              <div className="label mb-4">&ldquo;{h.label}&rdquo;</div>
              <div className="font-display font-bold text-paper text-base mb-3 leading-tight">
                {h.title}
              </div>
              <p className="text-paper-dim text-[0.98rem] font-normal leading-[1.65]">{h.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
