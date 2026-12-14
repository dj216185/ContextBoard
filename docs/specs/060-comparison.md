# CB-060: Evidence exploration, subject profiles, and comparison

Status: Draft. Revision: 1. Depends on: CB-000, CB-010 and journey result contracts. Requirements: PR-02, PR-03, PR-05, PR-07, PR-08.

## Outcome

A visitor can inspect evidence in detail and compare up to three subjects without mixing incompatible measurements.

## Slice A: Evidence explorer

Search by subject, benchmark, and task. Filter by journey/task, subject type, evaluator relationship, and evidence availability. Historical results remain available with their version/date. A benchmark detail page answers: what it measures; what the metric means; what it does not establish; available scenarios; sources; review state.

Acceptance:

- AC-060-01: Searching an alias finds the canonical subject, with exact version still visible.
- AC-060-02: A search for a subject with no results shows “No published results in this catalog” rather than implying nobody has evaluated it anywhere.
- AC-060-03: Details are accessible by click/keyboard and on mobile; critical information is never hover-only.

## Slice B: Subject profile

Show identity, subject type, tested versions, available evidence by task, capability claims separately, source/evaluation/review dates, and limitations. Missing evidence appears in the relevant task section. Show benchmark-author/provider/community attribution per result, never a single subject-level “verified” badge that covers everything.

Acceptance:

- AC-060-04: A profile with one independent result and one provider report preserves both labels.
- AC-060-05: An app mapping with no dated source displays unknown and cannot inherit model scores as app scores.

## Slice C: Comparison

Selection supports up to three canonical subjects. Adding a duplicate is a no-op with feedback; adding a fourth asks the user to remove one. Shareable URL state is validated through CB-020.

Show rows per scenario/cohort with original metric/unit and attribution. Only eligible comparisons under CB-000 can show a numerical difference or best reported value for that cohort. An eligible top value is labeled “highest reported in this comparison”, not “best AI”. Ties are shown as ties at source precision; no significance claim without supporting uncertainty. Ineligible rows remain attributed side-by-side with a specific reason; no rank, delta, or winner. No hidden average determines overall ordering.

Acceptance:

- AC-060-06: A fourth selection cannot silently remove an existing subject.
- AC-060-07: Unknown data appears unavailable; it never becomes zero or a losing score.
- AC-060-08: Different benchmark versions, date windows, or harness settings show an incompatibility reason.
- AC-060-09: Eligible values keep original precision and a metric explanation; no false statistical significance claim appears.
- AC-060-10: Default result ordering is stable and disclosed, such as alphabetical within relevance groups; it is not an undocumented quality rank.

Apply the same eligibility rules to expansion results. Workbook editing and text-to-SQL use different tasks. Following instructions within a conversation and recalling details across sessions also require their own comparison cohorts. See [CB-090](090-expansion.md).

Default comparisons use the reviewed current roster. Historical results are available through the archive. Missing scores remain explicit. See [CB-100](100-benchmark-dashboard.md).

## Slice D: Accessible presentation

Comparison tables have semantic headers and a deliberate mobile presentation. Horizontal scrolling may be used within a labeled table region; the whole page must not overflow. Charts expose equivalent table values and no color-only meaning. Empty selection, one subject, no common scenario, withdrawn results, and invalid IDs all have recovery states.

Acceptance:

- AC-060-11: Screen-reader users can associate each value with its subject, scenario, and metric.
- AC-060-12: A 320px viewport can reach subject removal controls, limitations, and sources without clipped content.
- AC-060-13: A comparison with no eligible common scenario remains useful by explaining the mismatches.

## Ready gate

Review one eligible cohort and at least three incompatible examples from real source records. If no eligible cohort can be established, ship exploration without numerical ranking; do not weaken the evidence rules to create a chart.
