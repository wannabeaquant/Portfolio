"use client";

import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Numbers from "@/components/Numbers";
import Method from "@/components/Method";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <About />
      <Numbers />
      <Method />
      <Projects />
      <Experience />
      <Achievements />
      <Skills />
      <Contact />
    </main>
  );
}
