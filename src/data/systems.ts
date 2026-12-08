export interface ProjectItem {
  id: string;
  refCode: string;
  title: string;
  summary: string;
  outcome: string;
  stack: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "hybrid-enterprise-rag",
    refCode: "SYS-01",
    title: "Hybrid RAG Engine",
    summary:
      "Searches 2M+ technical docs by combining Qdrant vector search, BM25 lexical matching, and cross-encoder reranking with verified inline citations.",
    outcome: "+18.1% Recall@5 · Hallucinations reduced to 1.4%",
    stack: ["Python", "Qdrant", "BM25", "Reranker", "FastAPI"],
  },
  {
    id: "langgraph-multi-agent",
    refCode: "SYS-02",
    title: "Multi-Agent Pipeline",
    summary:
      "Runs stateful research workflows using LangGraph state machines, Pydantic AI output validation, and PostgreSQL checkpoints with context pruning.",
    outcome: "99.4% schema adherence · 62% lower token spend",
    stack: ["LangGraph", "Pydantic AI", "PostgreSQL", "Python"],
  },
  {
    id: "mcp-enterprise-gateway",
    refCode: "SYS-03",
    title: "MCP Tool Gateway",
    summary:
      "Connects SQL databases, GitHub, and internal runbooks to AI agents via Model Context Protocol with JWT access control and read-only SQL guards.",
    outcome: "120k+ tool calls · Zero schema-drift errors",
    stack: ["MCP", "FastAPI", "Pydantic", "RBAC", "OpenTelemetry"],
  },
  {
    id: "llm-eval-harness",
    refCode: "SYS-04",
    title: "LLM Eval Harness",
    summary:
      "Automates CI/CD testing for prompts, retrieval accuracy, and binary LLM-as-a-Judge rubrics in GitHub Actions before every deployment.",
    outcome: "91.6% judge agreement · 4.1x faster iteration",
    stack: ["Pytest", "RAGAS", "Langfuse", "GitHub Actions", "Gemini API"],
  },
];
