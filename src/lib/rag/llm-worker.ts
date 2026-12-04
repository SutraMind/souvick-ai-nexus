/**
 * A tiny job that lives in a Web Worker so token generation never blocks the page.
 * Wired up by `engine.ts` through `CreateWebWorkerMLCEngine`.
 */
import { WebWorkerMLCEngineHandler } from "@mlc-ai/web-llm";

const handler = new WebWorkerMLCEngineHandler();

self.onmessage = (event: MessageEvent) => {
  handler.onmessage(event);
};
