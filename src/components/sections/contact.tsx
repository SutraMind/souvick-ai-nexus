import { Github, Linkedin, Mail } from "lucide-react";
import { useSiteContent } from "@/components/site-content-provider";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { HuggingFaceIcon, ScholarIcon } from "@/components/icons";

export function Contact() {
  const { profile } = useSiteContent();
  const socials = [
    { label: "LinkedIn", href: profile.links.linkedin, Icon: Linkedin },
    { label: "GitHub", href: profile.links.github, Icon: Github },
    { label: "Hugging Face", href: profile.links.huggingface, Icon: HuggingFaceIcon },
    { label: "Google Scholar", href: profile.links.scholar, Icon: ScholarIcon },
  ];
  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <SectionHeading index="07" title="Contact" />

      <Reveal>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface p-8 sm:p-12">
          <div
            aria-hidden="true"
            className="accent-gradient-bg pointer-events-none absolute -top-24 -right-24 size-72 rounded-full opacity-20 blur-3xl"
          />
          <p className="relative max-w-xl text-lg leading-relaxed text-balance">
            {profile.contactBlurb}
          </p>

          <a
            href={`mailto:${profile.email}`}
            className="accent-gradient-bg relative mt-8 inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-medium text-white transition-transform hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:outline-none"
          >
            <Mail className="size-4" aria-hidden="true" />
            {profile.email}
          </a>

          <ul className="relative mt-8 flex flex-wrap gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2.5 text-xs text-muted-foreground transition-colors hover:border-[var(--accent-blue)] hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  <Icon className="size-4" aria-hidden="true" />
                  <span className="font-mono">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
