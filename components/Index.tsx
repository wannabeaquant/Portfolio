"use client";

import { useState } from "react";
import { groupLabel, projects, type Group } from "@/lib/content";

const order: (Group | "all")[] = ["all", "himitsu", "aperture", "personal"];

export default function Index() {
  const [active, setActive] = useState<Group | "all">("all");
  const count = (g: Group | "all") => (g === "all" ? projects.length : projects.filter((p) => p.group === g).length);
  const rows = active === "all" ? projects : projects.filter((p) => p.group === active);

  return (
    <section className="section" id="all-work" aria-labelledby="all-h">
      <div className="wrap split">
        <div className="split__head split__head--sticky">
          <h2 id="all-h">All projects</h2>
          <p>
            Everything I have built since 2025 that I can talk about. Public code is linked. Company and client code is
            private.
          </p>
        </div>
        <div className="split__body">
          <div className="filters" role="group" aria-label="Filter projects">
            {order.map((g) => (
              <button key={g} className="chip" aria-pressed={active === g} onClick={() => setActive(g)}>
                {g === "all" ? "All" : groupLabel[g]}
                <span>{count(g)}</span>
              </button>
            ))}
          </div>
          <ul className="index">
            {rows.map((p) => {
              const inner = (
                <>
                  <span className="index__name">{p.name}</span>
                  <span className="index__line">{p.line}</span>
                  <span className="index__meta">
                    {p.stack}
                    <br />
                    {p.year}
                  </span>
                  <span className={`index__end ${p.href ? "" : "index__end--plain"}`}>{p.href ? "GitHub" : p.note}</span>
                </>
              );
              return (
                <li key={p.name}>
                  {p.href ? (
                    <a className="index__row" href={p.href} target="_blank" rel="noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div className="index__row">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
