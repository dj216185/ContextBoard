# Primary-source register

Checked: 2026-12-11, Asia/Calcutta. This is a desk-research snapshot. Pages, documentation, and selected repository file listings were inspected; no benchmarks were rerun, no model leaderboard was independently reproduced, and no interviews were conducted.

Repository code licenses do not automatically establish redistribution rights for datasets, papers, or third-party results. Each production source needs a separate onboarding record with a pinned revision, permitted use, and verified extraction path.

| ID | Primary source | What was checked / relevance | Limitation or next check |
| --- | --- | --- | --- |
| S01 | [HELMET project](https://princeton-nlp.github.io/HELMET/) and [repository](https://github.com/princeton-nlp/HELMET) | Task categories, correlation findings, evaluation instructions, root/assets listing. | Dataset JSONL and generated score files are not proof of a public, current score feed. Official project links a results spreadsheet; pin and validate it before extraction. |
| S02 | [RULER repository](https://github.com/NVIDIA/RULER) | README table, 85.6% reference threshold, attribution notes, root listing, references to newer pipelines. | Some rows are provider/author-reported. Main README is not the only version. New branch contents were not resolved through the browser during this pass. |
| S03 | [NoLiMa repository](https://github.com/adobe-research/NoLiMa) | README tables, baseline-relative threshold, Hard variant, root listing. | Standard and Hard are different slices; length-placement configurations differ. No current-model completeness established. |
| S04 | [LongBench v2 project](https://longbench2.github.io/) and [repository](https://github.com/THUDM/LongBench) | Multiple-choice task coverage, leaderboard columns, repository/misc listings. | Words are used in dataset length descriptions. Root main-branch contents inspected do not establish the v2 extraction path; onboarding must pin the actual v2 artifact. |
| S05 | [SWE-bench leaderboard](https://www.swebench.com/) and [site data directory](https://github.com/SWE-bench/swe-bench.github.io/tree/master/data) | Benchmark families, common-harness view, evaluator marker; GitHub API confirmed master as default branch and leaderboard JSON filenames. A selected Multilingual result was inspected; see worked examples. | Initial JSON path and revision verified, but full schema, configuration, date semantics, and reuse still need production review. Rows vary by system/harness and attribution. |
| S06 | [LiveCodeBench project](https://livecodebench.github.io/) and [runner repository](https://github.com/LiveCodeBench/LiveCodeBench) | Task scenarios, dated problems, dataset versions; website public/src directory listings. | Homepage overview text is historical. Determine current leaderboard asset, date window, variant, and submission provenance per result. |
| S07 | [RepoBench repository](https://github.com/Leolty/repobench) | Completion focus, v1.1 vs archive/v0, settings, metrics, root listing. | Repository page reports archived status. Useful background/secondary evidence, not assumed to be a live frontier leaderboard. |
| S08 | [QASPER paper](https://arxiv.org/abs/2105.03011) and [baseline repository](https://github.com/allenai/qasper-led-baseline) | Scientific-paper QA, answer and evidence evaluation. | Domain is NLP papers; historical baseline results are not general thesis-tool rankings. |
| S09 | [Ai2 OpenScholar article](https://allenai.org/blog/openscilm), [paper](https://www.nature.com/articles/s41586-025-10072-4), [code](https://github.com/AkariAsai/OpenScholar) | Scientific synthesis and ScholarQABench; actual code root checked through GitHub API. | System-author results, retrieval corpus, and domain matter. A guessed allenai/open-scholar URL failed; use linked/verified source above. |
| S10 | [SPIQA paper](https://arxiv.org/abs/2407.09413) and [repository](https://github.com/google/spiqa) | Figures/tables plus scientific text; dataset scope. | Computer-science coverage is not all thesis disciplines or scanned-document OCR. |
| S11 | [LongMemEval repository](https://github.com/xiaowu0162/LongMemEval) | Multi-session abilities, cleaned dataset notice, v2 link. | Cleaned/original datasets and retrieval/end-to-end metrics must remain separate. |
| S12 | [LongMemEval-V2 repository](https://github.com/xiaowu0162/LongMemEval-V2) | Agent-trajectory memory and accuracy/latency setup. | Different task definition from v1; not a consumer-chat memory comparison. Future-scope candidate. |
| S13 | [Stanford HELM Long Context](https://crfm.stanford.edu/2025/09/29/helm-long-context.html) | Curated evaluation tasks and their setup. | Companion/source, also a competitor. No exhaustive latest-model coverage asserted. |
| S14 | [Artificial Analysis AA-LCR](https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning) | Long-context reasoning evaluation and methodology description. | Source links establish existence; automated reuse rights/access need review. Do not depend on an assumed free score API. |
| S15 | [evals.report](https://evals.report/) | Own-site positioning: scores, provenance, run context, caveats, comparisons. | Competitor self-description only; no independent accuracy audit. |
| S16 | [Benchmark Almanac](https://www.benchmarkalmanac.com/) | Own-site catalog, comparisons, claims/official views, source/audit links. | Competitor self-description only; do not reuse its scores as primary model evidence. |
| S17 | [Elicit](https://elicit.com/) | Own-site research and literature-review workflows. | Adjacent execution product, not an independently validated quality comparison. |
| S18 | [Google research-notebook product](https://notebook.google/) and [source/context FAQ](https://support.google.com/gemininotebook/answer/16269187) | Source-grounded research positioning; separate file limits and citation behavior. | Product naming/limits can change. Cite a dated official page for any future app-capability claim. |
| S19 | [Anthropic context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) and [context docs](https://platform.claude.com/docs/en/build-with-claude/context-windows) | Context management and runtime constraints. | Provider documentation establishes claimed behavior, not independent effectiveness. |
| S20 | [Next.js static exports](https://nextjs.org/docs/app/guides/static-exports) | Static routes, deployment output, unsupported server-dependent features. | Verify current supported runtime/dependency versions at implementation. |
| S21 | [Astro rendering](https://docs.astro.build/en/guides/on-demand-rendering/) | Default prerendering and optional runtime adapters. | Credible alternative; final choice depends on interaction requirements. |
| S22 | [WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Accessibility standard for planned acceptance criteria. | Manual assistive-technology testing remains necessary; automated checks alone do not establish conformance. |

| S23 | [SpreadsheetBench](https://arxiv.org/abs/2406.14991) and [SpreadsheetBench 2 Verified](https://spreadsheetbench.github.io/blog/spreadsheetbench-2-verified/) | Workbook operations and release-specific grading. | Record workbook format and release. Verified omits visualization tasks. |
| S24 | [Spider 2.0](https://arxiv.org/abs/2411.07763) | Enterprise text-to-SQL. | Match variant, dialect, and execution setup. |
| S25 | [MultiChallenge](https://arxiv.org/abs/2501.17399) | Multi-turn conversation behavior. | Across-session recall needs its own evidence. |
| S26 | [BrowseComp](https://arxiv.org/abs/2504.12516) and [DeepResearch Bench](https://arxiv.org/abs/2506.11763) | Web fact discovery and report evaluation. | Record search setup, metric, and grader. |
| S27 | [WMT translation findings](https://aclanthology.org/anthology-files/pdf/wmt/2025.wmt-1.22.pdf) | Translation by direction and track. | Match language pair and test material. |
| S28 | [τ-bench](https://arxiv.org/abs/2406.12045) and [OSWorld](https://arxiv.org/abs/2404.07972) | Simulated support and computer tasks. | Record tools, policies, and environment. |
| S29 | [DocVQA](https://arxiv.org/abs/2007.00398), [CUAD](https://www.atticusprojectai.org/cuad/), and [FinanceBench](https://arxiv.org/abs/2311.11944) | Document images, contract clauses, and financial QA. | Each source supports a specific task. |

## Source-access feasibility observations

Read-only GitHub API directory inspections on the same date found:

- RULER and NoLiMa: result tables in README plus evaluation code/data directories, without a root-level common leaderboard JSON.
- HELMET: evaluation scripts and assets; its README documents generated result files. No root-level score feed was established.
- SWE-bench website: a data directory containing leaderboard JSON filenames. This is the strongest first adapter candidate, subject to schema and rights review.
- LiveCodeBench website: public and source assets, requiring a source-specific adapter investigation.
- LongBench main: misc contains image files; production v2 result extraction still needs a pinned artifact.

These observations are intentionally narrow. A directory listing is not a full repository audit, a guarantee of automation, or permission to redistribute content. No large benchmark dataset was downloaded.

An additional read-only check parsed a selected record from SWE-bench's published leaderboard JSON. Its source revision and exact locator are in the [worked examples](worked-evidence-examples.md). This was evidence inspection, not an ingestion pipeline or benchmark execution.
