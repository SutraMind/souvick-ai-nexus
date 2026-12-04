import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, RotateCcw, Sparkles, Square, X } from "lucide-react";
import {
  CHAT_MODEL,
  generateAnswer,
  stopGenerating,
  supportsLocalModel,
  type LoadProgress,
} from "@/lib/rag/engine";
import { buildMessages, extractiveAnswer, looksGrounded, NO_ANSWER } from "@/lib/rag/prompt";
import { retrieve, type RetrievedChunk } from "@/lib/rag/retrieval";
import { pickSuggestions } from "@/lib/rag/suggestions";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: string[];
  pending?: boolean;
};

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2);
}

function sourceLabels(chunks: RetrievedChunk[]): string[] {
  return [...new Set(chunks.map((chunk) => chunk.section))].slice(0, 3);
}

export function ChatPanel() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState<LoadProgress | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>(() => pickSuggestions(4));

  const abortRef = useRef<AbortController | null>(null);
  const askedRef = useRef<string[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    inputRef.current?.focus();
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    const node = scrollRef.current;
    if (node) node.scrollTop = node.scrollHeight;
  }, [messages, progress, notice]);

  const reset = useCallback(() => {
    abortRef.current?.abort();
    void stopGenerating();
    setMessages([]);
    setNotice(null);
    setBusy(false);
    setProgress(null);
    askedRef.current = [];
    setSuggestions(pickSuggestions(4));
  }, []);

  const ask = useCallback(
    async (raw: string) => {
      const question = raw.trim();
      if (!question || busy) return;

      askedRef.current = [...askedRef.current, question];
      setInput("");
      setNotice(null);

      const chunks = retrieve(question, 4);
      const answerId = newId();
      setMessages((current) => [
        ...current,
        { id: newId(), role: "user", content: question },
        { id: answerId, role: "assistant", content: "", pending: chunks.length > 0 },
      ]);

      // Nothing in the CV matches: answer from the CV's own limits instead of
      // letting the model improvise (and never download the model for it).
      if (!chunks.length) {
        setMessages((current) =>
          current.map((message) =>
            message.id === answerId ? { ...message, content: NO_ANSWER, pending: false } : message,
          ),
        );
        setSuggestions(pickSuggestions(3, askedRef.current));
        return;
      }

      setBusy(true);
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        if (!supportsLocalModel()) {
          throw new Error("webgpu-unavailable");
        }
        const draft = await generateAnswer({
          messages: buildMessages(question, chunks),
          onProgress: setProgress,
          onToken: (delta) =>
            setMessages((current) =>
              current.map((message) =>
                message.id === answerId
                  ? { ...message, content: message.content + delta }
                  : message,
              ),
            ),
          signal: controller.signal,
        });

        const stopped = controller.signal.aborted;
        let content = draft.trim() || (stopped ? "Stopped." : extractiveAnswer(chunks));
        let ungrounded = false;
        if (!stopped && !looksGrounded(content, chunks)) {
          content = extractiveAnswer(chunks);
          ungrounded = true;
        }

        setMessages((current) =>
          current.map((message) =>
            message.id === answerId
              ? { ...message, pending: false, content, sources: sourceLabels(chunks) }
              : message,
          ),
        );
        if (ungrounded) {
          setNotice(
            "The model's draft did not match the CV, so the exact passage is shown instead.",
          );
        }
      } catch {
        setMessages((current) =>
          current.map((message) =>
            message.id === answerId
              ? {
                  ...message,
                  pending: false,
                  content: extractiveAnswer(chunks),
                  sources: sourceLabels(chunks),
                }
              : message,
          ),
        );
        setNotice(
          "The on-device model could not start here (it needs WebGPU, e.g. a current Chrome or Edge). Showing the most relevant CV passage instead.",
        );
      } finally {
        abortRef.current = null;
        setBusy(false);
        setProgress(null);
        setSuggestions(pickSuggestions(3, askedRef.current));
      }
    },
    [busy],
  );

  const status = progress
    ? `downloading ${CHAT_MODEL.download} · ${Math.round(progress.progress * 100)}%`
    : busy
      ? "thinking on device…"
      : `ready · ${CHAT_MODEL.label}`;

  return (
    <div className="fixed right-4 bottom-4 z-45 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {open && (
        <section
          role="dialog"
          aria-label="Ask about Souvick's CV"
          className="flex h-[min(34rem,calc(100dvh-7rem))] w-[min(26rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-background/95 shadow-2xl shadow-black/40 backdrop-blur-xl"
        >
          <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-sm font-medium">
                <Sparkles className="size-3.5 text-[var(--accent-blue)]" aria-hidden="true" />
                Ask my CV
              </p>
              <p className="truncate font-mono text-[10px] tracking-wide text-muted-foreground">
                {status}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={reset}
                aria-label="Start a new conversation"
                className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-surface hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4">
            {messages.length === 0 && (
              <div className="space-y-3">
                <p className="text-sm text-foreground">
                  Hi — I answer questions about Souvick&apos;s research and career, grounded in his
                  CV. Everything runs in your browser.
                </p>
                <p className="text-xs text-muted-foreground">
                  The first answer downloads a small language model ({CHAT_MODEL.download}, once per
                  browser).
                </p>
              </div>
            )}

            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={
                    message.role === "user"
                      ? "ml-auto max-w-[85%] rounded-xl rounded-br-sm accent-gradient-bg px-3 py-2 text-sm text-white"
                      : "max-w-[92%] space-y-1.5 text-sm text-foreground"
                  }
                >
                  {message.role === "assistant" ? (
                    <>
                      <p className="whitespace-pre-wrap leading-relaxed">
                        {message.content ||
                          (message.pending ? (
                            <span className="text-muted-foreground">Reading the CV…</span>
                          ) : null)}
                      </p>
                      {message.pending && message.content && (
                        <span className="inline-block h-3 w-1.5 animate-pulse bg-[var(--accent-blue)]" />
                      )}
                      {!message.pending && message.sources && message.sources.length > 0 && (
                        <p className="font-mono text-[10px] text-muted-foreground">
                          Sources · {message.sources.join(" · ")}
                        </p>
                      )}
                    </>
                  ) : (
                    message.content
                  )}
                </div>
              ))}
            </div>

            {notice && (
              <p
                role="status"
                className="mt-3 rounded-lg border border-border bg-surface px-3 py-2 text-xs text-muted-foreground"
              >
                {notice}
              </p>
            )}

            {progress && (
              <div className="mt-3 space-y-1.5" aria-hidden="true">
                <div className="h-1 w-full overflow-hidden rounded-full bg-surface-2">
                  <div
                    className="h-full rounded-full accent-gradient-bg transition-[width] duration-300"
                    style={{ width: `${Math.max(4, Math.round(progress.progress * 100))}%` }}
                  />
                </div>
                <p className="truncate font-mono text-[10px] text-muted-foreground">
                  {progress.text}
                </p>
              </div>
            )}

            {!busy && (
              <div className="mt-4 space-y-2">
                <p className="font-mono text-[10px] tracking-wide text-muted-foreground uppercase">
                  {messages.length === 0 ? "Try asking" : "Ask next"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {suggestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void ask(question)}
                      className="max-w-full truncate rounded-full border border-border bg-surface/60 px-2.5 py-1.5 text-left text-[11px] text-muted-foreground transition-colors hover:border-[var(--accent-blue)] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void ask(input);
            }}
            className="border-t border-border p-3"
          >
            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-1.5 focus-within:border-[var(--accent-blue)]">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about his research, papers, skills…"
                aria-label="Your question"
                className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type={busy ? "button" : "submit"}
                onClick={
                  busy
                    ? () => {
                        abortRef.current?.abort();
                        void stopGenerating();
                      }
                    : undefined
                }
                aria-label={busy ? "Stop generating" : "Send question"}
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg accent-gradient-bg text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {busy ? (
                  <Square className="size-3.5" aria-hidden="true" />
                ) : (
                  <ArrowUp className="size-4" aria-hidden="true" />
                )}
              </button>
            </div>
            <p className="mt-2 text-center font-mono text-[10px] text-muted-foreground">
              Runs in your browser · grounded in the CV · nothing sent to a server
            </p>
          </form>
        </section>
      )}

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full accent-gradient-bg px-4 py-3 text-sm font-medium text-white shadow-lg shadow-[var(--accent-violet)]/25 transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          <Sparkles className="size-4" aria-hidden="true" />
          Ask my CV
        </button>
      )}
    </div>
  );
}
