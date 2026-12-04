import { ragChunks } from "./src/lib/rag/corpus";
import { retrieve } from "./src/lib/rag/retrieval";
import { buildContext, buildMessages, looksGrounded } from "./src/lib/rag/prompt";

const questions = [
  "What does his 2025 ACM TOSEM paper cover?",
  "Tell me more about the ACM paper",
  "What did he do before Luxembourg?",
  "Which datasets has he released on Hugging Face?",
  "Has he won any awards?",
  "What is Souvick working on right now?",
  "Which legal RAG benchmark did he build?",
  "What is his PhD about?",
  "Which tools and frameworks does he use?",
  "How can I contact him?",
  "Does he know Rust?",
  "What is the capital of France?",
];

console.log(`chunks: ${ragChunks.length}`);
for (const question of questions) {
  const hits = retrieve(question, 4);
  console.log(
    `\nQ: ${question}\n   -> ${hits.map((h) => `${h.section}[${h.score}]`).join(" | ") || "(no match)"}`,
  );
}

console.log("\n=== context for the TOSEM question ===");
const tosem = retrieve("What does his 2025 ACM TOSEM paper cover?", 4);
console.log(buildContext(tosem).slice(0, 900));

console.log("\n=== groundedness guard ===");
console.log(
  "TOSEM answer with invented venue/year:",
  looksGrounded("It won Best Paper at the ACM TOSEM conference in 2019.", tosem),
);
console.log(
  "TOSEM answer citing a year from context:",
  looksGrounded("Published in 2025 in ACM TOSEM.", tosem),
);
console.log("\n=== prompt size ===", JSON.stringify(buildMessages("x", tosem)).length, "chars");
