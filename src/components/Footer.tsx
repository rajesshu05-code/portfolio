"use client";

import React from "react";
import { Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";

interface FooterProps {
  onOpenAskDrawer: (initialQuery?: string) => void;
}

export default function Footer({ onOpenAskDrawer }: FooterProps) {
  return (
    <footer id="contact" className="mt-auto bg-transparent pb-28 text-ink">
      <div className="mx-auto max-w-4xl px-5 pt-16 sm:px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-hairline pb-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Contact
            </p>
            <h2 className="mt-1.5 font-serif text-4xl tracking-tight text-ink">
              Let&apos;s connect.
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
              Open to Generative AI &amp; ML Engineering roles and select
              advisory work on RAG, agents, and MCP systems.
            </p>
          </div>

          <MagneticButton className="self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onOpenAskDrawer()}
              className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-accent bg-accent px-4 py-2 font-mono text-xs text-paper transition-colors hover:border-ink hover:bg-ink"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Ask AI Assistant
            </button>
          </MagneticButton>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-5 text-sm text-ink">
            <a
              href={`mailto:${PROFILE.links.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-muted" />
              <span>Email</span>
            </a>
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Github className="h-4 w-4 text-muted" />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
            >
              <Linkedin className="h-4 w-4 text-muted" />
              <span>LinkedIn</span>
            </a>
          </div>

          <p className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
