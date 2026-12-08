"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";
import { THEMES, useTheme } from "./ThemeContext";

interface NavbarProps {
  onOpenAskDrawer: (initialQuery?: string) => void;
}

const NAV_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Vector Lab", href: "#vector-space" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ onOpenAskDrawer }: NavbarProps) {
  const { themeId, setThemeId } = useTheme();

  return (
    <header className="sticky top-0 z-30 border-b border-hairline/80 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-5 py-3.5 sm:px-6">
        <Link
          href="#profile"
          className="shrink-0 whitespace-nowrap py-0.5 font-serif text-2xl leading-normal tracking-tight text-ink transition-colors hover:text-accent"
        >
          {PROFILE.name}
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 md:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          {/* Interactive Dual-Color Theme Switcher */}
          <div
            role="group"
            aria-label="Color theme switcher"
            className="flex items-center gap-1.5 rounded-full border border-hairline bg-surface/90 px-2 py-1"
          >
            {THEMES.map((t) => {
              const active = t.id === themeId;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setThemeId(t.id)}
                  title={t.name}
                  aria-label={`Switch theme to ${t.name}`}
                  aria-pressed={active}
                  className={`relative h-4 w-4 cursor-pointer rounded-full transition-transform hover:scale-115 ${
                    active
                      ? "ring-2 ring-ink ring-offset-1 ring-offset-surface scale-110"
                      : "opacity-75 hover:opacity-100"
                  }`}
                  style={{
                    background: `linear-gradient(135deg, ${t.accent} 50%, ${t.accent2} 50%)`,
                  }}
                />
              );
            })}
          </div>

          <MagneticButton>
            <button
              type="button"
              onClick={() => onOpenAskDrawer()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm border border-accent bg-accent px-3.5 py-1.5 font-mono text-xs font-medium text-paper transition-colors hover:border-accent2 hover:bg-accent2"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Ask AI</span>
            </button>
          </MagneticButton>
        </div>
      </div>
    </header>
  );
}
