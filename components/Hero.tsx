import { now, profile } from "@/lib/content";

const words = ["I", "build", "AI", "agents", "that", "run", "in", "production."];

export default function Hero() {
  return (
    <section className="hero on-blue" id="top" aria-labelledby="hero-title">
      <div className="wrap">
        <h1 className="hero__title" id="hero-title">
          {words.map((w, i) => (
            <span key={i}>
              <span className="w">
                <span style={{ ["--i" as string]: i }}>{w}</span>
              </span>{" "}
            </span>
          ))}
        </h1>

        <div className="hero__lower">
          <div className="hero__lede">
            <p>
              I am Atharva Singh. I write the agent, the tool layer and the tests that decide whether it is ready to
              ship. Most of that work happens at Himitsu Lab and at Aperture Studio, which I co-founded in 2026.
            </p>
            <div className="hero__actions">
              <a className="pill pill--solid" href="#work">
                <span>See the work</span>
              </a>
              <a className="pill" href={`mailto:${profile.email}`} style={{ ["--pill-flip" as string]: "#2b3bff" }}>
                <span>Email me</span>
              </a>
            </div>
          </div>

          <ul className="now" aria-label="Where I am now">
            {now.map((n) => (
              <li key={n.where}>
                <span className="now__where">
                  {n.where}
                  <em>{n.since}</em>
                </span>
                <span className="now__what">{n.what}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
