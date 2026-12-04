# Souvick Das — AI Compliance & Legal RAG Researcher

Personal research site of **Souvick Das**, Postdoctoral Researcher at the University of Luxembourg (SnT — Interdisciplinary Centre for Security, Reliability and Trust).

Live site: **https://sutramind.github.io/**

## About me

I build norm-constrained, trustworthy AI for law, safety, and multi-agent systems. My work sits at the intersection of normative reasoning, computational law, LLM hallucination evaluation, and child safety in conversational AI — with a Ph.D. in Computer Science from the University of Calcutta and 13+ publications across ACM TOSEM, IEEE TSE, JSS, and IEEE RE.

What the site covers:

- **Research** — compliance and normative reasoning in multi-agent AI, RAG hallucination detection and evaluation, legal AI and computational law, child safety in conversational AI, multi-agent architectures.
- **Projects** — norm-constrained multi-agent AI for child-safe systems, a fine-grained claim-level RAG benchmark for law, the GDPR_QA and Civil_QA datasets, and goal-model extraction from natural-language requirements.
- **Publications & datasets** — journal and conference papers plus the released legal QA datasets.
- **Skills & contact** — tooling overview and links to GitHub, LinkedIn, Google Scholar, and Hugging Face.

All page copy lives in `src/data/site.ts`, so the content can be edited in one place.

## Built with

- React 19 + TypeScript
- TanStack Start (SSR) and TanStack Router
- Tailwind CSS v4
- Supabase — optional sign-in and content storage for the private admin editor
- Vite

## Run locally

Node.js 20+ and npm are required.

```sh
git clone https://github.com/SutraMind/souvick-ai-nexus.git
cd souvick-ai-nexus
npm install
npm run dev
```

Scripts:

```sh
npm run dev       # local development server
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint
npm run format    # format with Prettier
```

## Content editor

`/auth` + `/admin` provide a private, sign-in-protected editor backed by Supabase. It needs these environment variables:

```sh
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Without them the public site still renders from the static content in `src/data/`.

## Deployment

- **Server / SSR hosting** — `npm run build` produces `.output/` for any Node host.
- **Static hosting (GitHub Pages)** — `npx vite build --config vite.pages.config.ts`, then prerender the emitted Node server to static HTML. The published copy of this site lives at https://sutramind.github.io/.

On a static host there is no server, so sign-in and the `/admin` editor are unavailable and the published pages are a build-time snapshot of the content.

## Contact

- Email — [souvick.das@uni.lu](mailto:souvick.das@uni.lu)
- GitHub — [github.com/SutraMind](https://github.com/SutraMind)
- Google Scholar — [Souvick Das](https://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en)
- LinkedIn — [souvick-das-ai](https://www.linkedin.com/in/souvick-das-ai/)
- Hugging Face — [souvickdascmsa019](https://huggingface.co/souvickdascmsa019)
