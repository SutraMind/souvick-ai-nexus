import { useEffect, useState } from "react";

export function Typewriter({ words }: { words: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[index % words.length] ?? "";
    if (!deleting && text === current) {
      const hold = window.setTimeout(() => setDeleting(true), 1800);
      return () => window.clearTimeout(hold);
    }
    if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const step = window.setTimeout(
      () => {
        setText(
          deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1),
        );
      },
      deleting ? 35 : 65,
    );
    return () => window.clearTimeout(step);
  }, [text, deleting, index, words]);

  return (
    <span className="font-mono">
      <span className="accent-gradient-text">{text}</span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-pulse bg-[var(--accent-violet)]"
      />
      <span className="sr-only">{words.join(", ")}</span>
    </span>
  );
}
