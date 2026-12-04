import { ArrowUpRight, FileText } from "lucide-react";
import type { Publication } from "@/lib/site-content";
import { useSiteContent } from "@/components/site-content-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HuggingFaceIcon } from "@/components/icons";

function EntryList({ entries }: { entries: Publication[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <div className="hidden grid-cols-[1fr_220px_70px_130px] gap-4 border-b border-border bg-surface-2 px-5 py-3 font-mono text-[11px] tracking-wide text-muted-foreground uppercase md:grid">
        <span>Title</span>
        <span>Venue / Type</span>
        <span>Year</span>
        <span>Links</span>
      </div>
      <ul>
        {entries.map((entry, i) => (
          <li
            key={entry.title}
            className={`grid gap-2 bg-surface px-5 py-5 transition-colors hover:bg-surface-2 md:grid-cols-[1fr_220px_70px_130px] md:items-start md:gap-4 ${
              i > 0 ? "border-t border-border" : ""
            }`}
          >
            <p className="text-sm leading-snug font-medium text-balance">
              {entry.title}
            </p>
            <p className="text-xs leading-relaxed text-muted-foreground">
              {entry.venue}
              <span className="mt-1 block font-mono text-[10px] tracking-wide uppercase opacity-70">
                {entry.type}
              </span>
            </p>
            <p className="font-mono text-xs text-muted-foreground">{entry.year}</p>
            <div className="flex flex-wrap gap-3">
              {entry.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${link.label} — ${entry.title}`}
                  className="inline-flex items-center gap-1.5 text-xs text-foreground transition-colors hover:text-[var(--accent-blue)]"
                >
                  {link.kind === "hf" ? (
                    <HuggingFaceIcon className="size-3.5" />
                  ) : (
                    <FileText className="size-3.5" aria-hidden="true" />
                  )}
                  {link.label}
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                </a>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Publications() {
  const { publications, datasets, profile } = useSiteContent();
  return (
    <>
      <section
        id="publications"
        className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8"
      >
        <SectionHeading
          index="04"
          title="Publications"
          lead="Selected peer-reviewed work across software engineering, requirements engineering, and applied NLP."
        />
        <Reveal>
          <EntryList entries={publications} />
        </Reveal>
        <Reveal delay={0.1}>
          <a
            href={profile.links.scholar}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Full list on Google Scholar
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        </Reveal>
      </section>

      <section id="datasets" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <SectionHeading
          index="05"
          title="Datasets"
          lead="Openly released legal question-answering resources for benchmarking retrieval-augmented generation."
        />
        <Reveal>
          <EntryList entries={datasets} />
        </Reveal>
      </section>
    </>
  );
}
