import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Principles from "@/components/Principles";
import Cases from "@/components/Cases";
import Index from "@/components/Index";
import Experience from "@/components/Experience";
import Recognition from "@/components/Recognition";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Principles />
        <Cases />
        <Index />
        <Experience />
        <Recognition />
        <Stack />
      </main>
      <Contact />
    </>
  );
}
