# CB-000: Evidence and recommendation policy

Status: Draft. Revision: 1. Depends on: research review. Owner: product/editorial owner, to be assigned. Related research: S01-S14 in the [source register](../research/sources.md).

## Outcome

A visitor can distinguish a reported test result, an official capability claim, and ContextBoard's interpretation. Every recommendation explains its scope and limitations.

## Slice A: Attribution and identity

Requirements:

- E-01: Every numeric performance result names the exact tested subject. Subject types are model, app, or configured system. A configured system identifies its model(s), agent/harness, retrieval/tools, and version/configuration when reported.
- E-02: Record evaluator identity and relationship to the tested subject: independent evaluator, provider/system author, community submitter, or unknown. Benchmark maintainer hosting a submitted score does not make that score independently run.
- E-03: Distinguish original evidence from a republication. Several pages citing the same run are one evidence lineage, not independent replications.
- E-04: Every published performance claim has a result/source locator, reported metric, units, and limitations. Editorial interpretation has an author/reviewer record and references its evidence.

Acceptance:

- AC-000-01: Given a provider-submitted row on an academic leaderboard, its label is provider/system-author report, not independently tested.
- AC-000-02: Given the same result quoted by a blog and the original paper, the evidence count remains one lineage.
- AC-000-03: Given an agent-system score, a model-only detail page may link it as system evidence but cannot present it as a bare-model result.

## Slice B: Comparability

E-05: A comparison cohort must match documented benchmark version, split, task, metric definition, scoring method/judge, modality/language scope, length configuration/tokenizer where applicable, sample protocol, prompt protocol, tool/retrieval availability, harness configuration, reasoning/sampling settings, and budget/attempt rules. Scenario date windows must match for time-windowed benchmarks. Different subjects are the variable being compared.

E-06: Conditions irrelevant to a benchmark are explicitly not-applicable. Missing critical conditions mean comparability is unknown. The UI can show separate attributed results but must not calculate a winner or difference between non-comparable results. A published common-harness cohort is usable only when the source documents the relevant consistent conditions; its title alone is insufficient.

E-07: Preserve original units and direction. Formatting a 0-1 proportion as a percent is allowed with the definition preserved. Min-max scaling, invented grades, and averaging unrelated tasks are excluded. Display an official aggregate only as that source's defined aggregate, alongside its scope; never make it a thesis/coding reliability score.

E-08: Do not infer success at untested lengths, extrapolate decay curves, or combine thresholds. RULER's reference threshold and NoLiMa's baseline-relative threshold retain separate explanations. No pages/LOC/files guarantee is derived from tokens.

Acceptance:

- AC-000-04: Two SWE-bench rows with different agents or attempt budgets have no ranked numerical comparison.
- AC-000-05: Standard NoLiMa and NoLiMa-Hard results appear as separate scenarios.
- AC-000-06: Two LiveCodeBench results with different date windows cannot share a winner/delta.
- AC-000-07: A chart ends at the last tested point and labels a missing point as unavailable; no line crosses a missing interval.

## Slice C: Applicability and guidance

E-09: Separate applicability from attribution. Applicability values: directly relevant to selected subtask/material, partially relevant, outside measured scope, or insufficient setup information. This is editorial judgment with an explanation, not a calibrated probability of user success.

E-10: An app capability (uploads, retrieval, citations, access, plan) requires a dated official source. It is a capability claim, not evidence of effectiveness. Mapping an app to a tested model needs a dated source; unknown mapping remains unknown. Never transfer an API result into a verified app verdict.

E-11: First release provides evidence-backed candidates rather than a universal ranked recommendation. Candidates need published, relevant evidence and visible caveats. Provider-only evidence can appear with that attribution, but cannot silently outrank independent evidence. If relevant evidence conflicts, show both and explain the different conditions or unresolved conflict. Never average away disagreement.

E-12: Exclude known-unavailable options from an actionable shortlist if current availability is verified. Preserve them in historical research. Unknown availability is labeled. Capability/availability filters require sourced facts; unknown is not false and not free.

E-13: A result page always supplies a next check tied to the task, or explicitly says no supported recommendation can be made. Guidance steps are editorial suggestions and must not masquerade as experimentally measured outcomes.

Acceptance:

- AC-000-08: A text-only retrieval result cannot become a directly relevant recommendation for interpreting scanned charts.
- AC-000-09: A model score with no app test shows an explicit app-performance gap next to the candidate.
- AC-000-10: If all evidence is outside scope, the page shows an evidence-gap explanation and validation steps, not a best pick.
- AC-000-11: A strong repository-completion score does not justify a bug-fixing recommendation without issue-resolution evidence.

## Slice D: Review and time

E-14: Keep publication, evaluation, retrieval, and editorial-review dates distinct. Unknown evaluation date stays unknown. Fetching a page never resets the evaluation date.

E-15: Proposed review cadence: current app/access/plan claims every 30 days; source/schema and benchmark-method checks every 90 days. These are maintenance targets, not scientific expiration rules. An old run remains a valid historical record unless corrected/retracted. A current-app claim past its review date is marked review-due and withheld from filters that need current certainty.

E-16: Record retractions/corrections and preserve history. Withdrawn evidence cannot support current recommendations. A newer model is a new subject, not an automatic replacement score for an older version.

Acceptance:

- AC-000-12: Re-fetching an old evaluation today does not display it as a new evaluation.
- AC-000-13: A withdrawn result disappears from candidate eligibility but remains accessible with a withdrawal notice.
- AC-000-14: A review-due app price cannot satisfy a current budget filter.

For the [expansion candidates](090-expansion.md), comparison conditions may include workbook format and recalculation, SQL dialect and database, conversation scope, translation direction, or the tools and policies available to an agent.

## Ready gate

Review one real document, coding, and research example under these rules. Resolve any cases that make all evidence uninterpretable before approving the policy. No real samples have yet completed this onboarding exercise.
