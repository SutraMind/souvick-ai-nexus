/** Prompt assembly for the CV chatbot: grounded context + strict answering rules. */
import type { RetrievedChunk } from "@/lib/rag/retrieval";

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

const MAX_CONTEXT_CHARS = 2600;

export const NO_ANSWER =
  "That detail isn't in the CV — you can ask Souvick directly at souvick.das@uni.lu.";

export const SYSTEM_PROMPT = [
  "You answer questions about Souvick Das using only the numbered CV excerpts supplied with each question.",
  "",
  "Rules:",
  "1. The excerpts are the only source of truth. Never add a fact, name, venue, year or award that is not written in them.",
  "2. Never combine details from two excerpts into one claim, and never reword a venue or award name into another one.",
  "3. Always answer in the third person about Souvick.",
  "4. If the excerpts do not answer the question, reply exactly:",
  `"${NO_ANSWER}"`,
  "5. Answer in one to three short sentences of plain prose. No lists, no headings, no citation markers.",
  "6. If the question asks about a specific paper or project, describe that item itself; never reply by pointing to Google Scholar or another source.",
  "",
  "Example",
  "Excerpts:",
  "[1] Datasets — He has released two datasets on Hugging Face: GDPR_QA_dataset and Civil_QA_dataset.",
  "Question: Which datasets has he released?",
  "Answer: He has released two datasets on Hugging Face, GDPR_QA_dataset and Civil_QA_dataset.",
].join("\n");

export function buildContext(chunks: RetrievedChunk[]): string {
  let used = 0;
  const blocks: string[] = [];

  for (const [index, chunk] of chunks.entries()) {
    const body = chunk.text.length > 900 ? `${chunk.text.slice(0, 900).trim()}…` : chunk.text;
    if (used + body.length > MAX_CONTEXT_CHARS && blocks.length) break;
    used += body.length;
    blocks.push(`[${index + 1}] ${chunk.section} — ${body}`);
  }

  return blocks.join("\n\n");
}

export function buildMessages(question: string, chunks: RetrievedChunk[]): ChatMessage[] {
  const context = buildContext(chunks);
  const user = context
    ? `CV excerpts:\n\n${context}\n\nQuestion: ${question}\nAnswer:`
    : `No CV excerpt matched this question.\n\nQuestion: ${question}\nAnswer:`;

  return [
    { role: "system", content: SYSTEM_PROMPT },
    { role: "user", content: user },
  ];
}

/**
 * Cheap guard against fabricated years: every year in the answer must appear in the
 * excerpts the model was given, otherwise the answer is replaced by a direct quote.
 */
export function looksGrounded(answer: string, chunks: RetrievedChunk[]): boolean {
  const context = buildContext(chunks);
  const normalized = answer.replace(/[\u201c\u201d]/g, '"');

  // Every year must be present in the excerpts.
  const years = normalized.match(/\b(?:19|20)\d{2}\b/g) ?? [];
  if (!years.every((year) => context.includes(year))) return false;

  // Any quoted title must be copied from the excerpts, not invented.
  const quotes = normalized.match(/"([^"]{12,})"/g) ?? [];
  return quotes.every((quote) => context.includes(quote));
}

/** Deterministic answer used when the model is unavailable or its answer is ungrounded. */
export function extractiveAnswer(chunks: RetrievedChunk[]): string {
  if (!chunks.length) return NO_ANSWER;
  const best = chunks[0]!;
  const body = best.text.length > 560 ? `${best.text.slice(0, 560).trim()}…` : best.text;
  return `${body}\n\n(Quoted from the CV section "${best.section}" — the in-browser model is unavailable here.)`;
}
