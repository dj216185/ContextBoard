# CB-100 · Benchmark dashboard and model freshness

Status: Draft revision following prototype feedback, December 12, 2026.

The prototype leads with a task guide and highlights a historical GPT-4.1 versus GPT-4o comparison. The product owner wants the landing page to show benchmark data immediately, prioritize recent models, and represent models and evaluated systems accurately.

## Homepage dashboard

Put benchmark data in the first viewport, with tabs for Long Documents, Coding, and Thesis & Research. Show a sortable table for the selected benchmark scenario, with a chart where a comparable cohort exists. Each result names the tested subject and configuration, metric, evaluator, and source. Show the snapshot date and how many current models have comparable scores. Where coverage is sparse, display the available evidence and explain the gap. Keep the task guide accessible and preserve existing shared guide URLs.

Show recent releases and newly published evaluations as distinct feeds. Sort releases by verified release date and evaluations by source publication date. Display evaluation dates separately when known. The date ContextBoard checked the source belongs on the source record.

## Models, systems, and coverage

Give each model family, exact release, app or agent, and tested configuration its own identity. Keep aliases as dated mappings and preserve unresolved labels from original sources. The tested configuration includes tools, harness, and run settings where documented. Benchmark suites have their own profiles. A model release can appear before it has a benchmark result.

Default to a reviewed roster of current models based on availability, supersession, and task relevance. Include previews via a filter. Keep GPT-4-era results in an explicitly labeled historical view. A new release without comparable results shows “No comparable result yet.” Rank only within comparable cohorts under CB-000.

## Source updates

Use official release notes and model cards to verify launches and identity. Use model catalogs to discover candidates. Registry timestamps need verification before being presented as release dates. Maintain a separate result intake for each benchmark. SWE-bench is a coding candidate, scoped to its split and harness. AA-LCR v1.1 is a document candidate and advertises no public score API. Evidence for thesis tasks needs its own source review. Confirm reuse and extraction before publishing. [OpenRouter model list](https://openrouter.ai/docs/api/api-reference/models/get-models) · [SWE-bench Verified](https://www.swebench.com/verified.html) · [AA-LCR v1.1](https://artificialanalysis.ai/evaluations/artificial-analysis-long-context-reasoning)

Proposed operating targets are daily release discovery, reviewing priority launches within two business days of discovery, and weekly benchmark checks for onboarded sources. These targets are for ContextBoard's checks. Score availability follows the original evaluator. Validate imports before staging a static snapshot and retain the last good publication on source failure. Surface source check timestamps and overdue status. Measure current roster coverage and time from discovery to publication.

## Acceptance criteria

- AC-100-01: Benchmark data or a specific evidence gap appears before the task guide on mobile and desktop. All three dashboard tabs have shareable state.
- AC-100-02: A newly verified release can appear without a result. It has no numerical rank until an eligible score is published.
- AC-100-03: GPT-4-era records are available in the archive and excluded from default current comparisons.
- AC-100-04: Models, agents/apps, and benchmark suites have distinct profiles. When an alias moves to a new release, existing evaluations stay attached to the tested release.
- AC-100-05: New releases and published scores sort on their respective dates. Checking older evidence again leaves the feeds unchanged.
- AC-100-06: A source outage preserves the last validated snapshot and shows when the source check is overdue.
- AC-100-07: Scored comparisons link to their sources and identify the benchmark version and relevant test conditions.
- AC-100-08: Shared guide URLs from the prototype still open the intended workflow.

Implementation order: model identity and reviewed roster, representative current evidence and gap states, dashboard, then scheduled discovery. The operating targets and exact release roster require validation.
