# ContextBoard product brief

Status: Draft for review. Updated: 2026-12-11. Research: [research report](docs/research/2026-12-11-research.md).

## Purpose

Help someone choose an AI model or tool for a particular task, understand the evidence behind that choice, and know what to verify before relying on it.

User-confirmed requirements:

- Serve people working with long documents, coding, thesis writing/research, and related tasks.
- Keep the language understandable and the experience easy to use.
- Favor straightforward deployment and maintainability.
- Research before development; use granular specification-based development.
- People researching long documents are an important audience. This does not exclude coding or thesis users.

## Product boundary

The working interpretation of the supplied idea is a research and decision-support service. People bring a description of their task, not their private documents or code. The service explains published evidence and tool capabilities; it does not execute the research task, write a thesis, or modify a repository in the initial release.

This interpretation follows the original research-translation proposal. Uploads, paid AI calls, autonomous agents, accounts, and collaborative workspaces would be separate product decisions. They are not necessary to validate this product.

## Three first-release journeys

| Journey | Representative question | Subtasks that must remain distinct |
| --- | --- | --- |
| Long documents | Which options have evidence for comparing details across these reports? | Fact retrieval; connecting facts; summarization; citations; tables/scans |
| Coding | What should I evaluate for a change spanning several files? | Code completion; repository understanding; issue resolution; language/framework fit |
| Thesis and research | What should I use to understand papers and build a literature review? | Single-paper questions; multi-paper synthesis; source discovery; citation support; figures; writing revision |

All three journeys must be navigable in the first user-testable prototype. Depth can differ with evidence availability. An honest evidence-gap page is acceptable; a fabricated recommendation is not. Long chats and persistent memory remain separate future journeys, with room in the taxonomy now.

## Expansion priorities

**Spreadsheets and data analysis** is the first candidate, with distinct tasks for workbook editing and querying databases. **Long conversations and memory** is second, with separate evidence for following a conversation and recalling or updating information across sessions.

Open-web research can be explored under Research. Scanned forms, contract clause extraction, and questions about public filings fit under Long Documents. Translation and localization, customer support, and office automation remain research candidates. See the [expansion backlog](docs/specs/090-expansion.md).

## Value proposition to test

A task description becomes an evidence-backed shortlist or a clear explanation of why the available evidence cannot support one, plus a practical validation checklist.

This is a hypothesis, not a demonstrated market advantage. Broad benchmark aggregation and source labels already exist elsewhere. The proposed difference is useful translation into decisions for these three workflows.

## Product requirements

The [dashboard revision](docs/specs/100-benchmark-dashboard.md) reflects prototype feedback. Show benchmark results and recent releases on the homepage, prioritize a reviewed current model roster, and keep historical results available through the archive.

| ID | Requirement | Priority |
| --- | --- | --- |
| PR-01 | The homepage leads with a benchmark dashboard across all three journeys and links to the task guide. | First release |
| PR-02 | Every factual performance statement links to its supporting result and source. | First release |
| PR-03 | Display tested model/system identity, benchmark version, task, evaluator, and limitations. | First release |
| PR-04 | Keep model evidence and app capability claims distinct. | First release |
| PR-05 | Compare only comparable results; expose missing evidence and conflicts. | First release |
| PR-06 | Explain source-supported next steps and checks for the selected workflow. | First release |
| PR-07 | People can reopen/share their selection and compare up to three subjects. | First release |
| PR-08 | Support mobile, keyboard operation, accessible charts/tables, and plain English. | First release |
| PR-09 | Curated content changes are versioned, reviewed, and reversible. | First release |
| PR-10 | Keep runtime cost and deployment complexity low; no secret keys in clients. | First release |
| PR-11 | Track actual comprehension and decision usefulness in a balanced user study. | Before public launch |

## Success measures

Proposed pilot: 12 participants, four per journey, using a recent real task. This is formative research, not a statistically representative study. Log each journey separately so strong document results cannot hide failed coding or thesis experiences.

- At least three of four participants in each journey can reach a relevant result/evidence-gap explanation without assistance.
- At least three of four in each journey can explain why a recommendation applies or why the evidence is insufficient.
- All participants can find a source; none should leave believing a model benchmark guarantees app performance.
- Record whether the guide changed a shortlist, prevented a wrong assumption, or supplied a useful validation step. Collect concrete examples rather than satisfaction alone.
- Invite optional return visits after one to two weeks. Retention, willingness to pay, and revenue remain unvalidated.

Thresholds above are proposed decision criteria, not findings or industry standards. A failed trust/comprehension result triggers revision even if users like the visuals.

## First-release exclusions

No universal best-AI score; no guaranteed page/project-size limits; no automatic thesis-quality score; no claim that benchmark publication means independent verification. No runtime scraping or user file uploads. No medical/legal specialty verdicts without an additional evidence review.

## Unresolved decisions

Research can inform but cannot settle willingness to pay, preferred visual direction, maintenance hours the owner can commit, or whether users want future task execution. Architecture is proposed in [ADR-001](docs/decisions/ADR-001-stack.md). See the [release plan](docs/specs/080-validation-release.md) for explicit gates and the [spec index](docs/specs/README.md) for current state.
