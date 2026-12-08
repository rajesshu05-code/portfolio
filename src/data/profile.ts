export interface ExperienceEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: "Rajesh Kanagaraj",
  monogram: "RK",
  role: "Generative AI & ML Engineer",
  headline: "Building reliable RAG systems, AI agents, and MCP tools.",
  bio: "I'm a Generative AI & ML Engineer focused on turning LLMs into dependable production software—combining hybrid retrieval, LangGraph workflows, Pydantic AI, and Model Context Protocol (MCP).",
  location: "Bengaluru, India · Open to Remote",
  availability: "Open to AI / ML Engineering roles",
  links: {
    email: "rajesshu05@gmail.com",
    github: "https://github.com/rajesshu05-code/GenAI",
    linkedin: "https://linkedin.com/in/krajesh-ai",
  },
  quickPrompts: [
    "What is Rajesh's experience with RAG and LangGraph?",
    "Tell me about his work at Gentrobyte AI Lab and TCS",
    "What tools and frameworks does he use?",
  ],
} as const;

export const EXPERIENCE_LEDGER: ExperienceEntry[] = [
  {
    id: "gentrobyte-ai-lab",
    period: "October 2025 — Present",
    role: "Generative AI & ML Engineer",
    organization: "Gentrobyte AI Lab",
    location: "Bengaluru, IN",
    summary:
      "Designing and shipping production RAG pipelines, multi-agent workflows, and MCP tool integrations.",
    highlights: [
      "Built a hybrid search (vector + BM25) and reranking RAG engine achieving 94.2% citation faithfulness at 380ms p50 retrieval latency.",
      "Engineered stateful LangGraph + Pydantic AI agent workflows with context pruning, reducing token usage by 62%.",
      "Created a secure Model Context Protocol (MCP) gateway connecting 11 internal data sources with zero schema-drift errors.",
    ],
    stack: ["LangGraph", "Pydantic AI", "MCP", "Qdrant", "Python", "FastAPI"],
  },
  {
    id: "tcs",
    period: "March 2024 — September 2025",
    role: "Machine Learning & Systems Engineer",
    organization: "Tata Consultancy Services (TCS)",
    location: "Bengaluru, IN",
    summary:
      "Built enterprise NLP pipelines, ML services, and data platforms for regulated workloads.",
    highlights: [
      "Improved transformer document-extraction throughput by 3.4x using ONNX quantization and batched inference.",
      "Maintained 99.95% SLA across Python, PostgreSQL, and Kubernetes ML feature pipelines.",
      "Built internal semantic search assistants that cut engineering support triage time by 40%.",
    ],
    stack: ["Python", "PyTorch", "ONNX", "PostgreSQL", "Docker", "Kubernetes"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Agents & Orchestration",
    items: ["LangGraph", "Pydantic AI", "Model Context Protocol (MCP)", "Function Calling"],
  },
  {
    label: "RAG & Retrieval",
    items: ["Hybrid Search (Dense + BM25)", "Qdrant / pgvector", "Cross-Encoder Reranking", "Contextual Chunking"],
  },
  {
    label: "Models & Evals",
    items: ["Gemini / Claude / OpenAI APIs", "RAGAS & Pytest Evals", "PyTorch & ONNX", "Langfuse"],
  },
  {
    label: "Backend & Infra",
    items: ["Python & FastAPI", "TypeScript & Next.js", "PostgreSQL", "Docker & Kubernetes"],
  },
];
