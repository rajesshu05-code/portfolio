"use client";

import React from "react";
import { EXPERIENCE_LEDGER, SKILL_GROUPS } from "@/data/profile";
import FloatingCard from "./FloatingCard";

export default function ExperienceLedger() {
  return (
    <>
      {/* Experience Section */}
      <section
        id="experience"
        className="border-b border-hairline bg-transparent py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Career
            </p>
            <h2 className="mt-1.5 font-serif text-4xl tracking-tight text-ink">
              Experience
            </h2>
          </div>

          <div className="space-y-6">
            {EXPERIENCE_LEDGER.map((entry, idx) => (
              <FloatingCard
                key={entry.id}
                maxTilt={2.2}
                delay={idx * 0.06}
              >
                <article className="p-6">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                    <div>
                      <h3 className="font-serif text-2xl text-ink">
                        {entry.organization}
                      </h3>
                      <p className="text-sm font-medium text-accent">
                        {entry.role}
                      </p>
                    </div>
                    <div className="font-mono text-xs text-muted sm:text-right">
                      <p>{entry.period}</p>
                      <p className="mt-0.5">{entry.location}</p>
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm leading-relaxed text-ink/90">
                    {entry.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5 pt-1">
                    {entry.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-hairline bg-paper px-2 py-0.5 font-mono text-[11px] text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="border-b border-hairline bg-transparent py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-5 sm:px-6">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              Toolkit
            </p>
            <h2 className="mt-1.5 font-serif text-4xl tracking-tight text-ink">
              Skills
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SKILL_GROUPS.map((group, idx) => (
              <FloatingCard
                key={group.label}
                maxTilt={3.2}
                delay={idx * 0.05}
              >
                <div className="p-5">
                  <h3 className="font-serif text-xl text-ink">{group.label}</h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-hairline bg-paper px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </FloatingCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
