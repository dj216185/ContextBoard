# CB-040: Coding guidance

Status: Draft. Revision: 1. Depends on: CB-000, CB-010, CB-020. Requirements: PR-01 through PR-06.

## Outcome

A developer can choose evidence relevant to their coding task while understanding the difference between a model, an editor integration, and an agent system.

## Slice A: Task and environment

Subtasks: complete/generate code; understand a repository; resolve an issue or implement a change. Optional constraints: programming language; app/editor vs API vs local access; single-file vs multi-file work. Framework can be descriptive where sourced evidence supports it. Do not imply coverage of every framework or language.

Mapping for research: RepoBench for repository completion; LongBench v2's relevant category for repository understanding; SWE-bench's matched split/configuration for issue resolution; LiveCodeBench's matched dated scenario for programming tasks. An algorithmic coding result cannot be labeled a full repository-change test.

Acceptance:

- AC-040-01: A repository-understanding result is labeled separately from issue resolution.
- AC-040-02: A Rust selection does not turn Python-only issue evidence into directly relevant Rust evidence.
- AC-040-03: Unknown language coverage remains unknown and is not silently treated as support.

Natural-language database queries fit the proposed data analysis journey. Keep repository issue resolution in Coding. When a SQL result is relevant to both, retain its dialect and test setup wherever it appears. See [CB-090](090-expansion.md).

## Slice B: System-aware results

Show tested subject type and components. For agent-system evidence expose agent/version, underlying model, tools, retrieval, attempts, budget, benchmark split, and run attribution as reported. Unknown values are visible in the details and can block comparison. Do not present a system score as proof that any app with the same model will perform similarly.

Results can list directly relevant, partial, and historical evidence with explanations. Current app availability/capabilities require official dated records. Lack of current app evidence is a meaningful gap even when model results exist.

Acceptance:

- AC-040-04: Two agent systems sharing one model remain separate result subjects.
- AC-040-05: A common-harness result identifies the harness, not only the model's marketing name.
- AC-040-06: Different attempt budgets cannot produce a ranked delta, even if the benchmark title matches.
- AC-040-07: Older or unavailable tool versions are clearly historical; they are not actionable current picks.

## Slice C: Next checks

Offer task-specific editorial validation steps: choose a representative small change; establish baseline tests; verify the change and tests; inspect changed files; record cost/time; repeat on a second kind of task if appropriate. Do not ask users to upload private repositories to ContextBoard.

For code completion, use representative cross-file dependencies. For understanding, ask questions whose answers can be verified in the repository. For issue resolution, assess task success with relevant tests and review, not fluent explanations alone.

Acceptance:

- AC-040-08: A completion flow and an issue-resolution flow display different checks.
- AC-040-09: Project size inputs never produce an unsupported “handles N files/LOC” rating.
- AC-040-10: No coding guidance requires executing arbitrary source or code inside the website.

## Verification and ready gate

Before implementation, onboard one real coding result with full subject/system attribution, plus a deliberately incompatible comparison example. User testing must include multi-file work and a language mismatch; general satisfaction with a model leaderboard is insufficient.
