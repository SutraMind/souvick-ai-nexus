/** Interesting starter questions for the chat panel, derived from the CV content. */
export const SUGGESTED_QUESTIONS = [
  "What is Souvick working on right now?",
  "Which legal RAG benchmark did he build and why?",
  "How does his child-safe agent architecture work?",
  "What does his 2025 ACM TOSEM paper cover?",
  "How many publications does he have, and where?",
  "What did he do before Luxembourg?",
  "Which datasets has he released on Hugging Face?",
  "What is his Ph.D. about?",
  "Which tools and frameworks does he use?",
  "Has he won any awards?",
  "Does he work on hallucination detection?",
  "How can I get in touch or collaborate?",
];

/** Returns `count` questions, avoiding the ones already shown when possible. */
export function pickSuggestions(count = 4, exclude: string[] = []): string[] {
  const pool = SUGGESTED_QUESTIONS.filter((question) => !exclude.includes(question));
  const source = pool.length >= count ? pool : SUGGESTED_QUESTIONS;
  const start = Math.floor(Math.random() * source.length);
  return Array.from(
    { length: Math.min(count, source.length) },
    (_, i) => source[(start + i) % source.length]!,
  );
}
