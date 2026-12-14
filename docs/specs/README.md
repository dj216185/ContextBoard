# Specification index and development agreement

The local prototype has a task guide and an evidence explorer. [CB-100](100-benchmark-dashboard.md) records the next revision following user feedback and takes precedence for homepage and model coverage requirements.

## Read in this order

1. [Research and implications](../research/2026-12-11-research.md)
2. [Product requirements](../../PRODUCT.md)
3. [Evidence policy](000-evidence-policy.md) and [data contract](010-data-contract.md)
4. [Task entry](020-task-entry.md), then the three journey specs
5. [Comparison](060-comparison.md), [curation](070-curation.md), [validation/release](080-validation-release.md)
6. [Proposed stack decision](../decisions/ADR-001-stack.md)

The [worked evidence examples](../research/worked-evidence-examples.md) exercise the rules against observed source records. They expose production-onboarding gaps; they do not mark any spec Ready.

## Granular backlog

| Spec | Outcome | Dependencies | Product requirements |
| --- | --- | --- | --- |
| [CB-000](000-evidence-policy.md) | Consistent, explainable evidence rules | Research review | PR-02 through PR-06 |
| [CB-010](010-data-contract.md) | Versioned records with traceable provenance | CB-000 | PR-02 through PR-05, PR-09 |
| [CB-020](020-task-entry.md) | Describe a task in plain English | CB-010 | PR-01, PR-07, PR-08 |
| [CB-030](030-documents.md) | Useful long-document guidance | CB-020, CB-000 | PR-01 through PR-06 |
| [CB-040](040-coding.md) | Useful coding guidance | CB-020, CB-000 | PR-01 through PR-06 |
| [CB-050](050-thesis.md) | Useful thesis/research guidance | CB-020, CB-000 | PR-01 through PR-06 |
| [CB-060](060-comparison.md) | Compare subjects without false rankings | CB-010, CB-030/040/050 | PR-05, PR-07, PR-08 |
| [CB-070](070-curation.md) | Review, publish, and correct evidence | CB-000, CB-010 | PR-02, PR-09, PR-10 |
| [CB-080](080-validation-release.md) | Validate usefulness and prepare release | First-release specs above | PR-08 through PR-11 |
| [CB-090](090-expansion.md) | Research and validate additional workflows | CB-000, CB-010, CB-070 | Expansion backlog |
| [CB-100](100-benchmark-dashboard.md) | Benchmark homepage, model identity, and data freshness | CB-000, CB-010, CB-060, CB-070 | Revised first release |

## Lifecycle

Draft -> Reviewed -> Ready -> In progress -> Verified -> Accepted.

- Draft: concrete requirements exist but decisions/evidence can still change.
- Reviewed: product owner has reviewed scope and open questions; record their actual decision in the spec.
- Ready: required content samples, dependencies, and acceptance examples are resolved. No critical TBDs remain for that slice.
- In progress: implementation branch/change names the spec and acceptance IDs.
- Verified: attach test results, viewport evidence where relevant, and unresolved limitations.
- Accepted: record the actual owner acceptance, not an inferred approval from silence.

These states are the proposed working process. Writing them does not imply that the user has approved the current drafts.

## Work slicing

Each feature spec below contains independently reviewable slices. Implement one slice at a time after the appropriate review. Do not implement a data platform, UI, and ingestion scheduler in one opaque change.

For every slice, record: spec revision; acceptance IDs; files changed; validation performed; limitations; status. Change the spec first when behavior changes, then update acceptance cases and implementation together. Do not retroactively rewrite acceptance criteria merely to make a failing implementation pass.

Use CB-100's implementation order for the next revision. The original sequence below describes how the guide and shared evidence infrastructure fit together.

1. Validate a small real source/result sample for each journey; approve policy/data contract.
2. Build schema validation and publication of reviewed snapshots.
3. Build the shared task entry and one complete result flow per journey.
4. Add result details, comparison, and shareable state.
5. Run the balanced pilot; revise confusing decisions.
6. Add source-specific automation only after manual publishing works.

Each journey must remain represented in the prototype. This sequence does not turn coding or thesis into unspecified future work.

## Open decisions

| Decision | Current proposal | What resolves it |
| --- | --- | --- |
| Guidance vs task execution | Guidance/selection based on original idea | Product review; execution changes scope materially |
| Initial framework | TypeScript + Next.js, static-first | Review ADR-001 against agreed interactions |
| Depth of first catalog | Small and evidence-led, all three journeys | Actual cross-source coverage matrix |
| Numeric comparison eligibility | Strict matching of documented conditions | Review a real sample under CB-000 |
| Visual identity | Soft blue glass styling from the prototype | Verify table readability and layout on desktop and mobile |
| Monetization | Unspecified | Interviews and observed return use |

No package versions, model winners, hosting prices, or data freshness guarantees are assumed by this pack.
