"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionHead from "./SectionHead";
import { principles } from "@/lib/content";

export default function Method() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="method" ref={ref} className="border-t border-rule px-8 lg:px-16 py-28">
      <div className="max-w-7xl mx-auto">
        <SectionHead label="METHOD" title={<>HOW I<br />BUILD</>} index="03" inView={inView} />

        <div>
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-rule py-10 grid lg:grid-cols-12 gap-6 lg:gap-10 hover:bg-ink-soft transition-colors duration-150"
              data-hover
            >
              <div className="lg:col-span-1">
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="lg:col-span-4">
                <div className="label mb-3">&ldquo;{p.label}&rdquo;</div>
                <h3 className="font-display font-bold text-paper text-2xl leading-tight tracking-tight">
                  {p.title}
                </h3>
              </div>
              <div className="lg:col-span-5">
                <p className="text-paper-dim text-[1.02rem] font-normal leading-[1.7]">{p.body}</p>
              </div>
              <div className="lg:col-span-2 lg:text-right">
                <div className="label mb-1">SEEN IN</div>
                <div className="text-paper-dim text-[0.88rem] font-mono leading-relaxed">{p.see}</div>
              </div>
            </motion.div>
          ))}
          <div className="border-t border-rule" />
        </div>
      </div>
    </section>
  );
}
