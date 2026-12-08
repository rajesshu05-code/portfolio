"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp, RotateCcw, Sparkles, X } from "lucide-react";
import { PROFILE } from "@/data/profile";

export interface SourceCitation {
  id: string;
  refTag: string;
  title: string;
  category: string;
  score: number;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SourceCitation[];
  latencyMs?: number;
  mode?: "gemini" | "local-fallback";
  isStreaming?: boolean;
}

interface AskCareerDrawerProps {
  isOpen: boolean;
  initialQuery: string | null;
  onConsumeInitialQuery: () => void;
  onClose: () => void;
}

function renderFormattedText(text: string): React.ReactNode {
  const parts = text.split(/(\[REF:\s*[A-Z0-9\-]+\]|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (/^\[REF:\s*[A-Z0-9\-]+\]$/.test(part)) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded-sm bg-accent/10 px-1.5 py-0.2 font-mono text-[11px] font-medium text-accent"
        >
          {part}
        </span>
      );
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={idx} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export default function AskCareerDrawer({
  isOpen,
  initialQuery,
  onConsumeInitialQuery,
  onClose,
}: AskCareerDrawerProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<ChatMessage[]>([]);
  messagesRef.current = messages;

  const sendQuery = useCallback(async (rawQuery: string) => {
    const query = rawQuery.trim();
    if (!query) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
    };
    const assistantId = `assistant-${Date.now() + 1}`;
    const assistantPlaceholder: ChatMessage = {
      id: assistantId,
      role: "assistant",
      content: "",
      isStreaming: true,
    };

    const history = messagesRef.current.slice(-4).map((m) => ({
      role: m.role,
      content: m.content,
    }));

    setMessages((prev) => [...prev, userMsg, assistantPlaceholder]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query, history }),
        signal: controller.signal,
      });

      if (!response.ok || !response.body) {
        throw new Error(`HTTP ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";

        for (const rawEvent of events) {
          const line = rawEvent
            .split("\n")
            .find((l) => l.startsWith("data: "));
          if (!line) continue;

          try {
            const payload = JSON.parse(line.slice(6)) as {
              type: "meta" | "delta" | "done";
              text?: string;
              sources?: SourceCitation[];
              latencyMs?: number;
              mode?: "gemini" | "local-fallback";
            };

            if (payload.type === "meta") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        sources: payload.sources,
                        mode: payload.mode,
                      }
                    : m
                )
              );
            } else if (payload.type === "delta" && payload.text) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? { ...m, content: m.content + payload.text }
                    : m
                )
              );
            } else if (payload.type === "done") {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === assistantId
                    ? {
                        ...m,
                        latencyMs: payload.latencyMs,
                        mode: payload.mode ?? m.mode,
                        isStreaming: false,
                      }
                    : m
                )
              );
            }
          } catch {
            // Ignore partial frames
          }
        }
      }
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId
              ? {
                  ...m,
                  content:
                    "Could not reach the assistant right now. Please try again.",
                  isStreaming: false,
                }
              : m
          )
        );
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && initialQuery) {
      const q = initialQuery;
      onConsumeInitialQuery();
      void sendQuery(q);
    }
  }, [isOpen, initialQuery, onConsumeInitialQuery, sendQuery]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    void sendQuery(input);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px]"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Ask AI about Rajesh"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 380, damping: 38 }}
            className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col border-l border-hairline bg-surface shadow-xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-hairline px-5 py-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-accent" />
                <h2 className="font-serif text-xl text-ink">
                  Ask AI about Rajesh
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      abortRef.current?.abort();
                      setMessages([]);
                      setIsLoading(false);
                    }}
                    title="Clear chat"
                    className="cursor-pointer rounded-sm p-1.5 text-muted transition-colors hover:bg-paper hover:text-ink"
                  >
                    <RotateCcw className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close chat"
                  className="cursor-pointer rounded-sm p-1.5 text-muted transition-colors hover:bg-paper hover:text-ink"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted">
                    Ask anything about Rajesh&apos;s projects, experience at
                    Gentrobyte AI Lab and TCS, or technical skills. Answers are
                    grounded directly in his portfolio.
                  </p>
                  <div className="space-y-2 pt-2">
                    {PROFILE.quickPrompts.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendQuery(prompt)}
                        className="block w-full cursor-pointer rounded-sm border border-hairline bg-paper/80 px-3.5 py-2.5 text-left text-sm text-ink transition-colors hover:border-accent hover:bg-paper"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={
                        msg.role === "user"
                          ? "ml-8 rounded-sm bg-ink px-3.5 py-2.5 text-sm text-paper"
                          : "rounded-sm border border-hairline bg-paper/80 p-4 text-sm leading-relaxed text-ink"
                      }
                    >
                      <div className="whitespace-pre-wrap">
                        {msg.role === "assistant"
                          ? renderFormattedText(msg.content)
                          : msg.content}
                        {msg.isStreaming && (
                          <span className="terminal-cursor ml-1" />
                        )}
                      </div>

                      {msg.role === "assistant" &&
                        !msg.isStreaming &&
                        (msg.sources?.length || msg.latencyMs) && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-2.5 font-mono text-[10px] text-muted">
                            <div className="flex flex-wrap gap-1">
                              {msg.sources?.slice(0, 3).map((s) => (
                                <span
                                  key={s.id}
                                  className="rounded-sm bg-accent/10 px-1.5 py-0.5 text-accent"
                                >
                                  {s.refTag}
                                </span>
                              ))}
                            </div>
                            {typeof msg.latencyMs === "number" && (
                              <span>
                                {msg.mode === "gemini" ? "Gemini" : "Local"} ·{" "}
                                {msg.latencyMs}ms
                              </span>
                            )}
                          </div>
                        )}
                    </div>
                  ))}
                  <div ref={bottomRef} />
                </div>
              )}
            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-hairline bg-paper/75 p-4"
            >
              <div className="flex items-center gap-2 rounded-sm border border-hairline bg-surface px-3 py-2 focus-within:border-accent">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isLoading}
                  placeholder="Ask a question..."
                  className="w-full bg-transparent text-sm text-ink placeholder:text-muted/70 focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  aria-label="Send message"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-sm bg-accent text-paper transition-colors hover:bg-ink disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              </div>
            </form>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
