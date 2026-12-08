import { NextRequest } from "next/server";
import { GoogleGenAI } from "@google/genai";
import {
  buildDeterministicGroundedResponse,
  retrieveRelevantChunks,
} from "@/data/knowledgeBase";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface ChatHistoryTurn {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: string;
  history?: ChatHistoryTurn[];
}

const MODEL_ID = "gemini-4-hydrogen";

function encodeSse(payload: Record<string, unknown>): Uint8Array {
  return new TextEncoder().encode(`data: ${JSON.stringify(payload)}\n\n`);
}

function buildSystemInstruction(contextBlock: string): string {
  return [
    "You are the interactive technical dossier assistant for Rajesh Kanagaraj, a Generative AI & ML Engineer.",
    "Answer the recruiter's or engineer's question concisely, accurately, and in a crisp Bell Labs technical-editorial tone.",
    "STRICT GROUNDING RULES:",
    "1. Rely ONLY on the retrieved portfolio evidence below. Do not invent employers, degrees, dates, or metrics.",
    "2. Cite supporting sources inline using their exact reference tags, e.g. [REF: SYS-01], [REF: EXP-GENTROBYTE], [REF: MEMO-002].",
    "3. Prefer concrete architectural mechanisms and verified metrics over vague adjectives.",
    "4. If the question asks for something not in the evidence, state clearly what is not recorded and offer the closest verified detail.",
    "",
    "RETRIEVED PORTFOLIO EVIDENCE:",
    contextBlock,
  ].join("\n");
}

function formatConversationInput(
  message: string,
  history: ChatHistoryTurn[]
): string {
  const recent = history.slice(-4);
  if (recent.length === 0) {
    return message;
  }
  const transcript = recent
    .map((t) => `${t.role === "user" ? "Visitor" : "Assistant"}: ${t.content}`)
    .join("\n");
  return `Prior conversation:\n${transcript}\n\nCurrent question: ${message}`;
}

async function streamLocalFallback(
  controller: ReadableStreamDefaultController<Uint8Array>,
  text: string
) {
  // Stream 3-word chunks for crisp, responsive local-mode pacing (~1.2s total)
  const words = text.match(/\S+\s*/g) ?? [text];
  for (let i = 0; i < words.length; i += 3) {
    const chunk = words.slice(i, i + 3).join("");
    controller.enqueue(encodeSse({ type: "delta", text: chunk }));
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
}

export async function POST(req: NextRequest) {
  const startedAt = Date.now();

  let body: ChatRequestBody;
  try {
    body = (await req.json()) as ChatRequestBody;
  } catch {
    return Response.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const query = body.message?.trim();
  if (!query) {
    return Response.json({ error: "Query message is required" }, { status: 400 });
  }

  const history = Array.isArray(body.history) ? body.history : [];

  const retrievalStart = Date.now();
  const retrieved = retrieveRelevantChunks(query, 4);
  const retrievalMs = Math.max(1, Date.now() - retrievalStart);

  const sources = retrieved.map((chunk) => ({
    id: chunk.id,
    refTag: chunk.refTag,
    title: chunk.title,
    category: chunk.category,
    score: Number(chunk.score.toFixed(2)),
  }));

  const contextBlock = retrieved
    .map(
      (chunk) =>
        `${chunk.refTag} (${chunk.category}) — ${chunk.title}\n${chunk.content}`
    )
    .join("\n\n");

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  const hasGeminiKey = Boolean(apiKey && apiKey.length > 0);

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let activeMode: "gemini" | "local-fallback" = hasGeminiKey
        ? "gemini"
        : "local-fallback";
      let activeModel = hasGeminiKey ? MODEL_ID : "local-rag-deterministic";

      try {
        if (hasGeminiKey && apiKey) {
          controller.enqueue(
            encodeSse({
              type: "meta",
              mode: activeMode,
              model: activeModel,
              sources,
              retrievalMs,
            })
          );

          const ai = new GoogleGenAI({ apiKey });
          const geminiStream = await ai.interactions.create({
            model: MODEL_ID,
            system_instruction: buildSystemInstruction(contextBlock),
            input: formatConversationInput(query, history),
            store: false,
            stream: true,
          });

          let emittedAnyText = false;
          for await (const event of geminiStream) {
            if (
              event.event_type === "step.delta" &&
              event.delta?.type === "text" &&
              event.delta.text
            ) {
              emittedAnyText = true;
              controller.enqueue(
                encodeSse({ type: "delta", text: event.delta.text })
              );
            }
          }

          if (!emittedAnyText) {
            const fallbackText = buildDeterministicGroundedResponse(
              query,
              retrieved
            );
            await streamLocalFallback(controller, fallbackText);
          }
        } else {
          controller.enqueue(
            encodeSse({
              type: "meta",
              mode: activeMode,
              model: activeModel,
              sources,
              retrievalMs,
            })
          );
          const fallbackText = buildDeterministicGroundedResponse(
            query,
            retrieved
          );
          await streamLocalFallback(controller, fallbackText);
        }
      } catch (err) {
        console.error("[/api/chat] Gemini stream error, switching to local fallback:", err);
        activeMode = "local-fallback";
        activeModel = "local-rag-fallback";
        controller.enqueue(
          encodeSse({
            type: "meta",
            mode: activeMode,
            model: activeModel,
            sources,
            retrievalMs,
          })
        );
        const fallbackText = buildDeterministicGroundedResponse(query, retrieved);
        await streamLocalFallback(controller, fallbackText);
      } finally {
        const latencyMs = Math.max(1, Date.now() - startedAt);
        controller.enqueue(
          encodeSse({
            type: "done",
            latencyMs,
            mode: activeMode,
            model: activeModel,
          })
        );
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}
