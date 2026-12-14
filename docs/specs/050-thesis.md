# CB-050: Thesis and research guidance

Status: Draft. Revision: 1. Depends on: CB-000, CB-010, CB-020. Requirements: PR-01 through PR-06.

## Outcome

A student or researcher can find guidance for a stage of academic work without being led to believe a benchmark certifies an entire thesis.

## Slice A: Research stage

Subtasks: find papers; understand one paper; synthesize multiple papers; verify citations; revise writing. Optional constraints: discipline/domain; text vs figures/tables/scans; language; app/API/local access. Material and discipline affect applicability. Unknown/other is valid.

Research map: QASPER -> paper QA/evidence in its documented domain; ScholarQABench -> matching scientific synthesis tasks and domains; SPIQA -> scientific figures/tables within its scope; HELMET citation/summarization -> partial supporting evidence when relevant. Source discovery and writing revision require their own capability/effectiveness evidence; this research pass did not establish a universal benchmark ranking for them.

Acceptance:

- AC-050-01: A “Find papers” selection does not show a paper-QA score as evidence of search recall.
- AC-050-02: A humanities thesis request does not receive an unqualified recommendation based on NLP/CS-only research.
- AC-050-03: A figure-reading request exposes multimodal evidence separately from text comprehension.

Open-web research is a candidate extension under Research. Locating web facts and checking source support in a report need their own evidence. Academic paper search and synthesis retain their documented scopes. See [CB-090](090-expansion.md).

## Slice B: Evidence and citations

Results distinguish source existence, support for the claim, and citation completeness. Where a benchmark measures only one dimension, show that dimension. A source-grounded product feature is a capability claim, not a correctness guarantee. A result from a retrieval system includes its retrieval setup/corpus as reported.

A research-tool profile may show sourced capabilities such as supported source types or evidence links without an effectiveness verdict when app-specific tests are absent. The absence of comparative evidence must appear with the profile. Do not use unsourced star ratings or “thesis-ready” badges.

Acceptance:

- AC-050-04: A citation-format check cannot be represented as a test that the cited paper supports the statement.
- AC-050-05: A retrieval-augmented scientific system is not collapsed into its base model.
- AC-050-06: “Revise writing” with no comparable evidence produces an explicit gap and useful next checks.

## Slice C: Practical checks

Provide editorial checks for the selected stage. Examples: verify source identity and bibliographic metadata; open the cited passage; check whether the paper supports the exact statement; inspect contradictory findings; document database/search limits; check figures/equations in the original; compare revisions against the intended meaning. Remind users to check their institution's applicable AI-use requirements without inventing a universal rule.

No app-internal plagiarism/originality judgment, research completeness guarantee, thesis generation, or submission-readiness score is included.

Acceptance:

- AC-050-07: Multi-paper synthesis includes a check for conflicting findings and missing coverage.
- AC-050-08: Guidance never claims that good benchmark performance establishes originality or permission to submit AI-generated text.
- AC-050-09: Users can distinguish measured outcomes from ContextBoard's practical suggestions.

## Verification and ready gate

Before implementation, onboard one scientific QA/synthesis result and a domain-mismatch example. The pilot includes people actively doing thesis/research work, with at least one request outside the benchmark's studied discipline. Evidence-gap comprehension is part of acceptance, not a defect to hide.
