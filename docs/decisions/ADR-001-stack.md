# ADR-001: Proposed implementation stack

Status: Proposed, pending product/spec review. Date: 2026-12-11.

## Decision to make

Choose a stack for a source-backed comparison and guidance product with interactive task selection, profiles, charts/tables, and versioned editorial data. Ease of development, understandable code, low operational cost, accessibility, and simple deployment matter more than unmeasured backend throughput.

## Proposal

Use TypeScript throughout application and content tooling, with Next.js/React for the web interface and Node.js tooling for validation, build-time data processing, and later source adapters. Start with static generation and client-side state/filtering, backed by reviewed JSON records in version control. Do not install dependencies until the relevant specifications are ready.

Node.js is a runtime, not a language. The initial site needs no continuously running application backend. This still supports a Node backend later if an agreed feature needs one.

## Alternatives

| Option | Fit for this scope | Tradeoff / trigger |
| --- | --- | --- |
| TypeScript + Next.js + Node tooling | Shared types and one toolchain; suitable for interactive routes and structured content. | More client complexity than a mainly static publication; static export excludes server-dependent features. |
| TypeScript + Astro, with interactive islands | Strong alternative for a reading-heavy product with a small interactive selector. | Choose if prototype research shows reading dominates and app-style state stays limited. |
| Python + TypeScript frontend | Useful ecosystem for future benchmark execution/document processing. | Adds a second runtime/deployment before those jobs are required; can add a separate offline worker later. |
| Go + TypeScript frontend | Reasonable for an independently deployed API/service. | No measured API workload or concurrency need justifies it now. |
| Rust + TypeScript frontend | Useful for specific measured native/high-performance components. | No current hot path warrants the additional integration and maintenance. |

These are scope-based engineering judgments, not benchmark claims about language performance.

## Deployment model

Build reviewed data + pages into a static artifact. Publish the artifact to an agreed static host, with browser filtering/comparison against the shipped dataset. Use no runtime scraping, model API keys, database, or paid inference for initial guidance. Source maintenance happens in a separate reviewed workflow.

[Next.js static export](https://nextjs.org/docs/app/guides/static-exports) supports static hosting but excludes features requiring runtime request state/server execution. If accounts, private saved projects, runtime form handling, or live data become required, revise the architecture and switch to an appropriate server deployment rather than pretending static export supports them.

[Astro's rendering documentation](https://docs.astro.build/en/guides/on-demand-rendering/) confirms a static default with optional adapters for dynamic routes. It remains a viable alternative; Next.js is proposed because the current brief emphasizes interactive guidance and comparisons alongside reading.

## Boundaries and future triggers

- Add a database only when actual shared edits, accounts, or catalog/query scale makes reviewed files inadequate.
- Add a server endpoint when a reviewed requirement needs private state or runtime external access.
- Add Python workers only when approved evaluation/document jobs need its libraries. Keep that job contract independent of the website.
- Consider Go/Rust only after profiling identifies a problem that an additional service/runtime usefully solves.
- Add scheduled ingestion after source-specific onboarding and manual publishing work. Scheduling does not imply automatic publication.

The [expansion candidates](../specs/090-expansion.md) fit the proposed static catalog when delivered as published guidance. Executing SQL, editing workbooks, running browser agents, or storing chat history would each require an architecture review if added to scope.

## Verification before acceptance

Review representative data volumes, interaction requirements, static deep-link behavior, deployment portability, current framework/runtime support, and actual host terms at implementation time. Exact package versions, host, region, analytics vendor, and costs are deliberately unselected. This ADR authorizes no deployment and makes no promise of zero ongoing cost.
