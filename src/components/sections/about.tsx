import { MapPin } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import portrait from "@/assets/souvick-portrait.jpeg.asset.json";

export function About() {
  const { profile } = useSiteContent();
  return (
    <section id="about" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading index="01" title="About" />

      <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
        <Reveal>
          <div className="relative mx-auto w-56 lg:mx-0 lg:w-full">
            <div
              aria-hidden="true"
              className="accent-gradient-bg absolute -inset-1 rounded-full opacity-40 blur-xl"
            />
            <img
              src={portrait.url}
              alt="Portrait of Souvick Das"
              width={400}
              height={400}
              loading="lazy"
              decoding="async"
              className="relative aspect-square w-full rounded-full border-2 border-border object-cover object-center"
            />
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-muted-foreground">
              <MapPin className="size-3" aria-hidden="true" />
              {profile.location}
            </p>
          </div>
        </Reveal>

        <div className="space-y-5">
          {profile.bio.map((paragraph, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-[15px] leading-[1.85] text-muted-foreground">
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <div className="mt-8 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              <div className="bg-surface p-5">
                <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Current
                </p>
                <p className="mt-2 text-sm font-medium">
                  {profile.currentRole.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {profile.currentRole.subtitle}
                </p>
              </div>
              <div className="bg-surface p-5">
                <p className="font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Previously
                </p>
                <p className="mt-2 text-sm font-medium">
                  {profile.previousRole.title}
                </p>
                <p className="text-sm text-muted-foreground">
                  {profile.previousRole.subtitle}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

