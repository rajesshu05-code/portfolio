"use client";

import React, { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import FloatingCard from "./FloatingCard";
import { useTheme } from "./ThemeContext";

type MetricMode = "cosine" | "euclidean";
type ClusterKey = "agents" | "rag" | "systems";

interface DomainVector {
  id: string;
  label: string;
  cluster: ClusterKey;
  x: number;
  y: number;
  labelDx?: number;
  labelDy?: number;
  driftX: number;
  driftY: number;
  driftDuration: number;
  driftDelay: number;
}

const DOMAIN_VECTORS: DomainVector[] = [
  // Cluster 1: Agents & Orchestration (Quadrant I)
  { id: "langgraph", label: "LangGraph", cluster: "agents", x: 0.78, y: 0.74, labelDy: -12, driftX: 2.4, driftY: -2.6, driftDuration: 6.2, driftDelay: 0.0 },
  { id: "pydantic-ai", label: "Pydantic AI", cluster: "agents", x: 0.46, y: 0.42, labelDy: -12, driftX: -2.2, driftY: 2.4, driftDuration: 5.8, driftDelay: 0.6 },
  { id: "mcp-gateway", label: "MCP Gateway", cluster: "agents", x: 0.84, y: 0.24, labelDy: 16, driftX: 2.1, driftY: 2.5, driftDuration: 6.8, driftDelay: 1.1 },
  { id: "tool-calling", label: "Tool Calling", cluster: "agents", x: 0.34, y: 0.82, labelDy: -12, driftX: -2.5, driftY: -2.0, driftDuration: 6.4, driftDelay: 0.3 },
  { id: "agent-pipeline", label: "Agent Pipeline", cluster: "agents", x: 0.64, y: 0.52, labelDy: 16, driftX: 2.0, driftY: -2.4, driftDuration: 5.5, driftDelay: 1.4 },

  // Cluster 2: RAG & Retrieval (Quadrant II)
  { id: "hybrid-rag", label: "Hybrid RAG", cluster: "rag", x: -0.74, y: 0.68, labelDy: -12, driftX: -2.6, driftY: -2.2, driftDuration: 6.6, driftDelay: 0.4 },
  { id: "qdrant", label: "Qdrant", cluster: "rag", x: -0.46, y: 0.82, labelDy: -12, driftX: 2.3, driftY: -2.5, driftDuration: 5.9, driftDelay: 0.9 },
  { id: "bm25-rrf", label: "BM25 + RRF", cluster: "rag", x: -0.84, y: 0.30, labelDy: 16, driftX: -2.0, driftY: 2.6, driftDuration: 7.0, driftDelay: 0.2 },
  { id: "reranking", label: "Reranking", cluster: "rag", x: -0.42, y: 0.40, labelDy: -12, driftX: 2.4, driftY: 2.0, driftDuration: 6.1, driftDelay: 1.3 },
  { id: "ragas-evals", label: "RAGAS Evals", cluster: "rag", x: -0.64, y: 0.12, labelDy: 16, driftX: -2.3, driftY: -2.4, driftDuration: 5.7, driftDelay: 0.7 },

  // Cluster 3: Systems & Infra (Lower Half)
  { id: "fastapi", label: "FastAPI", cluster: "systems", x: -0.26, y: -0.54, labelDy: -12, driftX: 2.2, driftY: -2.3, driftDuration: 6.3, driftDelay: 0.5 },
  { id: "postgresql", label: "PostgreSQL", cluster: "systems", x: -0.58, y: -0.74, labelDy: 16, driftX: -2.5, driftY: 2.1, driftDuration: 6.9, driftDelay: 1.0 },
  { id: "docker-k8s", label: "Docker / K8s", cluster: "systems", x: 0.24, y: -0.76, labelDy: 16, driftX: 2.5, driftY: 2.2, driftDuration: 5.6, driftDelay: 0.8 },
  { id: "pytorch-onnx", label: "PyTorch / ONNX", cluster: "systems", x: 0.62, y: -0.48, labelDy: 16, driftX: -2.1, driftY: -2.6, driftDuration: 6.5, driftDelay: 1.2 },
];

const VIEW_W = 620;
const VIEW_H = 440;
const HALF = 180;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2;
const LEFT = CX - HALF;
const RIGHT = CX + HALF;
const TOP = CY - HALF;
const BOTTOM = CY + HALF;
const TICKS = [-1.0, -0.5, 0.0, 0.5, 1.0];

function toSvgX(x: number): number {
  return CX + x * HALF;
}

function toSvgY(y: number): number {
  return CY - y * HALF;
}

function clampCoord(v: number): number {
  return Math.max(-0.98, Math.min(0.98, v));
}

function formatSigned(v: number): string {
  const fixed = v.toFixed(2);
  return v >= 0 ? `+${fixed}` : fixed;
}

function computeCosine(ax: number, ay: number, bx: number, by: number): number {
  const magA = Math.hypot(ax, ay);
  const magB = Math.hypot(bx, by);
  if (magA < 1e-6 || magB < 1e-6) return 0;
  return (ax * bx + ay * by) / (magA * magB);
}

function computeEuclidean(ax: number, ay: number, bx: number, by: number): number {
  return Math.hypot(ax - bx, ay - by);
}

function buildAngleArcPath(
  qAngle: number,
  tAngle: number,
  radius: number
): string | null {
  let diff = tAngle - qAngle;
  while (diff > Math.PI) diff -= 2 * Math.PI;
  while (diff < -Math.PI) diff += 2 * Math.PI;
  if (Math.abs(diff) < 0.03) return null;

  const x1 = CX + Math.cos(qAngle) * radius;
  const y1 = CY + Math.sin(qAngle) * radius;
  const x2 = CX + Math.cos(qAngle + diff) * radius;
  const y2 = CY + Math.sin(qAngle + diff) * radius;
  const sweep = diff > 0 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 0 ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

export default function VectorGeometry() {
  const { theme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const [metric, setMetric] = useState<MetricMode>("cosine");
  const [query, setQuery] = useState<{ x: number; y: number }>({
    x: 0.30,
    y: 0.24,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [hoveredNodeId, setHoveredNodeId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const clusters: Record<
    ClusterKey,
    { label: string; dotFill: string; dotStroke: string }
  > = useMemo(
    () => ({
      agents: {
        label: "Agents & Orchestration",
        dotFill: theme.ink,
        dotStroke: theme.ink,
      },
      rag: {
        label: "RAG & Retrieval",
        dotFill: theme.accent2,
        dotStroke: theme.accent2,
      },
      systems: {
        label: "Systems & Infra",
        dotFill: theme.svgCanvas,
        dotStroke: theme.muted,
      },
    }),
    [theme]
  );

  const rankedNeighbors = useMemo(() => {
    const scored = DOMAIN_VECTORS.map((vec) => {
      const cosine = computeCosine(query.x, query.y, vec.x, vec.y);
      const euclidean = computeEuclidean(query.x, query.y, vec.x, vec.y);
      return {
        ...vec,
        cosine,
        euclidean,
        score: metric === "cosine" ? cosine : euclidean,
      };
    });

    scored.sort((a, b) =>
      metric === "cosine" ? b.cosine - a.cosine : a.euclidean - b.euclidean
    );

    return scored;
  }, [query.x, query.y, metric]);

  const scoredMap = useMemo(
    () => new Map(rankedNeighbors.map((n, idx) => [n.id, { ...n, rank: idx + 1 }])),
    [rankedNeighbors]
  );

  const top3 = rankedNeighbors.slice(0, 3);
  const top3Map = new Map(top3.map((n, idx) => [n.id, { ...n, rank: idx + 1 }]));
  const top1 = top3[0];
  const euclideanRadiusPx = top3[2] ? top3[2].euclidean * HALF : 0;

  const qSvgX = toSvgX(query.x);
  const qSvgY = toSvgY(query.y);

  const angleArcPath = useMemo(() => {
    if (metric !== "cosine" || !top1) return null;
    if (Math.hypot(query.x, query.y) < 0.05) return null;
    const qAngle = Math.atan2(qSvgY - CY, qSvgX - CX);
    const tAngle = Math.atan2(toSvgY(top1.y) - CY, toSvgX(top1.x) - CX);
    return buildAngleArcPath(qAngle, tAngle, 34);
  }, [metric, top1, query.x, query.y, qSvgX, qSvgY]);

  const hoveredNode = hoveredNodeId ? scoredMap.get(hoveredNodeId) ?? null : null;

  const updateQueryFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const ctm = svg.getScreenCTM();
    if (!ctm) return;
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const svgPt = pt.matrixTransform(ctm.inverse());

    const normX = clampCoord((svgPt.x - CX) / HALF);
    const normY = clampCoord((CY - svgPt.y) / HALF);
    setQuery({
      x: Number(normX.toFixed(2)),
      y: Number(normY.toFixed(2)),
    });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setHoveredNodeId(null);
    updateQueryFromPointer(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    updateQueryFromPointer(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (isDragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setIsDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<SVGSVGElement>) => {
    const step = 0.05;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setQuery((q) => ({ ...q, x: Number(clampCoord(q.x + step).toFixed(2)) }));
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setQuery((q) => ({ ...q, x: Number(clampCoord(q.x - step).toFixed(2)) }));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setQuery((q) => ({ ...q, y: Number(clampCoord(q.y + step).toFixed(2)) }));
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setQuery((q) => ({ ...q, y: Number(clampCoord(q.y - step).toFixed(2)) }));
    }
  };

  const springLinkTransition = prefersReducedMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 360, damping: 30 };

  return (
    <section
      id="vector-space"
      className="border-b border-hairline bg-transparent py-16 sm:py-20"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-6">
        {/* Section Header + Metric Toggle */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent2">
              Interactive Retrieval Intuition
            </p>
            <h2 className="mt-1.5 font-serif text-4xl tracking-tight text-ink">
              Vector Geometry
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Drag or click anywhere on the 2D plane to move the query vector,
              hover any node to inspect its live score, and compare Cosine vs.
              Euclidean retrieval geometry.
            </p>
          </div>

          {/* Clean Pill Toggle */}
          <div
            role="group"
            aria-label="Distance metric"
            className="inline-flex self-start rounded-full border border-hairline bg-surface p-1 font-mono text-xs shadow-xs sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setMetric("cosine")}
              aria-pressed={metric === "cosine"}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                metric === "cosine"
                  ? "bg-accent font-medium text-paper"
                  : "text-muted hover:text-ink"
              }`}
            >
              Cosine Similarity
            </button>
            <button
              type="button"
              onClick={() => setMetric("euclidean")}
              aria-pressed={metric === "euclidean"}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 transition-colors ${
                metric === "euclidean"
                  ? "bg-accent font-medium text-paper"
                  : "text-muted hover:text-ink"
              }`}
            >
              Euclidean (L2)
            </button>
          </div>
        </div>

        {/* Floating Visualizer Container */}
        <FloatingCard
          maxTilt={2.2}
          enableTilt={!isDragging}
          className="overflow-hidden"
        >
          {/* Cluster Legend Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-paper/75 px-4 py-2.5 font-mono text-[11px] text-muted">
            <div className="flex flex-wrap items-center gap-4">
              {(Object.keys(clusters) as ClusterKey[]).map((key) => (
                <span key={key} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2.5 w-2.5 rounded-full border"
                    style={{
                      backgroundColor: clusters[key].dotFill,
                      borderColor: clusters[key].dotStroke,
                    }}
                  />
                  <span>{clusters[key].label}</span>
                </span>
              ))}
            </div>
            <span className="inline-flex items-center gap-1.5 text-accent">
              <span className="h-2.5 w-2.5 rounded-full bg-accent" />
              <span>Drag Query · Hover Nodes</span>
            </span>
          </div>

          {/* Interactive 2D Coordinate Plane */}
          <div className="relative select-none bg-surface px-2 py-3 sm:px-4 sm:py-4">
            <div className="relative mx-auto w-full max-w-[660px]">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                role="application"
                tabIndex={0}
                aria-label="Interactive 2D vector space coordinate plane. Click, drag, or use arrow keys to move the query vector."
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className={`block h-auto w-full touch-none focus:outline-none ${
                  isDragging ? "cursor-grabbing" : "cursor-crosshair"
                }`}
              >
                {/* Plot Outer Frame */}
                <rect
                  x={LEFT}
                  y={TOP}
                  width={HALF * 2}
                  height={HALF * 2}
                  fill={theme.svgCanvas}
                  stroke={theme.hairline}
                  strokeWidth="1"
                />

                {/* Subtle 1px Gridlines & Tick Labels */}
                {TICKS.map((t) => {
                  const gx = toSvgX(t);
                  const gy = toSvgY(t);
                  const isAxis = t === 0;
                  const tickStr =
                    t === 0 ? "0.0" : t > 0 ? `+${t.toFixed(1)}` : t.toFixed(1);

                  return (
                    <g key={t}>
                      <line
                        x1={gx}
                        y1={TOP}
                        x2={gx}
                        y2={BOTTOM}
                        stroke={isAxis ? theme.svgAxis : theme.svgGrid}
                        strokeWidth={isAxis ? "1.2" : "0.75"}
                        strokeDasharray={isAxis ? undefined : "2 3"}
                      />
                      <line
                        x1={LEFT}
                        y1={gy}
                        x2={RIGHT}
                        y2={gy}
                        stroke={isAxis ? theme.svgAxis : theme.svgGrid}
                        strokeWidth={isAxis ? "1.2" : "0.75"}
                        strokeDasharray={isAxis ? undefined : "2 3"}
                      />
                      <text
                        x={gx}
                        y={BOTTOM + 18}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                        fill={theme.muted}
                      >
                        {tickStr}
                      </text>
                      <text
                        x={LEFT - 10}
                        y={gy + 3.5}
                        textAnchor="end"
                        fontSize="10"
                        fontFamily="var(--font-jetbrains-mono), monospace"
                        fill={theme.muted}
                      >
                        {tickStr}
                      </text>
                    </g>
                  );
                })}

                <defs>
                  <clipPath id="vector-plane-clip">
                    <rect
                      x={LEFT}
                      y={TOP}
                      width={HALF * 2}
                      height={HALF * 2}
                    />
                  </clipPath>
                </defs>

                <g clipPath="url(#vector-plane-clip)">
                  {/* Euclidean L2 Neighborhood Radius Circle */}
                  {metric === "euclidean" && euclideanRadiusPx > 0 && (
                    <motion.circle
                      cx={qSvgX}
                      cy={qSvgY}
                      r={euclideanRadiusPx}
                      fill={theme.accent}
                      fillOpacity={0.08}
                      stroke={theme.accent}
                      strokeOpacity={0.6}
                      strokeWidth="1.25"
                      strokeDasharray="5 4"
                      initial={false}
                      animate={{
                        cx: qSvgX,
                        cy: qSvgY,
                        r: euclideanRadiusPx,
                      }}
                      transition={springLinkTransition}
                    />
                  )}

                  {/* Cosine Origin Rays + Top-1 Angle Arc */}
                  {metric === "cosine" && (
                    <g>
                      {top3.map((n) => (
                        <motion.line
                          key={`ray-${n.id}`}
                          x1={CX}
                          y1={CY}
                          x2={toSvgX(n.x)}
                          y2={toSvgY(n.y)}
                          stroke={theme.accent2}
                          strokeOpacity={0.35}
                          strokeWidth="1.1"
                          initial={false}
                          animate={{
                            x2: toSvgX(n.x),
                            y2: toSvgY(n.y),
                          }}
                          transition={springLinkTransition}
                        />
                      ))}
                      <motion.line
                        x1={CX}
                        y1={CY}
                        x2={qSvgX}
                        y2={qSvgY}
                        stroke={theme.accent}
                        strokeOpacity={0.92}
                        strokeWidth="1.6"
                        initial={false}
                        animate={{ x2: qSvgX, y2: qSvgY }}
                        transition={springLinkTransition}
                      />
                      {angleArcPath && (
                        <path
                          d={angleArcPath}
                          fill="none"
                          stroke={theme.accent2}
                          strokeWidth="1.6"
                        />
                      )}
                    </g>
                  )}

                  {/* Spring-Interpolated Dashed Top-3 Neighbor Lines */}
                  {top3.map((n, idx) => (
                    <motion.line
                      key={`link-${n.id}`}
                      x1={qSvgX}
                      y1={qSvgY}
                      x2={toSvgX(n.x)}
                      y2={toSvgY(n.y)}
                      stroke={idx === 0 ? theme.accent : theme.accent2}
                      strokeOpacity={idx === 0 ? 0.95 : 0.65}
                      strokeWidth={idx === 0 ? "1.7" : "1.15"}
                      strokeDasharray="4 4"
                      initial={false}
                      animate={{
                        x1: qSvgX,
                        y1: qSvgY,
                        x2: toSvgX(n.x),
                        y2: toSvgY(n.y),
                      }}
                      transition={springLinkTransition}
                    />
                  ))}
                </g>

                {/* Origin Marker */}
                <circle cx={CX} cy={CY} r="2.5" fill={theme.muted} />

                {/* Weightless Floating Domain Vector Nodes */}
                {DOMAIN_VECTORS.map((vec) => {
                  const vx = toSvgX(vec.x);
                  const vy = toSvgY(vec.y);
                  const match = top3Map.get(vec.id);
                  const isMatched = Boolean(match);
                  const isTop1 = match?.rank === 1;
                  const isHovered = hoveredNodeId === vec.id;
                  const clusterStyle = clusters[vec.cluster];
                  const dy = vec.labelDy ?? -12;
                  const scoreText = match
                    ? metric === "cosine"
                      ? `cos θ = ${match.cosine.toFixed(2)}`
                      : `L2 = ${match.euclidean.toFixed(2)}`
                    : null;

                  return (
                    <motion.g
                      key={vec.id}
                      initial={false}
                      animate={
                        prefersReducedMotion
                          ? { x: 0, y: 0 }
                          : {
                              x: [0, vec.driftX, -vec.driftX * 0.65, 0],
                              y: [0, vec.driftY, -vec.driftY * 0.65, 0],
                            }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : {
                              duration: vec.driftDuration,
                              delay: vec.driftDelay,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                      }
                    >
                      {/* Pulsing Halo Around Top-1 Match */}
                      {isTop1 && (
                        <motion.circle
                          cx={vx}
                          cy={vy}
                          r={11}
                          fill={theme.accent}
                          fillOpacity={0.22}
                          stroke={theme.accent}
                          strokeWidth="1.2"
                          style={{
                            transformBox: "fill-box",
                            transformOrigin: "center",
                          }}
                          animate={
                            prefersReducedMotion
                              ? { scale: 1, opacity: 0.28 }
                              : {
                                  scale: [1, 1.65, 1],
                                  opacity: [0.45, 0.08, 0.45],
                                }
                          }
                          transition={
                            prefersReducedMotion
                              ? { duration: 0 }
                              : {
                                  duration: 2.2,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                                }
                          }
                          className="pointer-events-none"
                        />
                      )}

                      {/* Matched / Hovered Ring */}
                      {(isMatched || isHovered) && (
                        <circle
                          cx={vx}
                          cy={vy}
                          r={isTop1 || isHovered ? 9.5 : 8}
                          fill={isTop1 ? theme.accent : theme.accent2}
                          fillOpacity={isTop1 || isHovered ? 0.18 : 0.12}
                          stroke={isTop1 ? theme.accent : theme.accent2}
                          strokeOpacity={0.75}
                          strokeWidth="1"
                          className="pointer-events-none"
                        />
                      )}

                      {/* Core Node Dot */}
                      <circle
                        cx={vx}
                        cy={vy}
                        r={isMatched || isHovered ? 4.8 : 3.8}
                        fill={
                          isTop1
                            ? theme.accent
                            : isMatched || isHovered
                            ? theme.accent2
                            : clusterStyle.dotFill
                        }
                        stroke={
                          isTop1
                            ? theme.accent
                            : isMatched || isHovered
                            ? theme.accent2
                            : clusterStyle.dotStroke
                        }
                        strokeWidth="1.25"
                        className="pointer-events-none"
                      />

                      {/* Node Label */}
                      <text
                        x={vx + (vec.labelDx ?? 0)}
                        y={vy + dy}
                        textAnchor="middle"
                        fontSize={isMatched || isHovered ? "11" : "10"}
                        fontWeight={isMatched || isHovered ? "600" : "500"}
                        fontFamily="var(--font-plus-jakarta), sans-serif"
                        fill={isMatched || isHovered ? theme.ink : theme.muted}
                        className="pointer-events-none"
                      >
                        {vec.label}
                      </text>

                      {/* Live Score Tag Next to Top-3 Connected Nodes */}
                      {scoreText && (
                        <g
                          transform={`translate(${vx}, ${
                            vy + (dy < 0 ? dy - 14 : dy + 13)
                          })`}
                          className="pointer-events-none"
                        >
                          <rect
                            x="-41"
                            y="-9"
                            width="82"
                            height="15"
                            rx="2"
                            fill={theme.bg}
                            stroke={isTop1 ? theme.accent : theme.accent2}
                            strokeOpacity="0.65"
                            strokeWidth="0.85"
                          />
                          <text
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fontSize="9.2"
                            fontWeight="600"
                            fontFamily="var(--font-jetbrains-mono), monospace"
                            fill={isTop1 ? theme.accent : theme.accent2}
                          >
                            {scoreText}
                          </text>
                        </g>
                      )}

                      {/* Invisible Hover Hit Area for Floating Inspection Card */}
                      <circle
                        cx={vx}
                        cy={vy}
                        r={15}
                        fill="transparent"
                        className="pointer-events-auto cursor-pointer"
                        onPointerEnter={() => {
                          if (!isDragging) setHoveredNodeId(vec.id);
                        }}
                        onPointerLeave={() => {
                          setHoveredNodeId((curr) =>
                            curr === vec.id ? null : curr
                          );
                        }}
                      />
                    </motion.g>
                  );
                })}

                {/* Interactive Draggable Query Vector */}
                <g className="pointer-events-none">
                  <motion.circle
                    cx={qSvgX}
                    cy={qSvgY}
                    r={14}
                    fill={theme.accent}
                    fillOpacity={0.22}
                    initial={false}
                    animate={{ cx: qSvgX, cy: qSvgY }}
                    transition={springLinkTransition}
                  />
                  <motion.circle
                    cx={qSvgX}
                    cy={qSvgY}
                    r={6.5}
                    fill={theme.accent}
                    stroke={theme.bg}
                    strokeWidth="2"
                    initial={false}
                    animate={{ cx: qSvgX, cy: qSvgY }}
                    transition={springLinkTransition}
                  />
                  <motion.text
                    x={qSvgX}
                    y={qSvgY - 14}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="600"
                    fontFamily="var(--font-jetbrains-mono), monospace"
                    fill={theme.accent}
                    initial={false}
                    animate={{ x: qSvgX, y: qSvgY - 14 }}
                    transition={springLinkTransition}
                  >
                    QUERY
                  </motion.text>
                </g>
              </svg>

              {/* Floating Node Inspection Card on Hover */}
              <AnimatePresence>
                {hoveredNode && !isDragging && (
                  <div
                    key={hoveredNode.id}
                    style={{
                      left: `${(toSvgX(hoveredNode.x) / VIEW_W) * 100}%`,
                      top: `${(toSvgY(hoveredNode.y) / VIEW_H) * 100}%`,
                      transform: `translate(${
                        hoveredNode.x > 0.35 ? "-106%" : "12px"
                      }, ${hoveredNode.y > 0.3 ? "14px" : "-110%"})`,
                    }}
                    className="pointer-events-none absolute z-20"
                  >
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 6, scale: 0.96 }
                      }
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, y: 4, scale: 0.96 }
                      }
                      transition={{ duration: 0.14 }}
                      className="w-52 rounded-sm border border-hairline bg-surface/95 p-3 shadow-[0_14px_34px_rgba(0,0,0,0.65)] backdrop-blur-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-base font-medium leading-none text-ink">
                          {hoveredNode.label}
                        </span>
                        <span
                          className={`rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                            hoveredNode.rank === 1
                              ? "bg-accent/15 text-accent"
                              : hoveredNode.rank <= 3
                              ? "bg-accent2/15 text-accent2"
                              : "bg-paper text-muted"
                          }`}
                        >
                          #{hoveredNode.rank}
                        </span>
                      </div>

                      <p className="mt-1 font-mono text-[10px] text-muted">
                        {clusters[hoveredNode.cluster].label}
                      </p>

                      <div className="mt-2.5 space-y-1 border-t border-hairline pt-2 font-mono text-[11px]">
                        <div className="flex justify-between">
                          <span className="text-muted">Coords</span>
                          <span className="text-ink">
                            ({formatSigned(hoveredNode.x)},{" "}
                            {formatSigned(hoveredNode.y)})
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted">Cosine</span>
                          <span
                            className={
                              metric === "cosine"
                                ? "font-semibold text-accent"
                                : "text-ink"
                            }
                          >
                            {hoveredNode.cosine.toFixed(2)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted">L2 Dist</span>
                          <span
                            className={
                              metric === "euclidean"
                                ? "font-semibold text-accent"
                                : "text-ink"
                            }
                          >
                            {hoveredNode.euclidean.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Minimal Single-Line Telemetry Readout Bar */}
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-hairline bg-paper/80 px-4 py-3 font-mono text-xs text-muted">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <span>
                Query:{" "}
                <strong className="font-semibold text-ink">
                  ({formatSigned(query.x)}, {formatSigned(query.y)})
                </strong>
              </span>
              <span>
                Metric:{" "}
                <strong className="font-semibold text-accent2">
                  {metric === "cosine" ? "Cosine Similarity" : "Euclidean (L2)"}
                </strong>
              </span>
            </div>

            {top1 && (
              <span className="text-ink">
                Top-1:{" "}
                <strong className="font-semibold text-accent">
                  {top1.label}
                </strong>{" "}
                <span className="text-muted">
                  (
                  {metric === "cosine"
                    ? `cos θ = ${top1.cosine.toFixed(2)}`
                    : `L2 = ${top1.euclidean.toFixed(2)}`}
                  )
                </span>
              </span>
            )}
          </div>
        </FloatingCard>
      </div>
    </section>
  );
}
