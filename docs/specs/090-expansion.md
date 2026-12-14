# CB-090: Expansion research backlog

Status: Draft. Revision: 1. Depends on CB-000, CB-010 and CB-070.

The first release covers long documents, coding, and thesis/research. The priority below reflects task fit and available research. User demand and coverage of current tools still need validation.

| Priority | Workflow | First task to test | Candidate evidence and limits |
| --- | --- | --- | --- |
| 1 | Spreadsheets and data analysis | Choose a tool to fix formulas or reconcile two workbooks. Consider text-to-SQL as a separate subtask. | SpreadsheetBench for workbook manipulation. SpreadsheetBench 2 Verified omits visualization tasks. Spider 2.0 for enterprise text-to-SQL, scoped to dialect and execution environment. [SpreadsheetBench](https://arxiv.org/abs/2406.14991) · [Verified release](https://spreadsheetbench.github.io/blog/spreadsheetbench-2-verified/) · [Spider 2.0](https://arxiv.org/abs/2411.07763) |
| 2 | Long conversations and memory | Choose a tool for a long conversation or for recalling and updating preferences across sessions. | MultiChallenge covers multi-turn behavior. LongMemEval covers cross-session recall and updates. Record the actual tested memory setup. [MultiChallenge](https://arxiv.org/abs/2501.17399) · [LongMemEval](https://arxiv.org/abs/2410.10813) |
| Explore under Research | Open-web research and fact-checking | Find a hard-to-locate fact or check whether sources support claims in a report. | BrowseComp covers fact discovery. DeepResearch Bench evaluates reports and citations. Search setup and scoring affect comparison. [BrowseComp](https://arxiv.org/abs/2504.12516) · [DeepResearch Bench](https://arxiv.org/abs/2506.11763) |
| Explore | Translation and localization | Compare options for a particular language direction and type of text. | WMT results are scoped to tracks, language directions, and test material. [WMT findings](https://aclanthology.org/anthology-files/pdf/wmt/2025.wmt-1.22.pdf) |
| Explore | Customer support and office automation | Choose a system for a policy-guided support task or a task across apps. | τ-bench uses simulated support conversations and tools. OSWorld evaluates tasks in computer environments. Record tools, policies, and environment. [τ-bench](https://arxiv.org/abs/2406.12045) · [OSWorld](https://arxiv.org/abs/2404.07972) |
| Explore under Long Documents | Scanned forms, contract clauses, and public filings | Find a field on an image, locate a clause, or trace a reported figure to a filing. | Each dataset covers a specific document task. Clause extraction and financial QA support scoped evidence explanations. [DocVQA](https://arxiv.org/abs/2007.00398) · [CUAD](https://www.atticusprojectai.org/cuad/) · [FinanceBench](https://arxiv.org/abs/2311.11944) |

## Acceptance examples

- AC-090-01: A workbook editing result appears with its benchmark version and tested operations. A chart-creation request shows a coverage gap when the release omits that task.
- AC-090-02: A SQL result identifies the tested dialect and execution environment. A workbook score stays out of that comparison.
- AC-090-03: A within-session instruction-following result and a cross-session recall result appear with their own task and setup. An app memory claim requires evidence for that app.
- AC-090-04: A web fact-discovery score stays separate from evidence that a report's citations support its claims.
- AC-090-05: A translation result shows the tested source and target languages. A different direction shows a gap if coverage is missing.
- AC-090-06: An automation result includes the tested system, tools, policies, and environment where known. Missing critical conditions limit the comparison.
- AC-090-07: Document specialty guidance names the tested format and task. A clause extraction or financial QA result supports only its documented outcome.

Before promoting a candidate, check relevant tool coverage and reuse conditions, work through a source-linked result and an evidence gap, and observe whether the guide helps people who do the task. Use a subtask under an existing journey when it matches how people look for the guidance.
