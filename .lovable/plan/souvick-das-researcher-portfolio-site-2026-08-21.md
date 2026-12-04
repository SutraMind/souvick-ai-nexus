# Souvick Das — Researcher Portfolio Site

A dark-first, single-page academic/research portfolio: research-lab microsite crossed with a minimalist engineer portfolio.

## Stack note

Lovable builds on TanStack Start (React 19 + TypeScript + Tailwind v4 + Motion), not Next.js. Everything requested — App-Router-style file routing, SSR, per-route SEO metadata, `shadcn/ui`, data-driven content files — works the same way here. No functional compromise; only the framework name differs.

## Design direction

- Near-black base (#0a0a0f), layered surfaces, dot-grid texture, soft gradient glows behind section headers.
- Single accent: electric blue → violet gradient (#4f9dff → #7c5cff), used only on links, CTAs, hover states, active nav.
- Type: General Sans / Inter for body, JetBrains Mono for tags, metadata, section labels.
- Motion: scroll-triggered fade/slide-ins, typewriter hero tagline, hover-lift on cards, restrained low-opacity network-graph motif in the hero (nods to multi-agent systems, no stock AI art).
- Light-mode toggle in nav, persisted; all colors as semantic tokens so both themes stay clean.

## Sections (single page, smooth anchor scroll)

1. **Sticky nav** — Home · About · Research · Projects · Publications · Datasets · Skills · Contact, plus CV download button and theme toggle. Hamburger drawer on mobile.
2. **Hero** — "Souvick Das.", typewriter tagline cycling AI Compliance Researcher / RAG & Hallucination Detection / Multi-Agent AI Systems / Legal NLP, positioning line about SnT, two CTAs (View Research, Get in Touch), animated network-graph background.
3. **About** — 150–200 word bio (University of Luxembourg postdoc on norm-constrained multi-agent child-safe AI; prior postdoctoral researcher at SnT working on benchmarking of RAG systems in the legal domain and diagnostic RAG frameworks; Ca' Foscari code-aware vulnerability recon pipeline and multi-agent compliance framework; interests in normative reasoning, computational law, hallucination evaluation), your uploaded photo, location badge "Esch-sur-Alzette, Luxembourg", plus compact credential strip (PhD Univ. of Calcutta 2025, 13+ publications, Best Paper ACSS-2023).
4. **Research focus** — bento grid of 5 cards with icons: compliance & normative reasoning in multi-agent AI; RAG hallucination detection & evaluation; legal AI & computational law; child safety in conversational AI (FSM + LLM); multi-agent architectures.
5. **Projects** — cards with description, tech pills, status badge, outbound links: Norm-Constrained Multi-Agent AI for Child-Safe Systems; RAGChecker legal-RAG benchmark; GDPR_QA_dataset & Civil_QA_dataset; Code-Aware Vulnerability Analysis Pipeline (Ca' Foscari).
6. **Publications & Datasets** — clean sortable-looking academic table (Title / Venue / Year / Links), seeded from your CV: TOSEM 2025 multi-agent RAG compliance, JSS 2024 goal models, IEEE TSE 2023 app reviews, IEEE RE'23 zero-shot NER, SN Computer Science 2020 sentence embeddings, plus Hugging Face datasets as first-class entries with the HF icon.
7. **Skills** — pill rows grouped by Languages, AI/ML, Tools & Platforms, Domains, using the CV's real stack (LangChain, LangGraph, LlamaIndex, AutoGen, RAGChecker, RAGAS, Qdrant, Faiss, Neo4j, LangSmith, W&B, PyTorch, TensorFlow).
8. **Contact** — direct email button (souvick.das@uni.lu) plus icon links: LinkedIn (souvick-das-ai), GitHub (SutraMind), Hugging Face, Google Scholar. Short collaboration invite line.
9. **Footer** — copyright, build credit, back-to-top arrow.

## Content is data-driven

`src/data/` holds typed TS/JSON modules — `publications.ts`, `projects.ts`, `datasets.ts`, `skills.ts`, `research.ts`. Adding a paper or dataset means editing one array; no layout code touched. Everything seeded from your CV so the site is fully populated on first load.

## Technical details

- Routes: rewrite `src/routes/index.tsx` as the single-page site; sections as components under `src/components/sections/`.
- Design tokens (dark + light) defined in `src/styles.css`; fonts loaded via `<link>` in `__root.tsx`.
- `motion` for animation; `shadcn/ui` primitives for buttons, cards, badges, sheet (mobile nav).
- Your photo and CV PDF served through Lovable Assets (CDN pointers), not committed binaries.
- SEO: unique title/description, og:title/og:description/og:type, twitter:card, canonical; `Person` JSON-LD with affiliation and sameAs links to GitHub/LinkedIn/Scholar.
- Accessibility: semantic landmarks, ARIA labels on nav/toggle/icon links, visible focus rings, keyboard-navigable menu, `prefers-reduced-motion` respected.

## Assets received

Your headshots are in: the circular cropped portrait is used in the About section, and the wide SnT-building shot can back the hero or a section band at low opacity. Both served via Lovable Assets, along with your CV PDF for the download button.
