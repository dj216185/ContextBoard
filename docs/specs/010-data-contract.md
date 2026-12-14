# CB-010: Evidence data contract

Status: Draft. Revision: 1. Depends on: CB-000. This specifies records; it does not create executable schemas or seed data.

## Outcome

Published guidance can be traced back to a particular result, setup, source revision, and editorial decision. Data can be validated before any UI consumes it.

## Slice A: Entities

All entities use immutable string IDs, schemaVersion, createdAt, and updatedAt. Dates use ISO 8601 with timezone for timestamps; source dates may have day/month/year precision recorded explicitly. Optional scientific values use null plus a missingReason, never invented defaults. Display zero only when actually reported. Each foreign reference must resolve.

| Entity | Required information |
| --- | --- |
| Subject | id; type model/app/system; display name; provider; version or unknown reason; aliases; model/system component references; historical/current/unknown availability with source when known |
| Source | canonical URL; title; publisher; retrievedAt; publishedAt if known; revision/commit or snapshot fingerprint; precise locator; artifact kind; upstream lineage; access state; reuse decision and attribution requirements |
| Benchmark | name; version; tasks; languages/modalities/domains; metric definitions/ranges/direction; known blind spots; primary sources |
| Scenario | benchmark/version; split; subtask; length value, unit, tokenizer and construction when applicable; date window; sample protocol; test language/domain/modality; protocol configuration reference |
| RunConfiguration | model revision; agent/harness version; prompt hash/reference; retrieval/tools; reasoning and sampling settings; max output/budget/attempt policy; judge and version; explicit applicability/not-applicable/unknown for critical fields |
| Result | subject; scenario; configuration; metric; numeric value; unit; numerator/denominator and uncertainty if reported; sample count if known; evaluator; evaluator relationship; evaluation date if known; source locator; lineage ID; review and withdrawal state |
| CapabilityClaim | subject/app and plan/access scope; capability name/value/unit; official source; checkedAt; nextReviewAt; reviewer; state current/review-due/withdrawn |
| Interpretation | selected task/material scope; referenced results/claims; relevance classification and rationale; limitations; practical check; author/reviewer; publication state |
| Snapshot | dataset version; build/publication time; included record IDs/revisions; schema version; content hash; validation report reference |

A source is not an evaluator. A benchmark is not a run. A model name alias is not evidence that two versions are identical. An Interpretation is editorial content and cannot manufacture a missing Result.

[CB-100](100-benchmark-dashboard.md) expands Subject into model families, exact model releases, access listings, and evaluated app or agent configurations. Record launch, evaluation, result publication, source check, and snapshot dates independently.

## Slice B: Request and response contracts

TaskSelection, stored in shareable URL state:

- journey: documents / coding / thesis.
- subtask: an allowed journey-specific value, defined in CB-030/040/050.
- material: text / tables / figures / scans / mixed / unknown as applicable.
- language: optional BCP-47 tag or unknown; coding language uses a separate controlled programming-language identifier.
- size: optional value with explicit unit; unknown allowed. No automatic page-to-token conversion.
- domain: optional thesis discipline, with unknown/other supported.
- access: any / app / API / local. Budget filter is optional and only supported if current sourced facts exist.
- comparedSubjects: zero to three canonical IDs.

Keep journey and subtask IDs in an explicit registry. The first release enables documents, coding, and thesis. Future entries can add task-specific constraints such as workbook format, SQL dialect, conversation scope, or translation direction while preserving existing URLs. Record evaluation conditions on the scenario or run configuration. See [CB-090](090-expansion.md).

EvidenceResponse, derived from the published snapshot:

- normalized selection; snapshotVersion; candidate interpretations; directly/partially applicable result references; explicit gaps; rejected-filter explanations; comparison eligibility/reasons; sources; editorial next checks.
- Response must not include an invented overall score, success probability, or winner for an ineligible cohort.

This is a domain contract usable by static pages/client logic. It does not require a runtime HTTP API.

## Slice C: Validation and publication

Validation rejects unresolved references, duplicate IDs, out-of-range metrics, unit mismatches, unknown enum values, impossible date ordering for editorial records, unsourced performance claims, and published results without reviewed provenance. Source publication dates may postdate evaluations; that is legitimate and must not fail validation. Unknown historical dates are allowed with explicit reasons.

Publication rejects unsupported URL schemes in rendered links and raw source HTML. Source text is untrusted content. Store only needed metadata/excerpts subject to reuse review, not full benchmark datasets by default. A source record with unresolved reuse status cannot publish redistributed numeric content.

Preserve source precision. Never create a narrower confidence interval or extra significant digits. Metrics that are not a simple bounded proportion carry their own definition and limits.

## Acceptance cases

- AC-010-01: A reported zero remains zero. A missing score renders unavailable and is excluded from arithmetic.
- AC-010-02: A score of 110 with a metric defined as percent in [0,100] fails validation.
- AC-010-03: Two aliases with different model versions do not merge automatically.
- AC-010-04: A result with a missing evaluator can be retained as draft; it cannot publish as an independent result.
- AC-010-05: A result links to a source revision and precise table/row locator, not only a homepage.
- AC-010-06: A user selection round-trips through a URL without changing its task or material scope.
- AC-010-07: Any candidate can be traversed to interpretation -> result -> scenario/configuration -> source.
- AC-010-08: A 2024 evaluation published in 2025 and retrieved in 2026 keeps all three dates correctly.
- AC-010-09: Unsafe links/raw HTML do not become executable UI content.
- AC-010-10: Two pages reprinting one run retain one lineage ID.

## Ready gate

Before implementation, author three real result records, one per journey, plus cases with missing metadata and a system/model distinction. Verify that the proposed fields can express them without silently defaulting information. Exact machine schema/library is an implementation decision after this review.
