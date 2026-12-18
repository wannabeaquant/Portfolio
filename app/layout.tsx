import type { Metadata, Viewport } from "next";
import { Archivo, Newsreader } from "next/font/google";
import "./globals.css";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});

const text = Newsreader({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-text",
  display: "swap",
});

const description =
  "Atharva Singh is a founding engineer at Himitsu Lab and co-founder of Aperture Studio. He builds AI agents that run in production, from certification pipelines to trading terminals and calling-operations software.";

export const metadata: Metadata = {
  metadataBase: new URL("https://atharvaio.vercel.app"),
  title: "Atharva Singh, AI engineer building agents for production",
  description,
  authors: [{ name: "Atharva Singh", url: "https://github.com/wannabeaquant" }],
  keywords: [
    "Atharva Singh",
    "AI engineer",
    "agentic AI",
    "multi-agent systems",
    "RAG",
    "Himitsu Lab",
    "Aperture Studio",
    "wannabeaquant",
  ],
  openGraph: {
    title: "Atharva Singh, AI engineer building agents for production",
    description,
    type: "website",
    url: "https://atharvaio.vercel.app",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#2B3BFF",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Atharva Singh",
  url: "https://atharvaio.vercel.app",
  jobTitle: "Founding Engineer",
  worksFor: { "@type": "Organization", name: "Himitsu Lab" },
  alumniOf: "Vivekananda Institute of Professional Studies",
  sameAs: [
    "https://github.com/wannabeaquant",
    "https://www.linkedin.com/in/atharva-singh-/",
    "https://aperturecm.in",
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
