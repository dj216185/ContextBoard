# CB-030: Long-document guidance

Status: Draft. Revision: 1. Depends on: CB-000, CB-010, CB-020. Requirements: PR-01 through PR-06.

## Outcome

Someone working with reports, manuals, or other long documents can identify relevant evidence and understand what to check on their material.

## Slice A: Task and material

Subtasks: find facts; connect facts across documents; summarize; answer with supporting citations. Material: text; tables; figures; scans; mixed; unknown. Size is optional, with explicit words/pages/tokens and no silent conversion. Number of documents is descriptive and does not become a quality guarantee.

Candidate benchmark mapping is editorial and reviewed: retrieval -> RULER/NoLiMa or relevant HELMET task; multi-document reasoning -> matching LongBench v2/HELMET task; summarization/citation generation -> matching HELMET tasks. This map identifies where to seek evidence, not a score equivalence. Text-only results are partial or out of scope for visually dependent tasks.

Acceptance:

- AC-030-01: “Find facts” and “Summarize” can return different evidence for the same subject.
- AC-030-02: Selecting scans exposes the file/OCR evidence gap and prevents a text-only result from appearing as a directly tested scan workflow.
- AC-030-03: Entering 200 pages does not render “reliable for 200 pages” from token-based results.

Scanned forms, contract clause extraction, and questions about public filings are candidate subtasks. DocVQA covers document images, CUAD covers annotated contract clauses, and FinanceBench covers financial QA. See [CB-090](090-expansion.md) for scope and sources.

## Slice B: Result explanation

Each candidate shows the subject, relevant subtask, plain-English evidence summary, original metric, tested scope, evaluator attribution, limitations, and source/date. A result has an expandable setup section. If it is model evidence, clearly identify that the app workflow was not necessarily tested.

An evidence-gap state can still be useful: explain missing modality, length, version, or app evidence and offer a check. Do not fill it with generic praise for a popular model.

Acceptance:

- AC-030-04: A visitor can find the precise supporting source in at most two activations from the result summary.
- AC-030-05: A gap explains which part of the request was not tested and preserves the task selection.
- AC-030-06: Historical model versions remain historical and do not inherit a newer model name.

## Slice C: Length charts and checks

Only plot reported points for one defined scenario/configuration, with subject as the comparison variable. Label axes, units, benchmark/version, original metric and direction. Provide a table with the same values. Missing lengths produce gaps, not zeroes. A source-defined effective-length threshold appears only with its definition and source. No composite “memory” bar across benchmarks.

Next-check example, labeled editorial guidance: choose known facts at different document positions; ask questions using different wording; verify cited passages and important quantities; include an unanswerable question to observe whether the tool invents an answer. This is a practical test plan, not a validated guarantee.

Acceptance:

- AC-030-07: Keyboard/screen-reader users can access every chart value through the accompanying table.
- AC-030-08: A missing 64K point is unavailable; no interpolated success is claimed.
- AC-030-09: RULER and NoLiMa threshold descriptions stay separate if both appear.

## Verification and ready gate

Before implementation, walk through one actual retrieval result, a citation/summarization result if available, and an unsupported scan example. Before acceptance, demonstrate both a supported result flow and an honest evidence-gap flow at desktop/mobile sizes. No numeric result is approved for publication by this specification alone.
