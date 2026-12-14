# CB-070: Curation, updates, and corrections

Status: Draft. Revision: 1. Depends on: CB-000, CB-010. Requirements: PR-02, PR-09, PR-10.

## Outcome

Every published record is traceable, and content updates cannot silently corrupt existing guidance.

## Slice A: Source onboarding

Each source has an onboarding record: canonical URL; owner; exact artifact path; branch/commit/version or snapshot hash; extraction method; metric definitions; evaluator attribution; aliases; reuse/attribution decision; update cadence; error handling; reviewer; last successful review. Public availability alone is insufficient permission to redistribute entire datasets.

Begin with manually authored records in version control. Priority candidates: a reviewed long-document source; SWE-bench common-harness data for coding; a QASPER/ScholarQABench-related result for research. Source choice depends on exact accessible records and reuse review, not brand popularity. Independent source coverage must not be fabricated for sparse subjects.

Acceptance:

- AC-070-01: A source with unresolved metric interpretation or reuse status cannot publish copied numeric records.
- AC-070-02: Each manually entered score can be checked against a precise original table/row and revision.
- AC-070-03: Republishing provider-submitted data retains provider attribution.

When an [expansion candidate](090-expansion.md) moves into scope, start with one representative source. Verify the benchmark release and scoring rules, including workbook recalculation or the conversation and memory setup where relevant.

## Slice B: Publication

Draft -> extracted/entered -> validated -> editorially reviewed -> published. Keep record revision history and a change note for corrections. Publish an immutable snapshot atomically after checks. A failed check leaves the previous snapshot intact. Separate application build time from source evaluation time.

For the first release, one named project owner may author and review records, with this single-reviewer limitation documented. A second reviewer is desirable for ambiguous or consequential interpretation; do not pretend independent editorial review occurred when it did not.

Acceptance:

- AC-070-04: A bad numeric field blocks publication and names the record/field.
- AC-070-05: A failed update preserves the previous usable snapshot.
- AC-070-06: A rollback can reproduce the previous dataset version without manually reconstructing values.
- AC-070-07: Withdrawn evidence cannot support published candidate interpretations.

Model discovery and score import run independently. Measure coverage and check dates per source and retain the last validated snapshot on failures. See [CB-100](100-benchmark-dashboard.md).

## Slice C: Later adapters

Automate one source at a time after manual validation. Fetch only allowlisted URLs at build/maintenance time; use bounded sizes/timeouts. No runtime visitor-triggered scraping. If source layout/schema changes, fail closed and create a review item; do not guess column mappings. Preserve raw artifact metadata and permitted snapshots sufficient to audit extraction.

A scheduled fetch proposes a change. Publication still requires review of identity, evaluator, methodology, and content changes. Cadence is chosen after measuring source churn and owner effort. No unattended auto-publication in the initial release.

Acceptance:

- AC-070-08: Swapping two upstream columns is caught by adapter/schema fixtures and cannot publish silently.
- AC-070-09: A fetch timeout marks update failure without overwriting the last good data.
- AC-070-10: Secrets and provider credentials are never embedded in public snapshot files.

## Slice D: Corrections and operational feedback

Provide a visible “Report a data issue” link with subject/result ID and snapshot version. Initial implementation can use a repository issue template if an issue destination is configured; a configured email link is an alternative. No dead link or fake submission success. User must explicitly submit; opening the report form does not send anything.

Acceptance:

- AC-070-11: The report link includes enough record context for a maintainer to reproduce the issue.
- AC-070-12: If no destination exists, show that limitation instead of a nonfunctional report button.

## Ready gate

Select the first source artifacts, verify permissions/attribution, and manually publish/review sample records on paper. Before automation, measure the time for one update and correction; use that observation to set catalog size. No zero-maintenance claim is approved.
