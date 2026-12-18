"use client";

import { useState } from "react";
import { profile } from "@/lib/content";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <section className="contact on-blue" id="contact" aria-labelledby="contact-h">
      <div className="wrap">
        <h2 id="contact-h">Contact</h2>
        <a className="contact__mail" href={`mailto:${profile.email}`}>
          {profile.email.split("@")[0]}@<wbr />{profile.email.split("@")[1]}
        </a>

        <div className="contact__lower">
          <div className="contact__intro">
            <p>
              I am open to founding-engineer and applied AI roles. If you want something built, Aperture Studio takes
              client projects. Email is the quickest way to reach me.
            </p>
            <button
              type="button"
              className="pill contact__copy"
              onClick={copy}
              style={{ ["--pill-flip" as string]: "#2b3bff" }}
              aria-live="polite"
            >
              <span>{copied ? "Copied" : "Copy email"}</span>
            </button>
          </div>
          <div className="contact__links">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub <small>wannabeaquant</small>
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <small>atharva-singh-</small>
            </a>
            <a href={profile.studio} target="_blank" rel="noreferrer">
              Aperture Studio <small>aperturecm.in</small>
            </a>
          </div>
        </div>

        <footer className="footer">
          <span>Atharva Singh, Gurugram, India</span>
          <span>
            Source on{" "}
            <a className="link" href="https://github.com/wannabeaquant/Portfolio" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </span>
        </footer>
      </div>
    </section>
  );
}
