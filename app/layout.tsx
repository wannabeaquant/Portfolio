import type { Metadata } from "next";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Grain from "@/components/Grain";

export const metadata: Metadata = {
  title: "Atharva Singh, Founding Engineer and AI Agent Builder",
  description:
    "Atharva Singh builds AI agents that run in production. Founding engineer at Himitsu Lab, co-founder of Aperture Studio. Voice agents, calling platforms, workflow systems. Gurgaon, India.",
  keywords: [
    "Atharva Singh",
    "AI Engineer",
    "Machine Learning",
    "RAG",
    "LLM",
    "Next.js",
    "Portfolio",
    "wannabeaquant",
  ],
  authors: [{ name: "Atharva Singh", url: "https://github.com/wannabeaquant" }],
  openGraph: {
    title: "Atharva Singh, Founding Engineer and AI Agent Builder",
    description:
      "AI/ML engineer building production multi-agent systems, trading bots, and agentic infrastructure.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="grain antialiased">
        <Cursor />
        <Grain />
        {children}
      </body>
    </html>
  );
}
