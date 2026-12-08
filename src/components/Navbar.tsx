"use client";

import React from "react";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import MagneticButton from "./MagneticButton";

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
    </header>
  );
}
