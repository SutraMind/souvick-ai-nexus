import { Heart, Network, Scale, Search, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

const icons: Record<string, LucideIcon> = {
  shield: ShieldCheck,
  search: Search,
  scale: Scale,
  heart: Heart,
  network: Network,
};

export function Research() {
  const { researchAreas } = useSiteContent();
  return (
    <section id="research" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading
        index="02"
        title="Research Focus"
        lead="Five threads that connect normative reasoning, retrieval-augmented generation, and the safety of agentic systems in regulated domains."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {researchAreas.map((area, i) => {
          const Icon = icons[area.icon] ?? Network;
          return (
            <Reveal
              key={area.id}
              delay={i * 0.06}
              className={area.span === "wide" ? "lg:col-span-3" : "lg:col-span-2"}
            >
              <article className="card-lift group relative h-full overflow-hidden rounded-2xl border border-border bg-surface p-6 hover:-translate-y-1 hover:border-[var(--accent-blue)]/50">
                <div
                  aria-hidden="true"
                  className="accent-gradient-bg pointer-events-none absolute -top-16 -right-16 size-40 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-25"
                />
                <span className="accent-gradient-bg inline-flex size-10 items-center justify-center rounded-xl text-white">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="relative mt-5 text-base font-semibold tracking-tight text-balance">
                  {area.title}
                </h3>
                <p className="relative mt-2.5 text-sm leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
