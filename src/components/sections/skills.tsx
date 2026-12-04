import { useSiteContent } from "@/components/site-content-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export function Skills() {
  const { skillGroups } = useSiteContent();
  return (
    <section id="skills" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading index="06" title="Skills" />

      <div className="space-y-8">
        {skillGroups.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.06}>
            <div className="grid gap-4 border-t border-border pt-6 md:grid-cols-[180px_1fr]">
              <h3 className="font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="card-lift rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground hover:-translate-y-0.5 hover:border-[var(--accent-blue)]/60"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
