"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "NUMBERS", href: "#numbers" },
  { label: "METHOD", href: "#method" },
  { label: "PROJECTS", href: "#projects" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "ACHIEVEMENTS", href: "#achievements" },
  { label: "CONTACT", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 1.6, ease: [0.16, 1, 0.3, 1] }}
        aria-label="Primary"
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-8 lg:px-16 h-14 transition-all duration-200 ${
          scrolled || open ? "border-b border-rule bg-ink/90 backdrop-blur-sm" : ""
        }`}
      >
        <a
          href="#"
          className="font-display font-extrabold text-paper text-sm tracking-widest uppercase hover:opacity-60 transition-opacity"
        >
          AS
        </a>

        <div className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href ? "true" : undefined}
              className={`vt transition-colors duration-150 ${
                active === l.href ? "text-paper" : "text-paper-muted hover:text-paper"
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/wannabeaquant"
            target="_blank"
            rel="noopener noreferrer"
            className="vt text-ink bg-paper px-5 py-2 invert-hover font-bold"
          >
            GITHUB
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="lg:hidden vt text-paper border border-rule px-4 py-2 invert-hover"
          >
            {open ? "CLOSE" : "MENU"}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[90] bg-ink pt-24 px-8 flex flex-col"
          >
            {links.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-t border-rule py-5 flex items-baseline justify-between group"
              >
                <span className="font-display font-extrabold text-paper text-3xl tracking-tight">
                  {l.label}
                </span>
                <span className="label">{String(i + 2).padStart(2, "0")}</span>
              </a>
            ))}
            <div className="border-t border-rule" />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
