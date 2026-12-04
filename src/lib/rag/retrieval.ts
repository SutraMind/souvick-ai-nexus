/**
 * Keyword (BM25) retrieval over the CV chunks.
 *
 * Runs entirely in the browser: no embedding model, no network calls, no server.
 * Section headings are indexed twice so "publication"-style questions retrieve the
 * matching section even when the paragraph itself never repeats the word.
 */
import { ragChunks, type RagChunk } from "@/lib/rag/corpus";

export type RetrievedChunk = RagChunk & { score: number };

const K1 = 1.4;
const B = 0.72;
const HEADING_WEIGHT = 2;

const STOP_WORDS = new Set([
  "a",
  "about",
  "after",
  "all",
  "also",
  "am",
  "an",
  "and",
  "any",
  "are",
  "as",
  "at",
  "be",
  "been",
  "being",
  "but",
  "by",
  "can",
  "could",
  "did",
  "do",
  "does",
  "doing",
  "done",
  "for",
  "from",
  "had",
  "has",
  "have",
  "having",
  "he",
  "her",
  "here",
  "hers",
  "him",
  "his",
  "how",
  "i",
  "if",
  "in",
  "into",
  "is",
  "it",
  "its",
  "just",
  "me",
  "more",
  "most",
  "my",
  "of",
  "on",
  "or",
  "our",
  "out",
  "over",
  "please",
  "she",
  "should",
  "so",
  "some",
  "such",
  "tell",
  "than",
  "that",
  "the",
  "their",
  "them",
  "then",
  "there",
  "these",
  "they",
  "this",
  "those",
  "through",
  "to",
  "too",
  "under",
  "up",
  "us",
  "very",
  "was",
  "we",
  "were",
  "what",
  "when",
  "where",
  "which",
  "who",
  "whom",
  "why",
  "will",
  "with",
  "would",
  "you",
  "your",
  "souvick",
]);

/** Very light stemmer — enough to match "working"/"work" or "papers"/"paper". */
function stem(token: string): string {
  if (token.length > 5 && token.endsWith("ing")) return token.slice(0, -3);
  if (token.length > 4 && token.endsWith("ed")) return token.slice(0, -2);
  if (token.length > 3 && token.endsWith("s")) return token.slice(0, -1);
  return token;
}

/** Query-side vocabulary bridge, so natural questions hit the CV's wording. */
const SYNONYMS: Record<string, string[]> = {
  work: ["research", "project", "position"],
  current: ["current", "now", "active", "ongoing"],
  paper: ["publication", "journal", "conference", "doi"],
  publication: ["paper", "venue"],
  award: ["award", "best", "paper", "recognition"],
  dataset: ["dataset", "hugging", "data"],
  tool: ["tool", "framework", "platform", "library"],
  framework: ["framework", "tool", "library"],
  phd: ["phd", "education", "doctorate", "university"],
  education: ["education", "phd", "degree", "university"],
  contact: ["contact", "email", "collaboration", "reach"],
  job: ["position", "role", "researcher"],
  skill: ["skill", "language", "tool", "domain"],
  project: ["project", "work", "system"],
  past: ["previous", "before", "prior"],
  before: ["previous", "prior", "past"],
  cover: ["cover", "about", "present", "presents", "paper"],
  about: ["about", "present", "cover"],
};

export function tokenize(input: string): string[] {
  return input
    .toLowerCase()
    .replace(/\bph\.?\s?d\.?/g, "phd")
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/[\s-]+/)
    .map((token) => token.trim())
    .filter((token) => token.length > 1 && !STOP_WORDS.has(token))
    .map(stem);
}

function expand(terms: string[]): string[] {
  const expanded = new Set(terms);
  for (const term of terms) {
    for (const extra of SYNONYMS[term] ?? []) expanded.add(extra);
  }
  return [...expanded];
}

type SearchIndex = {
  termFrequencies: Map<string, number>[];
  documentFrequency: Map<string, number>;
  lengths: number[];
  averageLength: number;
};

let cachedIndex: SearchIndex | null = null;

function buildIndex(): SearchIndex {
  const termFrequencies: Map<string, number>[] = [];
  const documentFrequency = new Map<string, number>();
  const lengths: number[] = [];

  for (const chunk of ragChunks) {
    const tokens = [
      ...Array.from({ length: HEADING_WEIGHT }, () =>
        tokenize(`${chunk.section} ${chunk.title}`),
      ).flat(),
      ...tokenize(chunk.text),
    ];

    const frequencies = new Map<string, number>();
    for (const token of tokens) {
      frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
    }
    termFrequencies.push(frequencies);
    lengths.push(tokens.length);

    for (const term of frequencies.keys()) {
      documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
    }
  }

  const total = lengths.reduce((sum, length) => sum + length, 0);
  return {
    termFrequencies,
    documentFrequency,
    lengths,
    averageLength: lengths.length ? total / lengths.length : 1,
  };
}

function getIndex(): SearchIndex {
  cachedIndex ??= buildIndex();
  return cachedIndex;
}

function idf(term: string, index: SearchIndex): number {
  const df = index.documentFrequency.get(term) ?? 0;
  return Math.log(1 + (ragChunks.length - df + 0.5) / (df + 0.5));
}

export function retrieve(query: string, limit = 4): RetrievedChunk[] {
  const terms = expand([...new Set(tokenize(query))]);
  if (!terms.length || !ragChunks.length) return [];

  const index = getIndex();
  const scores = ragChunks.map((chunk, i) => {
    const frequencies = index.termFrequencies[i] ?? new Map<string, number>();
    const length = index.lengths[i] ?? 0;
    let score = 0;

    for (const term of terms) {
      const tf = frequencies.get(term);
      if (!tf) continue;
      const denominator = tf + K1 * (1 - B + (B * length) / index.averageLength);
      score += idf(term, index) * ((tf * (K1 + 1)) / denominator);
    }

    return { chunk, score };
  });

  const ranked = scores.filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score);
  const strongest = ranked[0]?.score ?? 0;

  // Drop weak matches: they are mostly noise (the Profile section matches almost
  // any query) and small models blend them into the answer.
  return ranked
    .filter((entry) => entry.score >= strongest * 0.55)
    .slice(0, limit)
    .map((entry) => ({ ...entry.chunk, score: Number(entry.score.toFixed(3)) }));
}
