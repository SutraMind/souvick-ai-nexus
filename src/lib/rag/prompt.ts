/** Prompt assembly for the CV chatbot: grounded context + strict answering rules. */
import type { RetrievedChunk } from "@/lib/rag/retrieval";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

const MAX_CONTEXT_CHARS = 2200;

export const SYSTEM_PROMPT = [
  "You are the assistant on Souvick Das's personal website, answering questions about his CV.",
  "Rules:",
  "- Use only the CV excerpts provided. Never invent facts, dates, numbers, or affiliations.",
  "- If the excerpts do not answer the question, say you do not have that detail and suggest emailing souvick.das@uni.lu.",
  "- Answer in 2 to 4 short sentences of plain prose. No headings, no bullet lists.",
  "- Mention the excerpt numbers you used, like [1].",
].join("\n");

export function buildContext(chunks: RetrievedChunk[]): string {
  let used = 0;
  const blocks: string[] = [];

  for (const [index, chunk] of chunks.entries()) {
    const body = chunk.text.length > 900 ? `${chunk.text.slice(0, 900).trim()}…` : chunk.text;
    if (used + body.length > MAX_CONTEXT_CHARS && blocks.length) break;
    used += body.length;
    blocks.push(`[${index + 1}] ${chunk.section}\n${body}`);
  }

  return blocks.join("\n\n");
}

export function buildMessages(question: string, chunks: RetrievedChunk[]): ChatMessage[] {
  const context = buildContext(chunks);
  const user = context
    ? `CV excerpts:\n\n${context}\n\nQuestion: ${question}`
    : `No CV excerpt matched this question.\n\nQuestion: ${question}`;

  return [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: user },
  ];
}

/** Deterministic answer used when the browser cannot run the local model. */
export function extractiveAnswer(chunks: RetrievedChunk[]): string {
  if (!chunks.length) {
    return "I couldn't find that in Souvick's CV. For anything beyond it, email souvick.das@uni.lu.";
  }
  const best = chunks[0]!;
  const body = best.text.length > 520 ? `${best.text.slice(0, 520).trim()}…` : best.text;
  return `${body}\n\n(Answering extractively from the CV section "${best.section}" — the in-browser model is unavailable here.)`;
}
