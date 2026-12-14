# ContextBoard

The [expansion backlog](docs/specs/090-expansion.md) prioritizes spreadsheets and data analysis, followed by long conversations and memory.

Evidence-based guidance for choosing AI models and tools for long documents, coding, and thesis research.

**Current state: local prototype.** The guide covers long documents, coding, and thesis research. Explore the catalog, read source details, and share comparisons from its public routes.

The homepage implements the [dashboard revision](docs/specs/100-benchmark-dashboard.md) with three benchmark categories, published evidence and coverage gaps, recent releases, a preview filter, and an archive. The task guide lives at `/guide/`. Existing homepage guide links still open the guide.

## Refresh the catalog

Run `node scripts/discover-models.mjs <output-path>` to collect candidate model listings from OpenRouter. The scheduled GitHub workflow uploads this report for review. Verify release and lifecycle information against provider sources before updating `lib/benchmark-dashboard.ts`. Review benchmark sources independently and preserve the exact evaluated subject, setup, attribution, and date. The workflow produces a discovery artifact and the static site is published from the reviewed catalog, so a fetch failure leaves the published snapshot intact. Benchmark results and source freshness are reviewed manually in this version.

## Run locally

For GitHub-hosted code deployments, connect the repository in Vercel or add a team-scoped `VERCEL_TOKEN` to the GitHub Actions repository secrets. The production workflow builds the site on main pushes and deploys through the token when configured. Use one deployment path to avoid duplicate builds.

The homepage compares leading providers across five use cases using the CC BY 4.0 [Arena dataset](https://huggingface.co/datasets/lmarena-ai/leaderboard-dataset). The detailed catalog lives at `/dashboard/`. Run `node scripts/refresh-arena.mjs` to refresh the checked-in Arena snapshot. GitHub Actions runs the same import daily, builds changed snapshots before pushing, and leaves the existing snapshot intact if validation fails. The public homepage fetches the validated snapshot from the repository and falls back to the bundled copy. Data can update independently of a Vercel deployment. Connecting the repository in Vercel enables automatic code deployments.

Use Node.js 22.17 or later. Run `npm ci` and `npm run dev`, then open the local address printed by Next.js.

## Production

Run `npm run build` to check the catalog and generate the site in `out/`. Publish that directory to a static host with CDN caching and directory index support. Each shareable page and profile has an HTML file. The host must serve `404.html` for unknown routes. Use atomic releases so HTML and its matching assets arrive together.

The included `public/_headers` config targets hosts that support that format. On other hosts, configure long-lived immutable caching for fingerprinted assets under `/_next/static/` and revalidation for HTML. Filtering and comparisons run locally. Hosting bandwidth, cache-hit ratio, and the deployed host determine traffic capacity.

Start with the [research report](docs/research/2026-12-11-research.md), then the [product brief](PRODUCT.md), and the [specification index](docs/specs/README.md). The [source register](docs/research/sources.md) records the primary sources checked on December 11, 2026.

The prototype uses TypeScript, Next.js and Node tooling. Update `lib/catalog.ts` to curate evidence, then rebuild the site. The [catalog snapshot](docs/research/catalog-snapshot.md) explains the source conditions.

## Working agreement

Research -> product requirements -> evidence policy and data contract -> granular feature spec -> acceptance examples -> implementation -> verification.

The user authorized implementation after the research and specification phase. The specifications describe the broader release goals. User studies and production deployment are future work.
