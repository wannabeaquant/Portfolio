"use client";

import { motion } from "framer-motion";

// Month index: Aug 2024 = 0 ... Dec 2026 = 28
const SPAN = 29;
const rows = [
  { name: "B.TECH, VIPS", from: 0, to: 29, note: "TO 2028", open: true, dim: true },
  { name: "180 DEGREES CONSULTING", from: 5, to: 29, note: "2025 TO NOW", open: true, dim: true },
  { name: "HIMITSU LAB", from: 10, to: 29, note: "JUN 2025 TO NOW", open: true, dim: false },
  { name: "PROJECT0 AND CAPXAI", from: 11, to: 17, note: "JUL TO DEC 2025", open: false, dim: false },
  { name: "APERTURE STUDIO", from: 21, to: 29, note: "MAY 2026 TO NOW", open: true, dim: false },
];
const ticks = [
  { at: 0, l: "AUG 24" },
  { at: 5, l: "JAN 25", hide: true },
  { at: 17, l: "JAN 26", hide: true },
  { at: 28, l: "DEC 26" },
];

export default function Timeline({ inView }: { inView: boolean }) {
  return (
    <div className="mb-16" role="img" aria-label="Timeline from August 2024 to December 2026 showing study, Himitsu Lab, Project0 and CapxAI, 180 Degrees Consulting and Aperture Studio.">
      <div className="label mb-5">&ldquo;TIMELINE&rdquo;</div>
      <div className="grid grid-cols-[7.5rem_1fr] sm:grid-cols-[13rem_1fr] gap-x-4 gap-y-3 items-center">
        {rows.map((r, i) => (
          <div key={r.name} className="contents">
            <div className="label text-paper-dim leading-tight">{r.name}</div>
            <div className="relative h-5 bg-ink-soft">
              <motion.div
                className={`absolute top-0 bottom-0 origin-left ${r.dim ? "bg-rule-bright" : "bg-paper"}`}
                style={{ left: `${(r.from / SPAN) * 100}%`, width: `${((r.to - r.from) / SPAN) * 100}%` }}
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.16, 1, 0.3, 1] }}
              />
              {r.open && (
                <span
                  className="absolute right-0 top-0 bottom-0 w-[2px] bg-ink-soft"
                  aria-hidden="true"
                />
              )}
              <span
                className="vt absolute top-1/2 -translate-y-1/2 px-2 text-[0.62rem] sm:text-[0.7rem] text-white mix-blend-difference whitespace-nowrap"
                style={r.from > 15 ? { right: 0 } : { left: `${(r.from / SPAN) * 100}%` }}
              >
                {r.note}
              </span>
            </div>
          </div>
        ))}
        <div />
        <div className="relative h-4 border-t border-rule">
          {ticks.map((t) => (
            <span
              key={t.l}
              className={`label absolute top-1 whitespace-nowrap ${"hide" in t && t.hide ? "hidden sm:block" : ""}`}
              style={{ left: `${(t.at / SPAN) * 100}%`, transform: t.at === 28 ? "translateX(-100%)" : undefined }}
            >
              {t.l}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
