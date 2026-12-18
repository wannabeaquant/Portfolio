"use client";

import { useEffect, useState } from "react";

function istTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  })
    .format(new Date())
    .toLowerCase();
}

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight - 96);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    setTime(istTime());
    const t = setInterval(() => setTime(istTime()), 20000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(t);
    };
  }, []);

  return (
    <header className={`header ${solid ? "header--solid" : "header--top"}`}>
      <div className="wrap header__bar">
        <a className="header__mark" href="#top">
          Atharva Singh
        </a>
        <nav className="header__nav" aria-label="Primary">
          <a href="#how">How I build</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          {time && (
            <span className="header__clock" aria-hidden="true">
              Gurugram, {time}
            </span>
          )}
          <a className="pill header__cta" href="#contact">
            <span>Contact</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
