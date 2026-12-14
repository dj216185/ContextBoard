# CB-080: Validation, deployment, and release gates

Status: Draft. Revision: 1. Depends on all feature specs. Requirements: PR-08 through PR-11.

## Outcome

The product is tested for trustworthy decisions across all three journeys, not merely for a successful frontend build.

## Gate 0: Research/specification review — current stage

Deliverables: research report; product scope; evidence policy; data contract; task/journey specs; stack ADR. All remain drafts until actual review. No application scaffolding, packages, or deployment should be started while the user-requested research/specification stage is active.

Exit evidence: scope decision recorded; critical open questions assigned/resolved; proposed acceptance criteria reviewed. Desk research does not substitute for interviews or production source onboarding.

## Gate 1: Content feasibility

Create a small, real coverage matrix spanning all three journeys. Proposed minimum sample: two subjects with document evidence; two coding system/model subjects; two research/tool subjects, which may overlap where justified. These are content targets, not permission to invent coverage or force equal source counts.

For each journey record a directly applicable result if available, a partial result, and a meaningful gap. Check exact versions/configurations and permitted reuse. If current research-tool comparisons are absent, the journey can provide capability profiles and evidence gaps, but must not present a ranked effectiveness recommendation.

Exit evidence: validated sample records; reviewed explanation; at least one eligible comparison cohort or an explicit decision to defer numeric ranking. Resolve whether the catalog is useful with these constraints before scaling it.

Run initial problem interviews and paper/content walkthroughs across all three journeys at this stage. They can use the same pilot cohort described under Gate 3. Record current behavior and whether the proposed guidance answers a real decision before investing in application development; leave interactive usability testing for the working prototype. The existing worked desk-research examples are inputs, not substitutes for this step.

## Gate 2: Implementation verification

Build only Ready slices. Each slice has a traceable verification note. Meaningful automated checks should cover source/schema integrity, comparability, filtering/state, and critical user paths. Do not create superficial tests that merely mirror markup.

| Check | Acceptance |
| --- | --- |
| Data trust | All published performance claims resolve to reviewed source/result/configuration records; unknowns never become zero. |
| Comparison | Incompatible setup fixtures never yield a winner or delta; exact eligible fixtures preserve units and precision. |
| Journey flow | Documents, coding, and thesis each work from entry through results/gaps to sources and next checks. |
| Sharing | Valid state round-trips; invalid/obsolete IDs recover; browser history behaves correctly. |
| Accessibility | Keyboard, focus, semantic forms/tables, screen-reader announcements, 200% zoom, 320px reflow, contrast and reduced-motion checked. Automated tooling supplemented with manual checks. |
| Responsive | Inspect mobile and desktop, including long names, long source titles, missing values, and empty states. |
| Performance | Proposed lab budget: initial compressed JS <=200 KiB for the task page; Lighthouse mobile performance >=90 over a documented repeatable local run. Record browser/device/network and catalog size. These are engineering targets, not measured results. |
| Production output | Build succeeds; all generated links/routes work from the production output; no client-side secrets or runtime upstream scraping. |
| Recovery | Bad snapshot/update leaves previous publication available; missing local data produces useful error behavior. |

Do not claim WCAG conformance from an automated score. Do not claim real-world Core Web Vitals before sufficient field data exists.

## Gate 3: Formative pilot

Recruit 12 consenting participants, four per journey, doing representative recent tasks. Start with problem interviews and a paper/content walkthrough before polishing the UI. Later use the working prototype. Ask neutral prompts and observe behavior; do not teach the intended answer first.

Suggested prompts:

1. Describe the last time you chose an AI tool for this task. What went wrong or took time?
2. Use this guide to decide what you would try next. Explain your reasoning aloud.
3. Find what supports this result and explain what was actually tested.
4. Would that result establish the same performance in your app/material? Why?
5. What would you verify before relying on the output?
6. What would cause you to return to this guide rather than use your current approach?

Record journey, task, unaided completion, source discovery, evidence comprehension, app/model misunderstanding, useful decision/check, blockers, and optional return follow-up. Do not collect private document or repository contents. Obtain permission before recording or storing identifiable interview notes.

Proposed exit criteria: the per-journey thresholds in PRODUCT.md. Any persistent false-guarantee interpretation is a trust defect to fix before public launch. Small pilot counts are directional and cannot establish market-wide demand or statistical performance differences.

## Gate 4: Deployment preparation

Proposed: static production output from the agreed framework, deployable to a conventional static host. Select host based on actual current terms, project ownership, domain needs, and budget during implementation. No hosting bill/free-tier guarantee is made here.

Document build command, output directory, environment requirements, preview URL, cache/header config where supported, and rollback steps. Verify deep links, 404, share state, source links, and production accessibility. Publishing is a distinct step; preparation is not a deployment.

Acceptance:

- AC-080-01: Every release names dataset/spec/app revisions and verification evidence.
- AC-080-02: Each of the three journeys has completed pilot observations reported separately.
- AC-080-03: Public copy contains no unsupported reliability/page-size/coding/thesis guarantees.
- AC-080-04: A documented previous snapshot/build can be restored.
- AC-080-05: Any unmet criterion or deferred feature is stated in the release note, not silently marked passed.

## Gate 5: Learn after launch

With appropriate user consent and a configured collection mechanism, track result/source use and task completion without document contents. Until collection exists, use interviews and optional feedback rather than fake analytics counters. Investigate returning users and real decision changes before adding more benchmarks, a backend, or paid features.

## Expansion validation

Before moving to expansion, verify the [dashboard revision](100-benchmark-dashboard.md) against the current roster, archive, missing scores, and failed refresh scenarios.

Evaluate each [expansion candidate](090-expansion.md) with people who do the task. Check which tools they use, whether relevant results are available, and whether the guide helps them choose or verify an output. The first-release pilot covers documents, coding, and thesis/research.

## Current verification status

Desk research and draft documentation only. No application checks, accessibility checks, benchmark reruns, user interviews, content-publication approvals, or deployments have occurred.
