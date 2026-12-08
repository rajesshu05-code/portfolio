import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rajesh Kanagaraj — Generative AI & ML Engineer",
  description:
    "Portfolio of Rajesh Kanagaraj — Generative AI & ML Engineer specializing in production RAG systems, LangGraph, Pydantic AI, and Model Context Protocol (MCP).",
  keywords: [
    "Rajesh Kanagaraj",
    "Generative AI Engineer",
    "ML Engineer",
    "Production RAG",
    "LangGraph",
    "Model Context Protocol",
    "MCP",
    "Pydantic AI",
    "LLM Evaluation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-paper)] text-[var(--ink-primary)] antialiased selection:bg-[var(--accent-primary)] selection:text-[var(--bg-paper)]">
        <div className="paper-grain" aria-hidden="true" />
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
