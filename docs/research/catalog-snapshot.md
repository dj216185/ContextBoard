# Prototype evidence snapshot — 2026-12-11

Implements CB-010 evidence traceability, CB-020 task coverage, and the three journeys in PRODUCT.md. `lib/catalog.ts` is the manually curated runtime catalog. No benchmarks were rerun. No private documents or benchmark datasets were downloaded. This is a small decision-support prototype, not a current leaderboard.

## Source checks

Each link below was opened in this implementation pass on December 11, 2026. Dates in result cards distinguish the check date from a known publication/update date; they are not assumed run dates.

| Source | Checked artifact | Catalog use |
| --- | --- | --- |
| [NoLiMa README](https://github.com/adobe-research/NoLiMa#nolima-hard-results) | NoLiMa-Hard Results table, baseline group, 32K column; explanatory paragraph | GPT-4.1 45.4% and GPT-4o 38.5%; historical author-reported accuracy |
| [HELMET project](https://princeton-nlp.github.io/HELMET/) | Introduction, task examples, leaderboard explanation | Task taxonomy only; no model scores extracted |
| [RepoBench](https://github.com/Leolty/repobench) | Repository title and archive notice | Completion scope only |
| [SWE-bench](https://www.swebench.com/) | Benchmark descriptions and Bash Only explanation | Agent issue-resolution scope only |
| [QASPER paper](https://arxiv.org/abs/2105.03011) | Abstract | Scientific-paper QA with evidence, NLP domain |
| [OpenScholar](https://github.com/AkariAsai/OpenScholar) | Overview and implementation description | System-author retrieval/synthesis capability claim |
| [SPIQA](https://github.com/google/spiqa) | Repository description and linked paper identity | Scientific visual-QA scope only |

The numeric pair shares benchmark variant, baseline group, context length, metric, and reporting table. Both rows explicitly lack exact API snapshot identification in that table. Compare only as a historical, narrow benchmark result; do not present the difference as statistical significance or a universal model ranking. Neither score establishes summarization, OCR, app quality, citation accuracy, or performance on user files. The pair's non-null cohort is the only comparison cohort in this snapshot. All qualitative records have null cohorts.

## Coverage and gaps

Two additional quantitative records were checked against source artifacts: [pinned SWE-bench JSON](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/193160a463a435d05cf44a1fa9dc5eac832113c3/data/leaderboards.json), Multilingual folder `20260213_mini-v2.0.0a0_gemini-3-flash`, reports 72.7% resolved for the configured agent; [SPIQA paper v3, Table 3](https://arxiv.org/html/2407.09413v3#S3.T3), GPT-4o zero-shot row, test-A B-F1 column, reports 66.14 BERTScore F1. BERTScore is answer similarity, not accuracy. These singleton records have null comparison cohorts; they cannot be compared with each other or with the NoLiMa pair. The SWE-bench record carries the source's checked marker, while SPIQA is author-reported. Full runtime identity remains a limitation.

All 15 subtasks are selectable: documents (facts, connecting facts, summary, citations, tables/scans); coding (completion, repository understanding, issue resolution, language/framework fit); thesis (single paper, synthesis, discovery, citations, figures, revision). Each has a concrete user validation check. Empty result arrays deliberately mark gaps for language/framework fit and writing revision. Other tasks may have contextual evidence while still explicitly lacking a model recommendation.

`subject` is the actual tested model, evaluation suite, or documented system. `metric` labels coverage or capability when no numeric performance result exists. `attribution` separates benchmark-author observations from system-author capability claims. `source` supports a direct evidence link. Do not sort qualitative values as scores or compare records with null/different cohorts.

## Maintenance

Review source changes before changing this snapshot. Preserve slug IDs and task references; update the snapshot and review documentation with each content change. Validate unique IDs, valid task-to-result references, safe HTTPS sources, and comparison cohort compatibility. Before a public launch, pin source revisions, review permitted reuse, identify exact model configurations where available, and independently review the transcription. This catalog links and paraphrases sources; it does not bundle their code or evaluation datasets.
