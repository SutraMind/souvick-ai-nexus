# Souvick Das — Curriculum Vitae

## Profile

Souvick Das is a Postdoctoral Researcher in AI/ML at the University of Luxembourg. He works on
norm-constrained, trustworthy AI for law, safety, and multi-agent systems. His research sits at the
intersection of normative reasoning, computational law, LLM hallucination evaluation, and child
safety in conversational AI.

He holds a Ph.D. in Computer Science from the University of Calcutta, completed in 2025. He has more
than six years of research experience in AI and software engineering, with 13+ peer-reviewed
publications across venues including ACM TOSEM, IEEE TSE, the Journal of Systems and Software, and
IEEE RE.

Contact: souvick.das@uni.lu. Based in Esch-sur-Alzette, Luxembourg.

## Current position

Postdoctoral Researcher, Faculty of Science, Technology and Medicine (FSTM), University of
Luxembourg. Project: Norm-Constrained Multi-Agent AI for Child-Safe Systems. The work builds
conversational agents whose behaviour is bounded by explicit, machine-checkable norms rather than
prompt-level guardrails alone.

## Previous positions

Before joining FSTM, he was a Postdoctoral Researcher at SnT, the Interdisciplinary Centre for
Security, Reliability and Trust, University of Luxembourg. Before that he was a Research Associate
at Ca' Foscari University in Venice, Italy.

At SnT he built fine-grained benchmarks for Retrieval-Augmented Generation in the legal domain, and
diagnostic RAG frameworks that localise where retrieval or generation breaks down. At Ca' Foscari
University in Venice he developed an LLM pipeline that ingests entire codebases — routes,
controllers, data flow, authentication logic — to perform code-aware vulnerability reconnaissance,
alongside a multi-agent framework for automated software compliance checking.

So his career path before Luxembourg was: Research Associate at Ca' Foscari University in Venice,
then a Ph.D. in Computer Science at the University of Calcutta, completed in 2025.

## Education

Ph.D. in Computer Science, University of Calcutta, completed in 2025.

## Research areas

Compliance and normative reasoning in multi-agent AI: encoding regulations and social norms as
machine-checkable constraints that multi-agent systems must satisfy at run time, not only at
evaluation time.

RAG hallucination detection and evaluation: claim-level benchmarks and diagnostic frameworks that
separate retrieval failures from generation failures in high-stakes question answering.

Legal AI and computational law: representing statutory text such as GDPR, civil law, and regulatory
requirements in forms that language models can retrieve over faithfully.

Child safety in conversational AI: hybrid finite-state-machine and LLM architectures that keep
dialogue with young users inside verifiable safety envelopes.

Multi-agent AI architectures: collaborative agent topologies with human-in-the-loop validation for
requirements inspection, compliance checking, and code analysis.

## Projects

Norm-Constrained Multi-Agent AI for Child-Safe Systems (University of Luxembourg, active): a
compliance-aware, child-safe conversational agent architecture that pairs a finite-state safety
controller with LLM-driven dialogue, so every generated turn is checked against explicit normative
constraints before it reaches the user. The goal is provable containment of unsafe behaviour without
collapsing conversational quality. Tags: multi-agent, LLM safety, normative reasoning, FSM + LLM,
Python.

Fine-grained Claim-level RAG Benchmark for Law (SnT, University of Luxembourg, ongoing): a
fine-grained English and French benchmark for evaluating legal RAG systems across expert and
non-expert queries, together with a hallucination-assessment framework. Claim-level annotation makes
it possible to attribute an error to retrieval or to generation instead of scoring the pipeline as a
black box. Tools include RAGChecker and RAGAS. arXiv preprint: https://arxiv.org/abs/2605.21071

GDPR_QA_dataset and Civil_QA_dataset (open datasets on Hugging Face): paired legal
question-answering datasets comparing English long-article GDPR text against a shorter-form
civil-law corpus. They are used for RAG evaluation with length-adjusted justification narration,
isolating how source-article length affects retrieval quality and answer faithfulness.

Extracting Goal Models from Natural Language Requirements (Ca' Foscari University, published):
requirement specifications are still written in unstructured or semi-structured natural language,
which makes formal analysis hard to adopt in practice. This work automates the bridge: an NLP
pipeline reads plain-text specifications and derives goal models from them, recovering actors,
goals, sub-goals and their decomposition and dependency relationships, so requirements engineers get
an analysable model without hand-building it. Published in the Journal of Systems and Software,
volume 211, article 111981.

## Publications

2025, ACM Transactions on Software Engineering and Methodology (ACM TOSEM): "A Multi-Agent RAG
Framework for Regulatory Compliance Checking of Software Requirements". The paper presents a
multi-agent retrieval-augmented generation framework that checks software requirement specifications
against regulatory requirements, so that compliance checking of requirements can be automated rather
than done by hand. This is his most recent journal paper. DOI 10.1145/3785472.

2024, Journal of Systems and Software, volume 211, article 111981: "Extracting Goal Models from
Natural Language Requirement Specifications". The paper derives goal models — actors, goals,
sub-goals, and their decomposition and dependency relations — automatically from plain-text
requirement specifications using an NLP pipeline, so the resulting model can be analysed without
being hand-built. DOI 10.1016/j.jss.2024.111981.

2023, IEEE Transactions on Software Engineering, 49(7): "Driving the Technology Value Stream by
Analyzing App Reviews". The paper analyses user reviews of mobile apps to inform the technology
value stream. This is the paper that won the Best Paper award at ACSS 2023. DOI
10.1109/TSE.2023.3270708.

2023, IEEE 31st International Requirements Engineering Conference (IEEE RE): "Zero-shot Learning for
Named Entity Recognition in Software Specification Documents". The paper applies zero-shot learning
to named entity recognition in software specification documents. DOI 10.1109/RE57278.2023.00019.

2020, SN Computer Science, Springer: "Sentence Embedding Models for Similarity Detection of
Software Requirements". The paper studies sentence embedding models for detecting similarity between
software requirements. DOI 10.1007/s42979-020-00427-1.

The list above is a selection; he has 13+ peer-reviewed publications in total, and the full list is
on Google Scholar (https://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en).

## Awards

Best Paper award at ACSS 2023, for the paper "Driving the Technology Value Stream by Analyzing App
Reviews", which was published in IEEE Transactions on Software Engineering in 2023. This is his only
award on record in the CV.

## Datasets

He has released two datasets on Hugging Face: GDPR_QA_dataset (2025), for legal question answering
over long-form GDPR articles, and Civil_QA_dataset (2025), the short-form civil-law QA counterpart.
Both are published under the Hugging Face account souvickdascmsa019
(https://huggingface.co/souvickdascmsa019).

## Technical skills

Programming languages he uses: Python, Java, JavaScript and Node.js, C++, C, Bash, and LaTeX.

AI and machine learning skills: RAG and agentic RAG, Graph RAG, CRAG and KAG, multi-agent
architectures, LLM evaluation, fine-tuning with LoRA, QLoRA, SFT and DPO, embedding fine-tuning,
transformers and sequence-to-sequence models, mixture-of-experts and mixture-of-agents.

Tools and frameworks he uses: PyTorch, TensorFlow, LangChain, LangGraph, LlamaIndex, AutoGen,
RAGChecker, RAGAS, Qdrant, FAISS, Neo4j, LangSmith, Weights and Biases, Hugging Face, Docker, Git and
GitHub, LM Studio, and Google Colab.

Application domains: legal NLP, compliance-as-code, requirements engineering, child-safety systems,
software security, and IoT / ESP32 experimentation.

## Collaboration and contact

He is open to collaboration on trustworthy AI, legal NLP, and child-safety research, and to
conversations with teams working on evaluation of high-stakes language systems. The best way to reach
him is email: souvick.das@uni.lu.

Links: GitHub https://github.com/SutraMind — LinkedIn
https://www.linkedin.com/in/souvick-das-ai/ — Google Scholar
https://scholar.google.com/citations?user=yJp7-18AAAAJ&hl=en — Hugging Face
https://huggingface.co/souvickdascmsa019
