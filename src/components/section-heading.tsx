import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function SectionHeading({
  index,
  title,
  lead,
}: {
  index: string;
  title: string;
  lead?: ReactNode;
}) {
  return (
    <Reveal className="relative mb-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-0 h-56 w-72 rounded-full opacity-25 blur-[90px]"
        style={{
          backgroundImage:
            "linear-gradient(120deg, var(--accent-blue), var(--accent-violet))",
        }}
      />
      <p className="relative font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase">
        <span className="accent-gradient-text">{index}</span> — {title}
      </p>
      <h2 className="relative mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {title}
      </h2>
      {lead && (
        <p className="relative mt-4 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          {lead}
        </p>
      )}
    </Reveal>
  );
}
