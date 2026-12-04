//#endregion
//#region src/lib/rag/corpus.ts
var SOURCES = /* #__PURE__ */ Object.assign({ "../../../content/cv.md": "# Souvick Das — Curriculum Vitae\n\n## Profile\n\nSouvick Das is a Postdoctoral Researcher in AI/ML at the University of Luxembourg. He works on\nnorm-constrained, trustworthy AI for law, safety, and multi-agent systems. His research sits at the\nintersection of normative reasoning, computational law, LLM hallucination evaluation, and child\nsafety in conversational AI.\n\nHe holds a Ph.D. in Computer Science from the University of Calcutta, completed in 2025. He has more\nthan six years of research experience in AI and software engineering, with 13+ peer-reviewed\npublications across venues including ACM TOSEM, IEEE TSE, the Journal of Systems and Software, and\nIEEE RE.\n\nContact: souvick.das@uni.lu. Based in Esch-sur-Alzette, Luxembourg.\n\n## Current position\n\nPostdoctoral Researcher, Faculty of Science, Technology and Medicine (FSTM), University of\nLuxembourg. Project: Norm-Constrained Multi-Agent AI for Child-Safe Systems. The work builds\nconversational agents whose behaviour is bounded by explicit, machine-checkable norms rather than\nprompt-level guardrails alone.\n\n## Previous positions\n\nBefore joining FSTM, he was a Postdoctoral Researcher at SnT, the Interdisciplinary Centre for\nSecurity, Reliability and Trust, University of Luxembourg. Before that he was a Research Associate\nat Ca' Foscari University in Venice, Italy.\n\nAt SnT he built fine-grained benchmarks for Retrieval-Augmented Generation in the legal domain, and\ndiagnostic RAG frameworks that localise where retrieval or generation breaks down. At Ca' Foscari\nUniversity in Venice he developed an LLM pipeline that ingests entire codebases — routes,\ncontrollers, data flow, authentication logic — to perform code-aware vulnerability reconnaissance,\nalongside a multi-agent framework for automated software compliance checking.\n\nSo his career path before Luxembourg was: Research Associate at Ca' Foscari University in Venice,\nthen a Ph.D. in Computer Science at the University of Calcutta, completed in 2025.\n\n## Education\n\nPh.D. in Computer Science, University of Calcutta, completed in 2025.\n\n## Research areas\n\nCompliance and normative reasoning in multi-agent AI: encoding regulations and social norms as\nmachine-checkable constraints that multi-agent systems must satisfy at run time, not only at\nevaluation time.\n\nRAG hallucination detection and evaluation: claim-level benchmarks and diagnostic frameworks that\nseparate retrieval failures from generation failures in high-stakes question answering.\n\nLegal AI and computational law: representing statutory text such as GDPR, civil law, and regulatory\nrequirements in forms that language models can retrieve over faithfully.\n\nChild safety in conversational AI: hybrid finite-state-machine and LLM architectures that keep\ndialogue with young users inside verifiable safety envelopes.\n\nMulti-agent AI architectures: collaborative agent topologies with human-in-the-loop validation for\nrequirements inspection, compliance checking, and code analysis.\n\n## Projects\n\nNorm-Constrained Multi-Agent AI for Child-Safe Systems (University of Luxembourg, active): a\ncompliance-aware, child-safe conversational agent architecture that pairs a finite-state safety\ncontroller with LLM-driven dialogue, so every generated turn is checked against explicit normative\nconstraints before it reaches the user. The goal is provable containment of unsafe behaviour without\ncollapsing conversational quality. Tags: multi-agent, LLM safety, normative reasoning, FSM + LLM,\nPython.\n\nFine-grained Claim-level RAG Benchmark for Law (SnT, University of Luxembourg, ongoing): a\nfine-grained English and French benchmark for evaluating legal RAG systems across expert and\nnon-expert queries, together with a hallucination-assessment framework. Claim-level annotation makes\nit possible to attribute an error to retrieval or to generation instead of scoring the pipeline as a\nblack box. Tools include RAGChecker and RAGAS. arXiv preprint: https://arxiv.org/abs/2605.21071\n\nGDPR_QA_dataset and Civil_QA_dataset (open datasets on Hugging Face): paired legal\nquestion-answering datasets comparing English long-article GDPR text against a shorter-form\ncivil-law corpus. They are used for RAG evaluation with length-adjusted justification narration,\nisolating how source-article length affects retrieval quality and answer faithfulness.\n\nExtracting Goal Models from Natural Language Requirements (Ca' Foscari University, published):\nrequirement specifications are still written in unstructured or semi-structured natural language,\nwhich makes formal analysis hard to adopt in practice. This work automates the bridge: an NLP\npipeline reads plain-text specifications and derives goal models from them, recovering actors,\ngoals, sub-goals and their decomposition and dependency relationships, so requirements engineers get\nan analysable model without hand-building it. Published in the Journal of Systems and Software,\nvolume 211, article 111981.\n\n## Publications\n\n2025, ACM Transactions on Software Engineering and Methodology (ACM TOSEM): \"A Multi-Agent RAG\nFramework for Regulatory Compliance Checking of Software Requirements\". The paper presents a\nmulti-agent retrieval-augmented generation framework that checks software requirement specifications\nagainst regulatory requirements, so that compliance checking of requirements can be automated rather\nthan done by hand. This is his most recent journal paper. DOI 10.1145/3785472.\n\n2024, Journal of Systems and Software, volume 211, article 111981: \"Extracting Goal Models from\nNatural Language Requirement Specifications\". The paper derives goal models — actors, goals,\nsub-goals, and their decomposition and dependency relations — automatically from plain-text\nrequirement specifications using an NLP pipeline, so the resulting model can be analysed without\nbeing hand-built. DOI 10.1016/j.jss.2024.111981.\n\n2023, IEEE Transactions on Software Engineering, 49(7): \"Driving the Technology Value Stream by\nAnalyzing App Reviews\". The paper analyses user reviews of mobile apps to inform the technology\nvalue stream. This is the paper that won the Best Paper award at ACSS 2023. DOI\n10.1109/TSE.2023.3270708.\n\n2023, IEEE 31st International Requirements Engineering Conference (IEEE RE): \"Zero-shot Learning for\nNamed Entity Recognition in Software Specification Documents\". The paper applies zero-shot learning\nto named entity recognition in software specification documents. DOI 10.1109/RE57278.2023.00019.\n\n2020, SN Computer Science, Springer: \"Sentence Embedding Models for Similarity Detection of\nSoftware Requirements\". The paper studies sentence embedding models for detecting similarity between\nsoftware requirements. DOI 10.1007/s42979-020-00427-1.\n\nThe list above is a selection; he has 13+ peer-reviewed publications in total, and the full list is\non Google Scholar (https://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en).\n\n## Awards\n\nBest Paper award at ACSS 2023, for the paper \"Driving the Technology Value Stream by Analyzing App\nReviews\", which was published in IEEE Transactions on Software Engineering in 2023. This is his only\naward on record in the CV.\n\n## Datasets\n\nHe has released two datasets on Hugging Face: GDPR_QA_dataset (2025), for legal question answering\nover long-form GDPR articles, and Civil_QA_dataset (2025), the short-form civil-law QA counterpart.\nBoth are published under the Hugging Face account souvickdascmsa019\n(https://huggingface.co/souvickdascmsa019).\n\n## Technical skills\n\nProgramming languages he uses: Python, Java, JavaScript and Node.js, C++, C, Bash, and LaTeX.\n\nAI and machine learning skills: RAG and agentic RAG, Graph RAG, CRAG and KAG, multi-agent\narchitectures, LLM evaluation, fine-tuning with LoRA, QLoRA, SFT and DPO, embedding fine-tuning,\ntransformers and sequence-to-sequence models, mixture-of-experts and mixture-of-agents.\n\nTools and frameworks he uses: PyTorch, TensorFlow, LangChain, LangGraph, LlamaIndex, AutoGen,\nRAGChecker, RAGAS, Qdrant, FAISS, Neo4j, LangSmith, Weights and Biases, Hugging Face, Docker, Git and\nGitHub, LM Studio, and Google Colab.\n\nApplication domains: legal NLP, compliance-as-code, requirements engineering, child-safety systems,\nsoftware security, and IoT / ESP32 experimentation.\n\n## Collaboration and contact\n\nHe is open to collaboration on trustworthy AI, legal NLP, and child-safety research, and to\nconversations with teams working on evaluation of high-stakes language systems. The best way to reach\nhim is email: souvick.das@uni.lu.\n\nLinks: GitHub https://github.com/SutraMind — LinkedIn\nhttps://www.linkedin.com/in/souvick-das-ai/ — Google Scholar\nhttps://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en — Hugging Face\nhttps://huggingface.co/souvickdascmsa019\n" });
/** Roughly the amount of prose one excerpt should carry into the prompt. */
var CHUNK_TARGET = 700;
function slugify(value) {
	return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
function chunkSection(body, target) {
	const paragraphs = body.split(/\n{2,}/).map((p) => p.replace(/\s+/g, " ").trim()).filter(Boolean);
	const chunks = [];
	let current = "";
	for (const paragraph of paragraphs) {
		if (!current) {
			current = paragraph;
			continue;
		}
		if (current.length + paragraph.length + 2 <= target) {
			current = `${current} ${paragraph}`;
			continue;
		}
		chunks.push(current);
		current = paragraph;
	}
	if (current) chunks.push(current);
	return chunks;
}
function parseDocument(path, raw) {
	const doc = (path.split("/").pop() ?? "document.md").replace(/\.md$/i, "");
	const lines = raw.split(/\r?\n/);
	let docTitle = doc;
	let heading = "Overview";
	let body = [];
	const sections = [];
	const flush = () => {
		if (body.join("").trim()) sections.push({
			heading,
			body: body.join("\n")
		});
		body = [];
	};
	for (const line of lines) {
		if (/^#\s+/.test(line)) {
			docTitle = line.replace(/^#\s+/, "").trim();
			continue;
		}
		if (/^##\s+/.test(line)) {
			flush();
			heading = line.replace(/^##\s+/, "").trim();
			continue;
		}
		body.push(line);
	}
	flush();
	return sections.flatMap((section) => chunkSection(section.body, CHUNK_TARGET).map((text, index) => ({
		id: `${doc}:${slugify(section.heading)}:${index}`,
		doc,
		section: section.heading,
		title: docTitle,
		text
	})));
}
function buildChunks() {
	return Object.entries(SOURCES).sort(([a], [b]) => a.localeCompare(b)).flatMap(([path, raw]) => parseDocument(path, raw));
}
var ragChunks = buildChunks();
[...new Set(ragChunks.map((chunk) => chunk.doc))];
//#endregion
//#region src/lib/rag/retrieval.ts
/**
* Keyword (BM25) retrieval over the CV chunks.
*
* Runs entirely in the browser: no embedding model, no network calls, no server.
* Section headings are indexed twice so "publication"-style questions retrieve the
* matching section even when the paragraph itself never repeats the word.
*/
var K1 = 1.4;
var B = .72;
var HEADING_WEIGHT = 2;
var STOP_WORDS = /* @__PURE__ */ new Set([
	"a",
	"about",
	"after",
	"all",
	"also",
	"am",
	"an",
	"and",
	"any",
	"are",
	"as",
	"at",
	"be",
	"been",
	"being",
	"but",
	"by",
	"can",
	"could",
	"did",
	"do",
	"does",
	"doing",
	"done",
	"for",
	"from",
	"had",
	"has",
	"have",
	"having",
	"he",
	"her",
	"here",
	"hers",
	"him",
	"his",
	"how",
	"i",
	"if",
	"in",
	"into",
	"is",
	"it",
	"its",
	"just",
	"me",
	"more",
	"most",
	"my",
	"of",
	"on",
	"or",
	"our",
	"out",
	"over",
	"please",
	"she",
	"should",
	"so",
	"some",
	"such",
	"tell",
	"than",
	"that",
	"the",
	"their",
	"them",
	"then",
	"there",
	"these",
	"they",
	"this",
	"those",
	"through",
	"to",
	"too",
	"under",
	"up",
	"us",
	"very",
	"was",
	"we",
	"were",
	"what",
	"when",
	"where",
	"which",
	"who",
	"whom",
	"why",
	"will",
	"with",
	"would",
	"you",
	"your",
	"souvick"
]);
/** Very light stemmer — enough to match "working"/"work" or "papers"/"paper". */
function stem(token) {
	if (token.length > 5 && token.endsWith("ing")) return token.slice(0, -3);
	if (token.length > 4 && token.endsWith("ed")) return token.slice(0, -2);
	if (token.length > 3 && token.endsWith("s")) return token.slice(0, -1);
	return token;
}
/** Query-side vocabulary bridge, so natural questions hit the CV's wording. */
var SYNONYMS = {
	work: [
		"research",
		"project",
		"position"
	],
	current: [
		"current",
		"now",
		"active",
		"ongoing"
	],
	paper: [
		"publication",
		"journal",
		"conference",
		"doi"
	],
	publication: ["paper", "venue"],
	award: [
		"award",
		"best",
		"paper",
		"recognition"
	],
	dataset: [
		"dataset",
		"hugging",
		"data"
	],
	tool: [
		"tool",
		"framework",
		"platform",
		"library"
	],
	framework: [
		"framework",
		"tool",
		"library"
	],
	phd: [
		"phd",
		"education",
		"doctorate",
		"university"
	],
	education: [
		"education",
		"phd",
		"degree",
		"university"
	],
	contact: [
		"contact",
		"email",
		"collaboration",
		"reach"
	],
	job: [
		"position",
		"role",
		"researcher"
	],
	skill: [
		"skill",
		"language",
		"tool",
		"domain"
	],
	project: [
		"project",
		"work",
		"system"
	],
	past: [
		"previous",
		"before",
		"prior"
	],
	before: [
		"previous",
		"prior",
		"past"
	],
	cover: [
		"cover",
		"about",
		"present",
		"presents",
		"paper"
	],
	about: [
		"about",
		"present",
		"cover"
	]
};
function tokenize(input) {
	return input.toLowerCase().replace(/\bph\.?\s?d\.?/g, "phd").replace(/[^a-z0-9\s-]/g, " ").split(/[\s-]+/).map((token) => token.trim()).filter((token) => token.length > 1 && !STOP_WORDS.has(token)).map(stem);
}
function expand(terms) {
	const expanded = new Set(terms);
	for (const term of terms) for (const extra of SYNONYMS[term] ?? []) expanded.add(extra);
	return [...expanded];
}
var cachedIndex = null;
function buildIndex() {
	const termFrequencies = [];
	const documentFrequency = /* @__PURE__ */ new Map();
	const lengths = [];
	for (const chunk of ragChunks) {
		const tokens = [...Array.from({ length: HEADING_WEIGHT }, () => tokenize(`${chunk.section} ${chunk.title}`)).flat(), ...tokenize(chunk.text)];
		const frequencies = /* @__PURE__ */ new Map();
		for (const token of tokens) frequencies.set(token, (frequencies.get(token) ?? 0) + 1);
		termFrequencies.push(frequencies);
		lengths.push(tokens.length);
		for (const term of frequencies.keys()) documentFrequency.set(term, (documentFrequency.get(term) ?? 0) + 1);
	}
	const total = lengths.reduce((sum, length) => sum + length, 0);
	return {
		termFrequencies,
		documentFrequency,
		lengths,
		averageLength: lengths.length ? total / lengths.length : 1
	};
}
function getIndex() {
	cachedIndex ??= buildIndex();
	return cachedIndex;
}
function idf(term, index) {
	const df = index.documentFrequency.get(term) ?? 0;
	return Math.log(1 + (ragChunks.length - df + .5) / (df + .5));
}
function retrieve(query, limit = 4) {
	const terms = expand([...new Set(tokenize(query))]);
	if (!terms.length || !ragChunks.length) return [];
	const index = getIndex();
	const ranked = ragChunks.map((chunk, i) => {
		const frequencies = index.termFrequencies[i] ?? /* @__PURE__ */ new Map();
		const length = index.lengths[i] ?? 0;
		let score = 0;
		for (const term of terms) {
			const tf = frequencies.get(term);
			if (!tf) continue;
			const denominator = tf + K1 * (.28 + B * length / index.averageLength);
			score += idf(term, index) * (tf * 2.4 / denominator);
		}
		return {
			chunk,
			score
		};
	}).filter((entry) => entry.score > 0).sort((a, b) => b.score - a.score);
	const strongest = ranked[0]?.score ?? 0;
	return ranked.filter((entry) => entry.score >= strongest * .55).slice(0, limit).map((entry) => ({
		...entry.chunk,
		score: Number(entry.score.toFixed(3))
	}));
}
//#endregion
//#region src/lib/rag/prompt.ts
var MAX_CONTEXT_CHARS = 2600;
var SYSTEM_PROMPT = [
	"You answer questions about Souvick Das using only the numbered CV excerpts supplied with each question.",
	"",
	"Rules:",
	"1. The excerpts are the only source of truth. Never add a fact, name, venue, year or award that is not written in them.",
	"2. Never combine details from two excerpts into one claim, and never reword a venue or award name into another one.",
	"3. Always answer in the third person about Souvick.",
	"4. If the excerpts do not answer the question, reply exactly:",
	`"That detail isn't in the CV — you can ask Souvick directly at souvick.das@uni.lu."`,
	"5. Answer in one to three short sentences of plain prose. No lists, no headings, no citation markers.",
	"6. If the question asks about a specific paper or project, describe that item itself; never reply by pointing to Google Scholar or another source.",
	"",
	"Example",
	"Excerpts:",
	"[1] Datasets — He has released two datasets on Hugging Face: GDPR_QA_dataset and Civil_QA_dataset.",
	"Question: Which datasets has he released?",
	"Answer: He has released two datasets on Hugging Face, GDPR_QA_dataset and Civil_QA_dataset."
].join("\n");
function buildContext(chunks) {
	let used = 0;
	const blocks = [];
	for (const [index, chunk] of chunks.entries()) {
		const body = chunk.text.length > 900 ? `${chunk.text.slice(0, 900).trim()}…` : chunk.text;
		if (used + body.length > MAX_CONTEXT_CHARS && blocks.length) break;
		used += body.length;
		blocks.push(`[${index + 1}] ${chunk.section} — ${body}`);
	}
	return blocks.join("\n\n");
}
function buildMessages(question, chunks) {
	const context = buildContext(chunks);
	const user = context ? `CV excerpts:\n\n${context}\n\nQuestion: ${question}\nAnswer:` : `No CV excerpt matched this question.\n\nQuestion: ${question}\nAnswer:`;
	return [{
		role: "system",
		content: SYSTEM_PROMPT
	}, {
		role: "user",
		content: user
	}];
}
/**
* Cheap guard against fabricated years: every year in the answer must appear in the
* excerpts the model was given, otherwise the answer is replaced by a direct quote.
*/
function looksGrounded(answer, chunks) {
	const context = buildContext(chunks);
	const normalized = answer.replace(/[\u201c\u201d]/g, "\"");
	if (!(normalized.match(/\b(?:19|20)\d{2}\b/g) ?? []).every((year) => context.includes(year))) return false;
	return (normalized.match(/"([^"]{12,})"/g) ?? []).every((quote) => context.includes(quote));
}
//#endregion
//#region .rag-check.mts
var questions = [
	"What does his 2025 ACM TOSEM paper cover?",
	"Tell me more about the ACM paper",
	"What did he do before Luxembourg?",
	"Which datasets has he released on Hugging Face?",
	"Has he won any awards?",
	"What is Souvick working on right now?",
	"Which legal RAG benchmark did he build?",
	"What is his PhD about?",
	"Which tools and frameworks does he use?",
	"How can I contact him?",
	"Does he know Rust?",
	"What is the capital of France?"
];
console.log(`chunks: ${ragChunks.length}`);
for (const question of questions) {
	const hits = retrieve(question, 4);
	console.log(`\nQ: ${question}\n   -> ${hits.map((h) => `${h.section}[${h.score}]`).join(" | ") || "(no match)"}`);
}
console.log("\n=== context for the TOSEM question ===");
var tosem = retrieve("What does his 2025 ACM TOSEM paper cover?", 4);
console.log(buildContext(tosem).slice(0, 900));
console.log("\n=== groundedness guard ===");
console.log("TOSEM answer with invented venue/year:", looksGrounded("It won Best Paper at the ACM TOSEM conference in 2019.", tosem));
console.log("TOSEM answer citing a year from context:", looksGrounded("Published in 2025 in ACM TOSEM.", tosem));
console.log("\n=== prompt size ===", JSON.stringify(buildMessages("x", tosem)).length, "chars");
//#endregion
export {};
