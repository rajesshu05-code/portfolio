"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeId = "emerald" | "cobalt" | "amber" | "teal";

export interface ThemePalette {
  id: ThemeId;
  name: string;
  accent: string;
  accent2: string;
  bg: string;
  surface: string;
  ink: string;
  muted: string;
  hairline: string;
  svgCanvas: string;
  svgGrid: string;
  svgAxis: string;
}

export const THEMES: ThemePalette[] = [
  {
    id: "emerald",
    name: "Emerald × Cyan",
    accent: "#10B981",
    accent2: "#38BDF8",
    bg: "#090D0B",
    surface: "#111915",
    ink: "#EDF4F0",
    muted: "#94A89E",
    hairline: "#22302A",
    svgCanvas: "#0C120F",
    svgGrid: "#1D2A24",
    svgAxis: "#395246",
  },
  {
    id: "cobalt",
    name: "Cobalt × Violet",
    accent: "#38BDF8",
    accent2: "#A78BFA",
    bg: "#080C16",
    surface: "#101829",
    ink: "#EEF2FF",
    muted: "#94A3B8",
    hairline: "#1E2C47",
    svgCanvas: "#0B1120",
    svgGrid: "#19243B",
    svgAxis: "#33486E",
  },
  {
    id: "amber",
    name: "Amber × Rose",
    accent: "#F59E0B",
    accent2: "#FB7185",
    bg: "#0F0B09",
    surface: "#1A1411",
    ink: "#FAF3EB",
    muted: "#B5A394",
    hairline: "#31251E",
    svgCanvas: "#130E0C",
    svgGrid: "#29201A",
    svgAxis: "#4E3C30",
  },
  {
    id: "teal",
    name: "Teal × Lime",
    accent: "#2DD4BF",
    accent2: "#A3E635",
    bg: "#070E0E",
    surface: "#0E1B1B",
    ink: "#ECFDF8",
    muted: "#8FAFAD",
    hairline: "#1D3535",
    svgCanvas: "#0A1414",
    svgGrid: "#172B2B",
    svgAxis: "#2D5252",
  },
];

interface ThemeContextValue {
  theme: ThemePalette;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: THEMES[0],
  themeId: "emerald",
  setThemeId: () => {},
  cycleTheme: () => {},
});

const STORAGE_KEY = "rk-portfolio-theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>("emerald");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeId | null;
      if (saved && THEMES.some((t) => t.id === saved)) {
        setThemeIdState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      } else {
        document.documentElement.setAttribute("data-theme", "emerald");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "emerald");
    }
  }, []);

  const setThemeId = (id: ThemeId) => {
    setThemeIdState(id);
    document.documentElement.setAttribute("data-theme", id);
    try {
      window.localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Ignore storage restrictions
    }
  };

  const cycleTheme = () => {
    const idx = THEMES.findIndex((t) => t.id === themeId);
    const next = THEMES[(idx + 1) % THEMES.length];
    setThemeId(next.id);
  };

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  return (
    <ThemeContext.Provider value={{ theme, themeId, setThemeId, cycleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
