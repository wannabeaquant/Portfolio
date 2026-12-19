"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import SectionHead from "./SectionHead";
import Reel from "./Reel";
import { features, projects, groupLabel, type Group, type Project } from "@/lib/content";

function Feature({ f, wide }: { f: (typeof features)[number]; wide: boolean }) {
  return (
    <article
      className={`bg-ink flex flex-col ${wide ? "md:col-span-2" : ""}`}
      aria-labelledby={`f-${f.id}`}
    >
      {f.media && <Reel {...f.media} />}
      <div className={`p-6 lg:p-8 flex-1 flex flex-col ${wide && !f.media ? "lg:grid lg:grid-cols-12 lg:gap-10" : ""}`}>
        <div className={wide && !f.media ? "lg:col-span-4" : ""}>
          <div className="flex items-center justify-between gap-4 mb-4">
            <span className="label">&ldquo;{f.label}&rdquo;</span>
            <span className="label">{f.year}</span>
          </div>
          <h3
            id={`f-${f.id}`}
            className="font-display font-extrabold text-paper text-3xl lg:text-4xl leading-none tracking-tight mb-5"
          >
            {f.title}
          </h3>
          <div className={`flex flex-wrap gap-2 mb-6 ${wide && !f.media ? "lg:mb-0" : ""}`}>
            <span className="vt text-paper border border-rule px-2 py-1">
              &ldquo;{f.status}&rdquo;
            </span>
            {f.facts.map((x) => (
              <span key={x} className="label border border-rule px-2 py-1">
                {x}
              </span>
            ))}
          </div>
        </div>
        <div className={wide && !f.media ? "lg:col-span-8" : ""}>
          <div className="space-y-4 mb-6">
            {f.body.map((b, i) => (
              <p
                key={i}
                className={`font-normal ${
                  i === 0 ? "text-paper text-[1.05rem] leading-[1.65]" : "text-paper-dim text-[0.98rem] leading-[1.65]"
                }`}
              >
                {b}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1">
            {f.stack.map((s) => (
              <span key={s} className="label">
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

const filters: { key: "all" | Group; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "himitsu", label: groupLabel.himitsu },
  { key: "aperture", label: groupLabel.aperture },
  { key: "personal", label: groupLabel.personal },
];

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <div className="border-b border-rule hover:bg-ink-soft transition-colors duration-150" data-hover>
      <div className="grid grid-cols-12 gap-4 py-5 items-start">
        <div className="col-span-1 hidden md:block">
          <span className="label">{String(index + 1).padStart(2, "0")}</span>
        </div>

        <div className="col-span-12 md:col-span-4">
          <div className="flex flex-wrap items-center gap-3 mb-1">
            <span className="font-display font-bold text-paper text-lg tracking-tight">{project.name}</span>
            {project.badge && (
              <span className="vt text-paper border border-rule px-2 py-0.5">
                &ldquo;{project.badge}&rdquo;
              </span>
            )}
          </div>
          <div className="label">{groupLabel[project.group]} / {project.status}</div>
        </div>

        <div className="col-span-12 md:col-span-4">
          <p className="text-paper-dim text-[0.95rem] font-normal leading-[1.6]">{project.line}</p>
        </div>

        <div className="col-span-12 md:col-span-2 flex flex-col items-start gap-2">
          <div className="flex flex-wrap gap-1">
            {project.stack.slice(0, 3).map((s) => (
              <span key={s} className="label border border-rule px-2 py-0.5">
                {s}
              </span>
            ))}
          </div>
          {project.href && (
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="label hover:text-paper transition-colors duration-150 underline underline-offset-2"
            >
              GITHUB →
            </a>
          )}
        </div>

        <div className="col-span-1 hidden md:flex justify-end">
          <span className="label">{project.year}</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [filter, setFilter] = useState<"all" | Group>("all");

  const shown = projects.filter((p) => filter === "all" || p.group === filter);
  const rows = features.length;

  return (
    <section id="projects" ref={ref} className="border-t border-rule px-8 lg:px-16 py-28">
      <div className="max-w-7xl mx-auto">
        <SectionHead label="PROJECTS" title={<>BUILT<br />THINGS</>} index="05" inView={inView} />

        <div className="flex items-baseline justify-between mb-4">
          <div className="label">&ldquo;SELECTED&rdquo;</div>
          <div className="label">HOVER A CLIP FOR COLOUR</div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-rule border border-rule mb-28">
          {features.map((f, i) => (
            <Feature key={f.id} f={f} wide={!f.media && (i === rows - 1 || i === rows - 2)} />
          ))}
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6 mb-6">
          <div>
            <div className="label mb-3">&ldquo;INDEX&rdquo;</div>
            <h3 className="font-display font-extrabold text-paper text-3xl lg:text-4xl tracking-tight leading-none">
              ALL {projects.length} PROJECTS
            </h3>
          </div>
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={filter === f.key}
                className={`vt px-4 py-2 border ${
                  filter === f.key ? "bg-paper text-ink border-paper font-bold" : "text-paper border-rule invert-hover"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-10" role="img" aria-label={`Projects by group: ${(["himitsu", "aperture", "personal"] as Group[]).map((g) => `${groupLabel[g]} ${projects.filter((p) => p.group === g).length}`).join(", ")}`}>
          <div className="flex h-3 gap-px">
            {(["himitsu", "aperture", "personal"] as Group[]).map((g, i) => {
              const n = projects.filter((p) => p.group === g).length;
              return (
                <motion.div
                  key={g}
                  className={`origin-left ${i === 0 ? "bg-paper" : i === 1 ? "bg-paper-dim" : "bg-rule-bright"}`}
                  style={{ width: `${(n / projects.length) * 100}%` }}
                  initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                />
              );
            })}
          </div>
          <div className="flex flex-wrap mt-3 gap-x-6 gap-y-1">
            {(["himitsu", "aperture", "personal"] as Group[]).map((g, i) => (
              <div key={g} className="label flex items-center gap-2">
                <span className={`w-2.5 h-2.5 ${i === 0 ? "bg-paper" : i === 1 ? "bg-paper-dim" : "bg-rule-bright"}`} />
                {groupLabel[g]} {projects.filter((p) => p.group === g).length}
              </div>
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-12 gap-4 border-b border-rule pb-3">
          <div className="col-span-1" />
          <div className="col-span-4 label">PROJECT</div>
          <div className="col-span-4 label">DESCRIPTION</div>
          <div className="col-span-2 label">STACK</div>
          <div className="col-span-1 label text-right">YEAR</div>
        </div>

        {shown.map((p, i) => (
          <ProjectRow key={p.name} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}
