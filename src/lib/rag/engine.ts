/**
 * In-browser LLM (WebLLM / MLC) used by the CV chatbot.
 *
 * The model runs on WebGPU inside a Web Worker, so the page stays responsive and
 * no text ever leaves the browser. Everything is imported lazily: the ~550 MB
 * weights are only fetched when the visitor asks their first question.
 */
import type { ChatCompletionMessageParam, WebWorkerMLCEngine } from "@mlc-ai/web-llm";
import type { ChatMessage } from "@/lib/rag/prompt";

export const CHAT_MODEL = {
  id: "Qwen2.5-1.5B-Instruct-q4f32_1-MLC",
  label: "Qwen2.5 1.5B",
  download: "~1.1 GB",
} as const;

export type LoadProgress = { progress: number; text: string };

export class LocalModelUnavailableError extends Error {
  constructor() {
    super("This browser cannot run the on-device model (WebGPU required).");
    this.name = "LocalModelUnavailableError";
  }
}

export function supportsLocalModel(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof Worker !== "undefined" &&
    "gpu" in navigator &&
    Boolean(navigator.gpu)
  );
}

let enginePromise: Promise<WebWorkerMLCEngine> | null = null;

export function getEngine(onProgress?: (progress: LoadProgress) => void) {
  if (!enginePromise) {
    enginePromise = (async () => {
      if (!supportsLocalModel()) throw new LocalModelUnavailableError();
      const { CreateWebWorkerMLCEngine } = await import("@mlc-ai/web-llm");
      const worker = new Worker(new URL("./llm-worker.ts", import.meta.url), {
        type: "module",
      });
      return await CreateWebWorkerMLCEngine(worker, CHAT_MODEL.id, {
        initProgressCallback: (report) => {
          onProgress?.({ progress: report.progress, text: report.text });
        },
      });
    })();
    enginePromise.catch(() => {
      enginePromise = null;
    });
  }
  return enginePromise;
}

export async function stopGenerating(): Promise<void> {
  if (!enginePromise) return;
  try {
    const engine = await enginePromise;
    await engine.interruptGenerate();
  } catch {
    // Nothing to interrupt.
  }
}

export async function generateAnswer({
  messages,
  onToken,
  onProgress,
  signal,
}: {
  messages: ChatMessage[];
  onToken?: (delta: string) => void;
  onProgress?: (progress: LoadProgress) => void;
  signal?: AbortSignal;
}): Promise<string> {
  const engine = await getEngine(onProgress);
  if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

  await engine.resetChat();
  const stream = await engine.chat.completions.create({
    messages: messages as ChatCompletionMessageParam[],
    stream: true,
    temperature: 0.1,
    top_p: 0.9,
    max_tokens: 200,
  });

  let answer = "";
  for await (const part of stream) {
    const delta = part.choices[0]?.delta?.content ?? "";
    if (delta) {
      answer += delta;
      onToken?.(delta);
    }
    if (signal?.aborted) {
      await engine.interruptGenerate();
      break;
    }
  }
  return answer.trim();
}
