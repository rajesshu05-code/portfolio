"use client";

import React from "react";
import { ArrowDown, ArrowUpRight, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import FloatingCard from "./FloatingCard";
import MagneticButton from "./MagneticButton";

interface HeroProps {
  onAskQuery: (query: string) => void;
}

export default function Hero({ onAskQuery }: HeroProps) {
  return (
    <section
      id="profile"
      className="border-b border-hairline bg-transparent py-12 sm:py-16"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <FloatingCard maxTilt={2.6} className="p-7 sm:p-11">
          {/* Availability Status */}
          <div className="inline-flex items-center gap-2 rounded-sm border border-hairline bg-paper px-3 py-1 font-mono text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-accent" />
            <span>{PROFILE.availability}</span>
            <span className="hidden text-hairline sm:inline">·</span>
            <span className="hidden text-accent2 sm:inline">{PROFILE.location}</span>
          </div>

          {/* Editorial Headline */}
          <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.06] tracking-tight text-ink sm:text-6xl">
            {PROFILE.headline}
          </h1>

          {/* Concise Intro */}
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {PROFILE.bio}
          </p>

          {/* Magnetic Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <MagneticButton>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-sm border border-ink bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:border-accent hover:bg-accent"
              >
                View Projects
                <ArrowDown className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <button
                type="button"
                onClick={() => onAskQuery("")}
                className="inline-flex cursor-pointer items-center gap-2 rounded-sm border border-accent/40 bg-accent/8 px-5 py-2.5 text-sm font-medium text-accent transition-colors hover:border-accent hover:bg-accent hover:text-paper"
              >
                <Sparkles className="h-4 w-4" />
                Ask AI about my work
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-accent2/40 bg-paper px-4 py-2.5 font-mono text-xs font-medium text-accent2 transition-colors hover:border-accent2 hover:bg-accent2 hover:text-paper"
              >
                View Repo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </MagneticButton>
          </div>

          {/* Quick Ask Suggestions */}
          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-hairline pt-6">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              Try asking:
            </span>
            {PROFILE.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onAskQuery(prompt)}
                className="cursor-pointer rounded-sm border border-hairline bg-paper px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent hover:bg-surface hover:text-ink"
              >
                {prompt}
              </button>
            ))}
          </div>
        </FloatingCard>
      </div>
    </section>
  );
}
