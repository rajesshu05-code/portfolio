"use client";

import React, { useCallback, useState } from "react";
import { ThemeProvider } from "@/components/ThemeContext";
import AmbientGlow from "@/components/AmbientGlow";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SystemShowcase from "@/components/SystemShowcase";
import VectorGeometry from "@/components/VectorGeometry";
import ExperienceLedger from "@/components/ExperienceLedger";
import AskCareerDrawer from "@/components/AskCareerDrawer";
import FloatingDock from "@/components/FloatingDock";
import Footer from "@/components/Footer";

export default function PortfolioPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [queuedQuery, setQueuedQuery] = useState<string | null>(null);

  const handleOpenAskDrawer = useCallback((initialQuery?: string) => {
    if (initialQuery && initialQuery.trim().length > 0) {
      setQueuedQuery(initialQuery.trim());
    }
    setDrawerOpen(true);
  }, []);

  const handleConsumeInitialQuery = useCallback(() => {
    setQueuedQuery(null);
  }, []);

  return (
    <ThemeProvider>
      <AmbientGlow />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onOpenAskDrawer={handleOpenAskDrawer} />

        <main className="flex-1">
          <Hero onAskQuery={(q) => handleOpenAskDrawer(q)} />
          <SystemShowcase onAskAboutSystem={(q) => handleOpenAskDrawer(q)} />
          <VectorGeometry />
          <ExperienceLedger />
        </main>

        <Footer onOpenAskDrawer={handleOpenAskDrawer} />

        <FloatingDock onOpenAskDrawer={handleOpenAskDrawer} />

        <AskCareerDrawer
          isOpen={drawerOpen}
          initialQuery={queuedQuery}
          onConsumeInitialQuery={handleConsumeInitialQuery}
          onClose={() => setDrawerOpen(false)}
        />
      </div>
    </ThemeProvider>
  );
}
