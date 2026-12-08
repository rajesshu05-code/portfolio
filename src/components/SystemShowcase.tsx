"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { PROJECTS } from "@/data/systems";
import FloatingCard from "./FloatingCard";

interface SystemShowcaseProps {
  onAskAboutSystem: (query: string) => void;
}

export default function SystemShowcase({
  onAskAboutSystem,
}: SystemShowcaseProps) {
  return (
    <section
      id="projects"
      className="border-b border-hairline bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        <div className="mb-10">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            Selected Work
          </p>
          <h2 className="mt-1.5 font-serif text-4xl tracking-tight text-ink">
            Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <FloatingCard
              key={project.id}
              maxTilt={3.8}
              delay={idx * 0.06}
            >
              <article className="flex h-full flex-col justify-between p-6">
                <div>
                  <h3 className="font-serif text-2xl leading-snug text-ink">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <p className="mt-4 rounded-sm border border-hairline bg-paper/75 px-3 py-2 font-mono text-xs text-accent">
                    {project.outcome}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onAskAboutSystem(
                        `Tell me more about ${project.title} (${project.refCode}).`
                      )
                    }
                    className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-accent2"
                  >
                    <Sparkles className="h-3 w-3" />
                    Ask AI
                  </button>
                </div>
              </article>
            </FloatingCard>
          ))}
        </div>
      </div>
    </section>
  );
}
