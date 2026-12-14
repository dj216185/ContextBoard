# CB-020: Shared task entry and navigation

Status: Draft. Revision: 1. Depends on: CB-010. Requirements: PR-01, PR-07, PR-08.

## Outcome

A first-time visitor can describe their task and reach relevant guidance without knowing model names, tokens, or benchmark names.

## Slice A: Entry

The main entry question is: “What do you want AI to help with?” Three equally findable choices: “Work with documents”, “Work with code”, “Research or write a thesis”. Navigation also exposes “Explore the evidence” and “How we assess evidence”. These labels are draft UX copy, to test with users.

Choosing a journey reveals its subtask options, followed by only relevant optional constraints. Each question explains why the answer matters. Unknown is a valid answer for size, domain, and material. No account, file upload, or personal information is required.

The homepage leads with the [benchmark dashboard](100-benchmark-dashboard.md). The guide remains a separate entry point and preserves existing shared selections. Ask for inputs when they affect evidence applicability.

Acceptance:

- AC-020-01: All three journeys are reachable from the guide entry screen on desktop and mobile.
- AC-020-02: A visitor can reach guidance after selecting only journey/subtask and leaving optional fields unknown.
- AC-020-03: Changing journey removes incompatible fields and explains the reset without retaining hidden filters.
- AC-020-04: “Explore the evidence” is accessible without completing the task entry.

Use the [expansion backlog](090-expansion.md) to evaluate future task options. A candidate can use an existing journey when users look for the task there. A new top-level entry needs reviewed content and a tested path through the selector.

## Slice B: State and navigation

Use shareable URL state for task selection and comparison IDs. Back/forward preserves the selection. Unknown URLs/IDs produce a useful recovery state. Ignore unsupported query keys; reject invalid values with a visible reset option. URL state contains no document text, code, thesis title, or other user material.

Entry, results, subject details, benchmark details, and methodology have stable routes. Exact route syntax is finalized with the framework; proposed routes are /, /guide, /subjects/[id], /benchmarks/[id], /compare, and /methodology.

Acceptance:

- AC-020-05: A copied guide URL reproduces the same selection against the same current snapshot, with its snapshot version visible.
- AC-020-06: If that snapshot changes, the page labels the current snapshot; it does not pretend to reproduce historical results. Historical snapshot URLs are out of first-release scope.
- AC-020-07: Browser Back returns to the prior selection without losing focus context.
- AC-020-08: Invalid query values show an explanation and a reset action; they do not crash or apply an arbitrary task.

## Slice C: Accessibility and states

Use native, labeled form controls; keyboard focus is visible. Submission moves focus to the result heading and announces the updated result count. Changing a filter does not unexpectedly navigate on focus alone. Touch controls target at least 44 CSS pixels as a product target. Text and control contrast follow WCAG 2.2 AA requirements.

For a small static catalog, filtering is local. If loading is required, expose a named loading state. Failures show a retry/reset path. Empty and insufficient-evidence states name the constraint that could not be supported, preserving user selection.

Acceptance:

- AC-020-09: The entire entry works with keyboard only and at 200% zoom.
- AC-020-10: At 320 CSS pixels width, no control or explanatory text is clipped.
- AC-020-11: Filter updates announce completion without repeatedly interrupting screen-reader navigation.
- AC-020-12: No-match results offer a specific filter reset and evidence explanation.

## Ready gate

Confirm that each question changes an actual content decision using the three onboarding samples. Remove questions that do not affect evidence relevance or practical guidance. Visual styling is intentionally not selected by this spec.
