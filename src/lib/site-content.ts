import { z } from "zod";
import {
  profile as defaultProfile,
  researchAreas as defaultResearchAreas,
  projects as defaultProjects,
  publications as defaultPublications,
  datasets as defaultDatasets,
  skillGroups as defaultSkillGroups,
  navItems as defaultNavItems,
} from "@/data/site";

export const linkSchema = z.object({
  label: z.string().min(1).max(80),
  href: z.string().min(1).max(500),
  kind: z.enum(["github", "hf", "paper", "doi", "link"]).default("link"),
});

export const researchAreaSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().min(1).max(200),
  description: z.string().max(1200),
  icon: z.enum(["shield", "search", "scale", "heart", "network"]),
  span: z.enum(["wide", "normal"]).default("normal"),
});

export const projectSchema = z.object({
  id: z.string().min(1).max(60),
  title: z.string().min(1).max(220),
  affiliation: z.string().max(160),
  status: z.string().max(40),
  description: z.string().max(2000),
  tags: z.array(z.string().max(60)).max(30),
  links: z.array(linkSchema).max(10),
});

export const publicationSchema = z.object({
  title: z.string().min(1).max(400),
  venue: z.string().max(300),
  type: z.string().max(80),
  year: z.union([z.string(), z.number()]).transform((v) => String(v)),
  links: z.array(linkSchema).max(10),
});

export const skillGroupSchema = z.object({
  label: z.string().min(1).max(80),
  items: z.array(z.string().max(60)).max(60),
});

export const navItemSchema = z.object({
  label: z.string().min(1).max(40),
  href: z.string().min(1).max(120),
});

export const profileSchema = z.object({
  name: z.string().min(1).max(120),
  role: z.string().max(160),
  institution: z.string().max(160),
  lab: z.string().max(200),
  location: z.string().max(160),
  email: z.string().email().max(200),
  positioning: z.string().max(800),
  taglines: z.array(z.string().max(120)).max(12),
  bio: z.array(z.string().max(3000)).max(12),
  stats: z
    .array(z.object({ value: z.string().max(40), label: z.string().max(80) }))
    .max(8),
  links: z.object({
    github: z.string().max(300),
    linkedin: z.string().max(300),
    scholar: z.string().max(300),
    huggingface: z.string().max(300),
  }),
  currentRole: z.object({
    title: z.string().max(200),
    subtitle: z.string().max(300),
  }),
  previousRole: z.object({
    title: z.string().max(200),
    subtitle: z.string().max(300),
  }),
  contactBlurb: z.string().max(800),
});

export const siteContentSchema = z.object({
  profile: profileSchema,
  researchAreas: z.array(researchAreaSchema).max(24),
  projects: z.array(projectSchema).max(40),
  publications: z.array(publicationSchema).max(200),
  datasets: z.array(publicationSchema).max(100),
  skillGroups: z.array(skillGroupSchema).max(20),
  navItems: z.array(navItemSchema).max(16),
});

export type ContentLink = z.infer<typeof linkSchema>;
export type ResearchArea = z.infer<typeof researchAreaSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type NavItem = z.infer<typeof navItemSchema>;
export type SiteProfile = z.infer<typeof profileSchema>;
export type SiteContent = z.infer<typeof siteContentSchema>;

export const defaultSiteContent: SiteContent = {
  profile: {
    name: defaultProfile.name,
    role: defaultProfile.role,
    institution: defaultProfile.institution,
    lab: defaultProfile.lab,
    location: defaultProfile.location,
    email: defaultProfile.email,
    positioning: defaultProfile.positioning,
    taglines: [...defaultProfile.taglines],
    bio: [...defaultProfile.bio],
    stats: defaultProfile.stats.map((s) => ({ value: s.value, label: s.label })),
    links: { ...defaultProfile.links },
    currentRole: {
      title: "Postdoctoral Researcher, FSTM, University of Luxembourg",
      subtitle: "Norm-Constrained Multi-Agent AI for Child-Safe Systems",
    },
    previousRole: {
      title: "Postdoctoral Researcher, SnT, University of Luxembourg",
      subtitle: "Legal RAG benchmarking & diagnostic RAG frameworks",
    },
    contactBlurb:
      "Open to collaboration on trustworthy AI, legal NLP, and child-safety research — and to conversations with teams working on evaluation of high-stakes language systems.",
  },
  researchAreas: defaultResearchAreas.map((a) => ({
    id: a.id,
    title: a.title,
    description: a.description,
    icon: a.icon,
    span: a.span === "wide" ? ("wide" as const) : ("normal" as const),
  })),
  projects: defaultProjects.map((p) => ({
    id: p.id,
    title: p.title,
    affiliation: p.affiliation,
    status: p.status,
    description: p.description,
    tags: [...p.tags],
    links: p.links.map((l) => ({
      label: l.label,
      href: l.href,
      kind: (l.kind ?? "link") as ContentLink["kind"],
    })),
  })),
  publications: defaultPublications.map((p) => ({
    title: p.title,
    venue: p.venue,
    type: p.type,
    year: String(p.year),
    links: p.links.map((l) => ({
      label: l.label,
      href: l.href,
      kind: (l.kind ?? "link") as ContentLink["kind"],
    })),
  })),
  datasets: defaultDatasets.map((p) => ({
    title: p.title,
    venue: p.venue,
    type: p.type,
    year: String(p.year),
    links: p.links.map((l) => ({
      label: l.label,
      href: l.href,
      kind: (l.kind ?? "link") as ContentLink["kind"],
    })),
  })),
  skillGroups: defaultSkillGroups.map((g) => ({
    label: g.label,
    items: [...g.items],
  })),
  navItems: defaultNavItems.map((n) => ({ label: n.label, href: n.href })),
};

export function parseSiteContent(value: unknown): SiteContent {
  const result = siteContentSchema.safeParse(value);
  return result.success ? result.data : defaultSiteContent;
}

export const emptyProject: Project = {
  id: "new-project",
  title: "New project",
  affiliation: "",
  status: "Active",
  description: "",
  tags: [],
  links: [],
};

export const emptyResearchArea: ResearchArea = {
  id: "new-area",
  title: "New research area",
  description: "",
  icon: "network",
  span: "normal",
};

export const emptyPublication: Publication = {
  title: "New entry",
  venue: "",
  type: "Journal",
  year: String(new Date().getFullYear()),
  links: [],
};
