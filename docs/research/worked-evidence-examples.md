# Worked evidence examples and coverage gaps

Date checked: 2026-12-11. These are research exercises, not published product records, current-model recommendations, independent reruns, or a licensed production dataset. They test the proposed evidence policy against real source material. No app performance is inferred.

## Document retrieval: NoLiMa

Source: [NoLiMa README, standard results table and explanation](https://github.com/adobe-research/NoLiMa#readme).

Observed row: Llama 4 Scout is listed with a claimed 10M context and 1K effective length on this particular test. The table defines effective length using 85% of the model's short-context baseline. This is a research finding under that source's setup, not a maximum document size for all tasks.

Policy exercise:

- Subject: a reported model name; exact serving/checkpoint revision still needs verification.
- Task: finding information with limited wording overlap, under a synthetic evaluation.
- Appropriate interpretation: the source illustrates why a large advertised context is not sufficient evidence of reliable associative retrieval at all lengths.
- Inappropriate interpretation: the model can only read one thousand tokens, or a consumer app becomes useless after a particular number of pages.
- Missing for production onboarding: pinned source revision; precise evaluation/model metadata; reuse review; completed reviewer record. Publication date and page retrieval date cannot fill those gaps.

Outcome: the policy distinguishes accepting input from succeeding on a defined task. Keep this historical result scoped to NoLiMa; do not use it to rank current apps or thesis workflows.

## Coding: configured agent system, not bare model

Source: [SWE-bench site leaderboard JSON, pinned revision](https://raw.githubusercontent.com/SWE-bench/swe-bench.github.io/193160a463a435d05cf44a1fa9dc5eac832113c3/data/leaderboards.json). Locator: leaderboards entry named Multilingual; result folder `20260213_mini-v2.0.0a0_gemini-3-flash`. The branch's latest commit for this file at inspection was `193160a463a435d05cf44a1fa9dc5eac832113c3`.

The selected record reports model_display Gemini 3 Flash, agent mini-SWE-agent, agent version 2.0.0a0, resolved 72.7, date 2026-02-13, checked true, and an attempts-1 tag. The exact semantics of the source's date field should be confirmed before mapping it to evaluationDate. The JSON's reasoning_effort is null; do not infer a default.

The [official leaderboard](https://www.swebench.com/) defines its resolved measure as the percentage of tasks solved and explains its checked marker. Its Multilingual benchmark is a distinct split. The record is a system configuration, not evidence that every app using Gemini 3 Flash solves 72.7% of a user's software tasks.

Policy exercise:

- Subject: configured system using a model, agent, and attempt rule.
- Permissible claim after onboarding: this source reports this result for that configuration and split.
- Comparison eligibility: requires checking the other record's split, harness/configuration, attempts/budget, and remaining protocol metadata. Matching the benchmark family is insufficient.
- Missing for production: exact runtime/model revision where obtainable; full configuration/protocol check; date semantics; reuse/attribution decision; editorial review.

Outcome: the data contract can express the record and its unknowns. It cannot yet approve a current app verdict or unrestricted comparison.

## Thesis/research: a synthesis system result

Source: [Ai2's OpenScholar research article](https://allenai.org/blog/openscilm), especially its system overview and evaluation sections; accompanying [research paper](https://www.nature.com/articles/s41586-025-10072-4).

Observed evidence: the authors evaluate a retrieval-based scientific synthesis system on ScholarQABench and report expert assessments. The article identifies a retrieval corpus, retriever/reranker, answering model, and iterative feedback as parts of the system. This is more directly related to literature synthesis than a keyword-retrieval result, but is authored by the system's developers.

Policy exercise:

- Subject: a scientific synthesis system; do not collapse its evidence into the underlying language model.
- Applicability: potentially relevant to the benchmark's studied scientific domains and task, not all thesis disciplines, source discovery recall, writing quality, or institutional submission requirements.
- Attribution: system-author report unless an independently run result is separately sourced. Publication/peer review is not the same as independent replication.
- Numeric readiness: this exercise has not transcribed a precise metric/table/run into a production record. A prose quality claim must not become a made-up numerical rating.
- Missing for production: exact metric/scenario, result locator, dataset/configuration version, source revision, reuse review, and editorial interpretation review.

Outcome: the policy supports useful partial evidence while preventing an unsupported “best tool for your thesis” conclusion.

## Expansion examples

SpreadsheetBench 2 Verified omitted visualization tasks. A result under that release supports guidance about its workbook editing tasks. Chart creation needs its own source. [SpreadsheetBench 2 Verified](https://spreadsheetbench.github.io/blog/spreadsheetbench-2-verified/)

MultiChallenge measures behavior in multi-turn conversations. LongMemEval measures abilities across sessions, including updates to earlier information. An interpretation should identify the tested subject and memory setup before applying either result to a user's task. [MultiChallenge](https://arxiv.org/abs/2501.17399) · [LongMemEval](https://arxiv.org/abs/2410.10813)

## Initial coverage assessment

This is a map of relevant research, not a current score-coverage inventory or proof that every popular subject has results.

| User task | Candidate evidence | Main transfer gap |
| --- | --- | --- |
| Find buried facts | RULER, NoLiMa, matching HELMET task | Synthetic/plain-text tests vs actual app/file handling |
| Synthesize long reports | HELMET, matching LongBench v2 task | Task/domain mismatch and missing app tests |
| Summarize with citations | Matching HELMET task | Summarization overlap vs faithfulness/citation support; different metrics |
| Understand cross-file code | LongBench v2 code category | Multiple-choice understanding vs implementing changes |
| Complete code | RepoBench, dated LiveCodeBench scenario where relevant | Completion/contest performance vs maintenance work |
| Resolve repository issues | Matched SWE-bench system/split | Harness, language, attempt budget, and tool differences |
| Understand a research paper | QASPER | Domain-limited QA vs whole-thesis support |
| Synthesize research papers | ScholarQABench | Evaluated retrieval system/domain vs other products and disciplines |
| Read paper figures/tables | SPIQA | Studied scientific domains vs arbitrary scans/OCR |
| Discover literature comprehensively | No sufficient comparative evidence established in this pass | Source/database coverage and search recall |
| Revise an entire thesis | No sufficient comparative evidence established in this pass | Writing quality, meaning preservation, discipline, and submission requirements |

The source register links each benchmark. Before product development, finish a small coverage audit with exact subjects and result records. These examples are a completed desk-research exercise; they do not satisfy production onboarding, user validation, or permission/review gates.
