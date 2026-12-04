/**
 * Source ingestion for the CV chatbot.
 *
 * Every Markdown file in `content/` is read at build time (Vite `?raw`), split into
 * heading-scoped chunks, and made available to the in-browser retrieval index.
 * Adding a new document is just dropping another `.md` file in that folder.
 */
export type RagChunk = {
  id: string;
  doc: string;
  section: string;
  title: string;
  text: string;
};

const SOURCES = import.meta.glob<string>("../../../content/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

/** Roughly the amount of prose one excerpt should carry into the prompt. */
const CHUNK_TARGET = 700;

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function chunkSection(body: string, target: number): string[] {
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let current = "";

  for (const paragraph of paragraphs) {
    if (!current) {
      current = paragraph;
      continue;
    }
    if (current.length + paragraph.length + 2 <= target) {
      current = `${current} ${paragraph}`;
      continue;
    }
    chunks.push(current);
    current = paragraph;
  }
  if (current) chunks.push(current);
  return chunks;
}

function parseDocument(path: string, raw: string): RagChunk[] {
  const file = path.split("/").pop() ?? "document.md";
  const doc = file.replace(/\.md$/i, "");
  const lines = raw.split(/\r?\n/);

  let docTitle = doc;
  let heading = "Overview";
  let body: string[] = [];
  const sections: { heading: string; body: string }[] = [];

  const flush = () => {
    if (body.join("").trim()) sections.push({ heading, body: body.join("\n") });
    body = [];
  };

  for (const line of lines) {
    if (/^#\s+/.test(line)) {
      docTitle = line.replace(/^#\s+/, "").trim();
      continue;
    }
    if (/^##\s+/.test(line)) {
      flush();
      heading = line.replace(/^##\s+/, "").trim();
      continue;
    }
    body.push(line);
  }
  flush();

  return sections.flatMap((section) =>
    chunkSection(section.body, CHUNK_TARGET).map((text, index) => ({
      id: `${doc}:${slugify(section.heading)}:${index}`,
      doc,
      section: section.heading,
      title: docTitle,
      text,
    })),
  );
}

function buildChunks(): RagChunk[] {
  return Object.entries(SOURCES)
    .sort(([a], [b]) => a.localeCompare(b))
    .flatMap(([path, raw]) => parseDocument(path, raw));
}

export const ragChunks: RagChunk[] = buildChunks();

export const ragSources: string[] = [...new Set(ragChunks.map((chunk) => chunk.doc))];
