export const profile = {
  name: "Souvick Das",
  role: "Postdoctoral Researcher, AI/ML",
  institution: "University of Luxembourg",
  lab: "SnT — Interdisciplinary Centre for Security, Reliability and Trust",
  location: "Esch-sur-Alzette, Luxembourg",
  email: "souvick.das@uni.lu",
  positioning:
    "Postdoctoral Researcher at the University of Luxembourg — building norm-constrained, trustworthy AI for law, safety, and multi-agent systems.",
  taglines: [
    "AI Compliance Researcher",
    "RAG & Hallucination Detection",
    "Multi-Agent AI Systems",
    "Legal NLP",
  ],
  bio: [
    "I am a Postdoctoral Researcher at the University of Luxembourg, currently working on Norm-Constrained Multi-Agent AI for Child-Safe Systems — conversational agents whose behaviour is bounded by explicit, machine-checkable norms rather than prompt-level guardrails alone.",
    "Previously, as a postdoctoral researcher at SnT, I built fine-grained benchmarks for Retrieval-Augmented Generation in the legal domain and diagnostic RAG frameworks that localise where retrieval or generation breaks down. Before Luxembourg, I was a Research Associate at Ca' Foscari University in Venice, where I developed an LLM pipeline that ingests entire codebases — routes, controllers, data flow, authentication logic — to perform code-aware vulnerability reconnaissance, alongside a multi-agent framework for automated software compliance checking.",
    "My research sits at the intersection of normative reasoning, computational law, LLM hallucination evaluation, and child safety in conversational AI. I hold a Ph.D. in Computer Science from the University of Calcutta and have published 13+ articles across ACM TOSEM, IEEE TSE, JSS, and IEEE RE.",
  ],
  stats: [
    { value: "13+", label: "Publications" },
    { value: "6+", label: "Years in AI & SE research" },
    { value: "Ph.D.", label: "Univ. of Calcutta, 2025" },
    { value: "Best Paper", label: "ACSS 2023" },
  ],
  links: {
    github: "https://github.com/SutraMind",
    linkedin: "https://www.linkedin.com/in/souvick-das-ai/",
    scholar: "https://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en",
    huggingface: "https://huggingface.co/souvickdascmsa019",
  },
} as const;

export type ResearchArea = {
  id: string;
  title: string;
  description: string;
  icon: "shield" | "search" | "scale" | "heart" | "network";
  span?: "wide" | "tall";
};

export const researchAreas: ResearchArea[] = [
  {
    id: "compliance",
    title: "Compliance & Normative Reasoning in Multi-Agent AI",
    description:
      "Encoding regulations and social norms as machine-checkable constraints that multi-agent systems must satisfy at run time, not just at evaluation time.",
    icon: "shield",
    span: "wide",
  },
  {
    id: "hallucination",
    title: "RAG Hallucination Detection & Evaluation",
    description:
      "Claim-level benchmarks and diagnostic frameworks that separate retrieval failures from generation failures in high-stakes question answering.",
    icon: "search",
  },
  {
    id: "legal-ai",
    title: "Legal AI & Computational Law",
    description:
      "Representing statutory text — GDPR, civil law, regulatory requirements — in forms that language models can retrieve over faithfully.",
    icon: "scale",
  },
  {
    id: "child-safety",
    title: "Child Safety in Conversational AI",
    description:
      "Hybrid finite-state-machine and LLM architectures that keep dialogue with young users inside verifiable safety envelopes.",
    icon: "heart",
  },
  {
    id: "multi-agent",
    title: "Multi-Agent AI Architectures",
    description:
      "Collaborative agent topologies with human-in-the-loop validation for requirements inspection, compliance checking, and code analysis.",
    icon: "network",
    span: "wide",
  },
];

export type Project = {
  id: string;
  title: string;
  affiliation: string;
  status: "Active" | "Ongoing" | "Published" | "Released";
  description: string;
  tags: string[];
  links: { label: string; href: string; kind: "github" | "hf" | "paper" | "web" }[];
};

export const projects: Project[] = [
  {
    id: "norm-constrained",
    title: "Norm-Constrained Multi-Agent AI for Child-Safe Systems",
    affiliation: "University of Luxembourg",
    status: "Active",
    description:
      "Current postdoctoral project on compliance-aware, child-safe conversational agents. The architecture pairs a finite-state safety controller with LLM-driven dialogue, so every generated turn is checked against explicit normative constraints before it reaches the user. The goal is provable containment of unsafe behaviour without collapsing conversational quality.",
    tags: ["Multi-agent", "LLM safety", "Normative reasoning", "FSM + LLM", "Python"],
    links: [],
  },
  {
    id: "ragchecker",
    title: "Fine-grained Claim-level RAG Benchmark for Law",
    affiliation: "SnT, University of Luxembourg",
    status: "Ongoing",
    description:
      "A fine-grained English and French benchmark for evaluating legal RAG systems across expert and non-expert queries, together with a hallucination-assessment framework. Claim-level annotation makes it possible to attribute an error to retrieval or to generation, instead of scoring the pipeline as a black box.",
    tags: ["RAG", "RAGChecker", "RAGAS", "Legal NLP", "Benchmarking", "Evaluation"],
    links: [
      { label: "arXiv preprint", href: "https://arxiv.org/abs/2605.21071", kind: "paper" },
      { label: "Hugging Face", href: profile.links.huggingface, kind: "hf" },
    ],
  },
  {
    id: "legal-qa-datasets",
    title: "GDPR_QA_dataset & Civil_QA_dataset",
    affiliation: "Open datasets",
    status: "Released",
    description:
      "Paired legal question-answering datasets on Hugging Face comparing English long-article GDPR text against a shorter-form civil-law corpus. Used for RAG evaluation with length-adjusted justification narration, isolating how source-article length affects retrieval quality and answer faithfulness.",
    tags: ["Hugging Face", "GDPR", "Civil law", "QA dataset", "RAG evaluation"],
    links: [
      {
        label: "GDPR_QA_dataset",
        href: "https://huggingface.co/datasets/souvickdascmsa019/GDPR_QA_dataset",
        kind: "hf",
      },
      {
        label: "Civil_QA_dataset",
        href: "https://huggingface.co/datasets/souvickdascmsa019/Civil_QA_dataset",
        kind: "hf",
      },
    ],
  },
  {
    id: "goal-model-extraction",
    title: "Extracting Goal Models from Natural Language Requirements",
    affiliation: "Ca' Foscari University, Venice",
    status: "Published",
    description:
      "Requirement specifications — for legacy systems and modern ones alike — are still written in unstructured or semi-structured natural language, which makes formal analysis hard to adopt in practice. This work automates the bridge: an NLP pipeline reads plain-text specifications and derives goal models from them, recovering actors, goals, sub-goals and their decomposition and dependency relationships so requirements engineers get an analysable model without hand-building it. Published in the Journal of Systems and Software (Vol. 211, 111981).",
    tags: [
      "Requirements engineering",
      "Goal models",
      "NLP",
      "Model extraction",
      "Python",
    ],
    links: [
      {
        label: "JSS paper",
        href: "https://doi.org/10.1016/j.jss.2024.111981",
        kind: "paper",
      },
    ],
  },
];

export type Publication = {
  title: string;
  venue: string;
  type: "Journal" | "Conference" | "Dataset";
  year: number;
  links: { label: string; href: string; kind: "paper" | "hf" | "github" }[];
};

export const publications: Publication[] = [
  {
    title:
      "A Multi-Agent RAG Framework for Regulatory Compliance Checking of Software Requirements",
    venue: "ACM Transactions on Software Engineering and Methodology",
    type: "Journal",
    year: 2025,
    links: [{ label: "DOI", href: "https://doi.org/10.1145/3785472", kind: "paper" }],
  },
  {
    title: "Extracting Goal Models from Natural Language Requirement Specifications",
    venue: "Journal of Systems and Software, 211, 111981",
    type: "Journal",
    year: 2024,
    links: [
      { label: "DOI", href: "https://doi.org/10.1016/j.jss.2024.111981", kind: "paper" },
    ],
  },
  {
    title: "Driving the Technology Value Stream by Analyzing App Reviews",
    venue: "IEEE Transactions on Software Engineering, 49(7)",
    type: "Journal",
    year: 2023,
    links: [
      { label: "DOI", href: "https://doi.org/10.1109/TSE.2023.3270708", kind: "paper" },
    ],
  },
  {
    title:
      "Zero-shot Learning for Named Entity Recognition in Software Specification Documents",
    venue: "IEEE 31st International Requirements Engineering Conference (RE)",
    type: "Conference",
    year: 2023,
    links: [
      { label: "DOI", href: "https://doi.org/10.1109/RE57278.2023.00019", kind: "paper" },
    ],
  },
  {
    title: "Sentence Embedding Models for Similarity Detection of Software Requirements",
    venue: "SN Computer Science, Springer",
    type: "Journal",
    year: 2020,
    links: [
      {
        label: "DOI",
        href: "https://doi.org/10.1007/s42979-020-00427-1",
        kind: "paper",
      },
    ],
  },
];

export const datasets: Publication[] = [
  {
    title: "GDPR_QA_dataset",
    venue: "Hugging Face — legal QA over long-form GDPR articles",
    type: "Dataset",
    year: 2025,
    links: [
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/souvickdascmsa019/GDPR_QA_dataset",
        kind: "hf",
      },
    ],
  },
  {
    title: "Civil_QA_dataset",
    venue: "Hugging Face — short-form civil-law QA counterpart",
    type: "Dataset",
    year: 2025,
    links: [
      {
        label: "Hugging Face",
        href: "https://huggingface.co/datasets/souvickdascmsa019/Civil_QA_dataset",
        kind: "hf",
      },
    ],
  },
];

export const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "Java", "JavaScript / Node.js", "C++", "C", "Bash", "LaTeX"],
  },
  {
    label: "AI / ML",
    items: [
      "RAG & Agentic RAG",
      "Graph RAG / CRAG / KAG",
      "Multi-agent architectures",
      "LLM evaluation",
      "Fine-tuning (LoRA, QLoRA, SFT, DPO)",
      "Embedding fine-tuning",
      "Transformers & Seq2Seq",
      "MoE / MoA",
    ],
  },
  {
    label: "Tools & Platforms",
    items: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "LlamaIndex",
      "AutoGen",
      "RAGChecker",
      "RAGAS",
      "Qdrant",
      "FAISS",
      "Neo4j",
      "LangSmith",
      "Weights & Biases",
      "Hugging Face",
      "Docker",
      "Git & GitHub",
      "LM Studio",
      "Google Colab",
    ],
  },
  {
    label: "Domains",
    items: [
      "Legal NLP",
      "Compliance-as-code",
      "Requirements engineering",
      "Child-safety systems",
      "Software security",
      "IoT / ESP32 experimentation",
    ],
  },
] as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Projects", href: "#projects" },
  { label: "Publications", href: "#publications" },
  { label: "Datasets", href: "#datasets" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
