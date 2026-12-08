export interface KnowledgeChunk {
  id: string; // e.g. "SYS-01", "EXP-GENTROBYTE"
  refTag: string; // e.g. "[REF: SYS-01]"
  title: string;
  category: "PROFILE" | "EXPERIENCE" | "SYSTEM" | "MEMO" | "STACK" | "FAQ";
  tags: string[];
  content: string;
}

export interface RetrievedChunk extends KnowledgeChunk {
  score: number;
}

export const KNOWLEDGE_BASE: KnowledgeChunk[] = [
  {
    id: "PROFILE",
    refTag: "[REF: PROFILE]",
    title: "Rajesh Kanagaraj — Engineer Overview & Focus",
    category: "PROFILE",
    tags: [
      "rajesh",
      "kanagaraj",
      "who",
      "bio",
      "background",
      "overview",
      "summary",
      "generative",
      "ai",
      "ml",
      "engineer",
      "role",
      "location",
      "available",
      "hiring",
    ],
    content:
      "Rajesh Kanagaraj is a Generative AI & ML Engineer based in Bengaluru, India (open to global remote and hybrid roles). He specializes in building production Retrieval-Augmented Generation (RAG) systems, autonomous multi-agent pipelines using LangGraph and Pydantic AI, Model Context Protocol (MCP) enterprise gateways, and CI/CD LLM evaluation harnesses. His engineering philosophy prioritizes measurable reliability, strict latency/cost budgets, and deterministic software contracts over fragile prompt demos.",
  },
  {
    id: "EXP-GENTROBYTE",
    refTag: "[REF: EXP-GENTROBYTE]",
    title: "Experience — Gentrobyte AI Lab (October 2025 – Present)",
    category: "EXPERIENCE",
    tags: [
      "gentrobyte",
      "ai lab",
      "current",
      "experience",
      "work",
      "career",
      "rag",
      "langgraph",
      "mcp",
      "pydantic",
      "eval",
      "faithfulness",
      "tokens",
    ],
    content:
      "At Gentrobyte AI Lab (October 2025 – Present), Rajesh serves as Generative AI & ML Engineer leading architecture for applied AI systems: (1) Built a hybrid dense + BM25 RAG engine with Reciprocal Rank Fusion and cross-encoder reranking over 2M+ technical documents achieving 94.2% faithfulness and 380ms p50 retrieval latency; (2) Engineered stateful LangGraph multi-agent research workflows with Pydantic AI structured outputs and state pruning, cutting token spend by 62% and lifting task completion to 88.4%; (3) Architected a federated Model Context Protocol (MCP) gateway across 11 internal servers with RBAC scoping, 14ms median proxy overhead, and zero schema-drift failures across 120k+ tool calls; (4) Built a CI/CD evaluation regression harness gating every PR.",
  },
  {
    id: "EXP-TCS",
    refTag: "[REF: EXP-TCS]",
    title: "Experience — Tata Consultancy Services / TCS (March 2024 – September 2025)",
    category: "EXPERIENCE",
    tags: [
      "tcs",
      "tata",
      "consultancy",
      "previous",
      "experience",
      "career",
      "nlp",
      "onnx",
      "pytorch",
      "kubernetes",
      "etl",
      "enterprise",
      "sla",
    ],
    content:
      "At Tata Consultancy Services (TCS, March 2024 – September 2025), Rajesh worked as a Machine Learning & Systems Engineer building enterprise NLP extraction pipelines and distributed ML infrastructure for regulated financial and operations workloads. Key results: 3.4x throughput gain via ONNX quantization and batched GPU inference (cutting document latency from 1.2s to 340ms), 99.95% service SLA across Python/PostgreSQL/Kubernetes feature pipelines with automated drift detection, and internal dense-embedding semantic search assistants that sped up engineering triage by 40%.",
  },
  {
    id: "SYS-01",
    refTag: "[REF: SYS-01]",
    title: "System 01 — Grounded Hybrid RAG & Citation Engine",
    category: "SYSTEM",
    tags: [
      "rag",
      "retrieval",
      "hybrid",
      "bm25",
      "dense",
      "qdrant",
      "rrf",
      "rerank",
      "reranker",
      "chunking",
      "citation",
      "hallucination",
      "faithfulness",
      "latency",
    ],
    content:
      "SYS-01 is a production hybrid RAG engine serving 2M+ specs, PDFs, and runbooks. It combines layout-aware contextual chunking (35-token situating headers), parallel Qdrant int8 dense vector search (65ms) and BM25 lexical search (28ms), Reciprocal Rank Fusion (k=60), and a cross-encoder reranker (top-30 to top-6). Results: 94.2% faithfulness (+22.4% vs. baseline), 91.8% Recall@5 (+18.1%), 380ms p50 retrieval latency, and 1.4% hallucination rate (down from 14.8%) enforced via a 0.35 abstention threshold and inline [REF] citation checks.",
  },
  {
    id: "SYS-02",
    refTag: "[REF: SYS-02]",
    title: "System 02 — Stateful Multi-Agent Synthesis Graph (LangGraph + Pydantic AI)",
    category: "SYSTEM",
    tags: [
      "agent",
      "agents",
      "multi-agent",
      "langgraph",
      "pydantic",
      "pydantic ai",
      "react",
      "state",
      "pruning",
      "checkpoint",
      "hitl",
      "tokens",
      "cost",
      "orchestration",
    ],
    content:
      "SYS-02 replaces brittle open-ended ReAct loops with an explicit LangGraph cyclic state machine paired with Pydantic AI typed output contracts. Architecture includes a Structured Task Planner (max 4 sub-tasks), parallel Send() sandboxed workers, a State Reducer that keeps raw JSON artifacts in PostgreSQL checkpoints while compacting active prompt memory, and a Rubric Critic capped at 2 retries (6 total hops) with HITL escalation. Outcomes: 88.4% end-to-end task completion (+31% over ReAct), 62% token reduction, and 99.4% schema adherence.",
  },
  {
    id: "SYS-03",
    refTag: "[REF: SYS-03]",
    title: "System 03 — Unified Model Context Protocol (MCP) Gateway",
    category: "SYSTEM",
    tags: [
      "mcp",
      "model context protocol",
      "gateway",
      "tools",
      "rbac",
      "security",
      "sql",
      "github",
      "opentelemetry",
      "audit",
      "schema",
    ],
    content:
      "SYS-03 is a federated Model Context Protocol (MCP) broker connecting 11 internal servers (read-only SQL warehouse views, GitHub, incident runbooks, telemetry) to IDE and LangGraph clients. It enforces per-caller JWT capability scopes, Pydantic v2 argument validation, SQL AST read-only verification with automatic LIMIT injection, response token budgets, and 100% async OpenTelemetry audit logging. Measured performance: 14ms median gateway overhead and 0 schema-drift tool failures across 120,000+ production invocations.",
  },
  {
    id: "SYS-04",
    refTag: "[REF: SYS-04]",
    title: "System 04 — Automated CI/CD LLM Evaluation & Regression Harness",
    category: "SYSTEM",
    tags: [
      "eval",
      "evals",
      "evaluation",
      "testing",
      "ci/cd",
      "regression",
      "ragas",
      "judge",
      "hallucination",
      "quality",
      "benchmark",
      "pytest",
      "langfuse",
    ],
    content:
      "SYS-04 prevents prompt and retrieval regressions via a three-tier CI/CD evaluation pyramid across 450+ golden production traces: Tier 1 deterministic Pytest assertions (schemas, valid citations, latency/token budgets in <3s), Tier 2 isolated retrieval benchmarks (Recall@5, MRR, NDCG across prose, code, and tables), and Tier 3 calibrated binary pass/fail LLM-as-a-Judge rubrics (achieving 91.6% Cohen's kappa agreement with human SMEs vs. 71% on 1-5 Likert scales). Delivered 4.1x faster iteration velocity and 84% fewer post-deploy regressions.",
  },
  {
    id: "STACK",
    refTag: "[REF: STACK]",
    title: "Core Technical Stack & Engineering Tooling",
    category: "STACK",
    tags: [
      "stack",
      "skills",
      "technologies",
      "python",
      "typescript",
      "fastapi",
      "nextjs",
      "qdrant",
      "pgvector",
      "docker",
      "kubernetes",
      "gemini",
      "pytorch",
      "onnx",
      "langfuse",
    ],
    content:
      "Primary AI/ML stack: LangGraph, Pydantic AI, Model Context Protocol (MCP), Hybrid RAG (Qdrant, pgvector, BM25, BGE/Cohere cross-encoder rerankers), Gemini / Claude / OpenAI APIs, RAGAS, custom Pytest eval suites, PyTorch, and ONNX Runtime. Backend & infrastructure stack: Python (FastAPI, AsyncIO, SSE streaming), TypeScript / Next.js, PostgreSQL, Docker, Kubernetes, AWS, GitHub Actions, OpenTelemetry, and Langfuse.",
  },
  {
    id: "MEMO-001",
    refTag: "[REF: MEMO-001]",
    title: "Lab Note MEMO-001 — Contextual Hybrid Retrieval",
    category: "MEMO",
    tags: ["memo", "blog", "writing", "chunking", "contextual", "rrf", "ablation", "rag"],
    content:
      "In MEMO-001, Rajesh documents an ablation study on 2M+ technical chunks showing that 64% of RAG failures stem from missing-context retrieval misses rather than generation errors. Prepending 35-token document-situating headers lifted Recall@5 from 73.7% to 85.0%, hybrid BM25 + RRF reached 88.9%, and adding a capped top-30 cross-encoder reranker achieved 91.8% Recall@5 and 94.2% faithfulness at 380ms p50 latency.",
  },
  {
    id: "MEMO-002",
    refTag: "[REF: MEMO-002]",
    title: "Lab Note MEMO-002 — Deterministic Guardrails for LangGraph & Pydantic AI",
    category: "MEMO",
    tags: ["memo", "langgraph", "pydantic", "guardrails", "retry", "state", "pruning"],
    content:
      "In MEMO-002, Rajesh details why unconstrained ReAct loops degrade in production and demonstrates pairing LangGraph finite-state graphs with Pydantic AI typed output validators and field-level retry repair, separating raw checkpoint storage from compact active state to save 62% on tokens.",
  },
  {
    id: "MEMO-003",
    refTag: "[REF: MEMO-003]",
    title: "Lab Note MEMO-003 — Enterprise MCP Capability Boundaries",
    category: "MEMO",
    tags: ["memo", "mcp", "security", "rbac", "protocol", "governance", "tool"],
    content:
      "In MEMO-003, Rajesh outlines enterprise MCP production patterns: JWT scope-based tool projection, Pydantic argument validation, SQL AST read-only enforcement, tool-description linting (which cut tool mis-invocations by 71%), and response token budgets.",
  },
  {
    id: "MEMO-004",
    refTag: "[REF: MEMO-004]",
    title: "Lab Note MEMO-004 — Evals Before Prompts",
    category: "MEMO",
    tags: ["memo", "evals", "binary", "rubric", "judge", "regression", "ci"],
    content:
      "In MEMO-004, Rajesh explains the three-tier evaluation pyramid and why binary pass/fail rubrics outperform 1-5 Likert scales (improving judge-human agreement from 71% to 91.6%), emphasizing promoting real production failures into versioned golden fixtures.",
  },
  {
    id: "FAQ-AVAILABILITY",
    refTag: "[REF: FAQ-AVAILABILITY]",
    title: "Availability, Collaboration & Contact",
    category: "FAQ",
    tags: [
      "hire",
      "hiring",
      "contact",
      "email",
      "linkedin",
      "github",
      "availability",
      "remote",
      "consulting",
      "advisory",
      "interview",
      "salary",
      "relocate",
    ],
    content:
      "Rajesh Kanagaraj is currently open to Senior / Staff Generative AI & ML Engineer roles (full-time remote globally or hybrid in Bengaluru) as well as targeted production AI architecture advisory (RAG audits, LangGraph/Pydantic AI migration, MCP gateways, and eval harness design). Reach him via email at rajesshu05@gmail.com, LinkedIn at https://linkedin.com/in/krajesh-ai, or GitHub at https://github.com/rajesshu05-code/GenAI.",
  },
];

const STOP_WORDS = new Set([
  "the",
  "is",
  "a",
  "an",
  "of",
  "to",
  "in",
  "for",
  "on",
  "at",
  "by",
  "with",
  "and",
  "or",
  "about",
  "how",
  "what",
  "does",
  "do",
  "did",
  "can",
  "has",
  "have",
  "his",
  "him",
  "me",
  "my",
  "tell",
  "walk",
  "through",
  "explain",
  "are",
  "was",
  "were",
  "be",
  "from",
  "that",
  "this",
  "it",
  "as",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\-\+\/ ]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token));
}

/**
 * Lightweight zero-dependency hybrid keyword + semantic-tag retriever.
 * Scores each chunk using exact tag matches, substring tag boosts, and content term overlap.
 */
export function retrieveRelevantChunks(query: string, topK = 4): RetrievedChunk[] {
  const tokens = tokenize(query);
  const lowerQuery = query.toLowerCase();

  const scored: RetrievedChunk[] = KNOWLEDGE_BASE.map((chunk) => {
    let score = 0;
    const contentLower = chunk.content.toLowerCase();
    const titleLower = chunk.title.toLowerCase();

    // Phrase-level tag matches (e.g., "pydantic ai", "model context protocol", "ai lab")
    for (const tag of chunk.tags) {
      if (tag.includes(" ") && lowerQuery.includes(tag)) {
        score += 5.5;
      }
    }

    for (const token of tokens) {
      // Exact tag match
      if (chunk.tags.some((t) => t === token)) {
        score += 3.5;
      } else if (chunk.tags.some((t) => t.includes(token) || token.includes(t))) {
        score += 1.8;
      }

      // Title match
      if (titleLower.includes(token)) {
        score += 2.2;
      }

      // Content frequency (capped to prevent long-doc bias)
      const occurrences = contentLower.split(token).length - 1;
      if (occurrences > 0) {
        score += Math.min(occurrences, 3) * 0.9;
      }
    }

    // Small prior boost for core profile & primary experience when query is broad
    if (tokens.length <= 2 && (chunk.id === "PROFILE" || chunk.id === "EXP-GENTROBYTE")) {
      score += 0.6;
    }

    return { ...chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const positive = scored.filter((c) => c.score > 0).slice(0, topK);
  if (positive.length >= 2) {
    return positive;
  }

  // Fallback to canonical overview set for very generic greetings
  const defaults = ["PROFILE", "EXP-GENTROBYTE", "SYS-01", "STACK"];
  return KNOWLEDGE_BASE.filter((c) => defaults.includes(c.id)).map((c) => ({
    ...c,
    score: 1.0,
  }));
}

/**
 * Deterministic grounded synthesis used when GEMINI_API_KEY is not configured.
 * Produces crisp editorial prose grounded exclusively in the retrieved chunks with [REF: ...] tags.
 */
export function buildDeterministicGroundedResponse(
  query: string,
  chunks: RetrievedChunk[]
): string {
  const lower = query.toLowerCase();
  const top = chunks.slice(0, 4);

  const lines: string[] = [];

  if (lower.includes("hallucinat") || lower.includes("eval") || lower.includes("test") || lower.includes("faithfulness")) {
    lines.push(
      `Rajesh treats hallucination mitigation as an engineering measurement problem across both retrieval and CI/CD verification:`
    );
  } else if (lower.includes("gentrobyte") || lower.includes("tcs") || lower.includes("experience") || lower.includes("career")) {
    lines.push(
      `Here is the grounded summary of Rajesh Kanagaraj's production career trajectory across Gentrobyte AI Lab and TCS:`
    );
  } else if (lower.includes("mcp") || lower.includes("pydantic") || lower.includes("langgraph") || lower.includes("agent")) {
    lines.push(
      `Rajesh builds agentic systems around explicit state graphs, strict Pydantic contracts, and capability-scoped MCP servers:`
    );
  } else if (lower.includes("hire") || lower.includes("available") || lower.includes("contact") || lower.includes("role")) {
    lines.push(`Availability and engagement details for Rajesh Kanagaraj:`);
  } else {
    lines.push(
      `Based on Rajesh Kanagaraj's technical monograph and production systems ledger:`
    );
  }

  lines.push("");

  for (const chunk of top) {
    lines.push(`• **${chunk.title}** ${chunk.refTag}`);
    lines.push(`  ${chunk.content}`);
    lines.push("");
  }

  lines.push(
    `_Grounding note: Synthesized locally from ${top.length} retrieved knowledge chunks (${top
      .map((c) => c.refTag)
      .join(", ")}). Set \`GEMINI_API_KEY\` in \`.env.local\` to switch seamlessly to live Gemini 4 Hydrogen streaming._`
  );

  return lines.join("\n");
}
