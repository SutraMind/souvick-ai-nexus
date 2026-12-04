import { createFileRoute } from "@tanstack/react-router";
import { getSiteContent } from "@/lib/content.functions";
import { SiteContentProvider } from "@/components/site-content-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Research } from "@/components/sections/research";
import { Projects } from "@/components/sections/projects";
import { Publications } from "@/components/sections/publications";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { ChatPanel } from "@/components/chat/chat-panel";

const title = "Souvick Das — AI Compliance & Legal RAG Researcher";
const description =
  "Postdoctoral researcher at the University of Luxembourg working on norm-constrained multi-agent AI, legal RAG benchmarking, hallucination detection, and child-safe conversational systems.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Souvick Das",
          jobTitle: "Postdoctoral Researcher",
          email: "mailto:souvick.das@uni.lu",
          affiliation: {
            "@type": "CollegeOrUniversity",
            name: "University of Luxembourg — SnT",
          },
          address: {
            "@type": "PostalAddress",
            addressLocality: "Esch-sur-Alzette",
            addressCountry: "LU",
          },
          knowsAbout: [
            "AI compliance",
            "Retrieval-Augmented Generation",
            "Hallucination detection",
            "Multi-agent AI systems",
            "Legal NLP",
          ],
          sameAs: [
            "https://github.com/SutraMind",
            "https://www.linkedin.com/in/souvick-das-ai/",
            "https://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en",
            "https://huggingface.co/souvickdascmsa019",
          ],
        }),
      },
    ],
  }),
  loader: () => getSiteContent(),
  component: Index,
});

function Index() {
  const content = Route.useLoaderData();
  return (
    <SiteContentProvider content={content}>
      <ThemeProvider>
        <a
          href="#about"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteNav />
        <main>
          <Hero />
          <About />
          <Research />
          <Projects />
          <Publications />
          <Skills />
          <Contact />
        </main>
        <SiteFooter />
        <ChatPanel />
      </ThemeProvider>
    </SiteContentProvider>
  );
}
