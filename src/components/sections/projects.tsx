import { ArrowUpRight, FileText, Github } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HuggingFaceIcon } from "@/components/icons";

const statusStyle: Record<string, string> = {
  Active: "text-[var(--accent-blue)] border-[var(--accent-blue)]/40",
  Ongoing: "text-[var(--accent-violet)] border-[var(--accent-violet)]/40",
  Published: "text-muted-foreground border-border",
  Released: "text-muted-foreground border-border",
};

export function Projects() {
  const { projects } = useSiteContent();
  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        index="03"
        title="Projects"
        lead="Systems and datasets built around compliance, evaluation, and safety of language-model pipelines."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.06}>
            <article className="card-lift flex h-full flex-col rounded-2xl border border-border bg-surface p-6 hover:-translate-y-1 hover:border-[var(--accent-violet)]/50 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <p className="font-mono text-[11px] tracking-wide text-muted-foreground">
                  {project.affiliation}
                </p>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wide uppercase ${statusStyle[project.status] ?? statusStyle["Published"]}`}
                >
                  {project.status}
                </span>
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-balance">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-border bg-surface-2 px-2 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              {project.links.length > 0 && (
                <div className="mt-6 flex flex-wrap gap-3 border-t border-border pt-5">
                  {project.links.map((link) => (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground transition-colors hover:text-[var(--accent-blue)]"
                    >
                      {link.kind === "github" && (
                        <Github className="size-3.5" aria-hidden="true" />
                      )}
                      {link.kind === "hf" && (
                        <HuggingFaceIcon className="size-3.5" />
                      )}
                      {link.kind === "paper" && (
                        <FileText className="size-3.5" aria-hidden="true" />
                      )}
                      {link.label}
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
