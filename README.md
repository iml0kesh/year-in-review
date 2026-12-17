# 2026 Year in Review · Engineering Radar

A faithful recreation of the **Cloudflare Radar 2026 Year in Review** experience, redesigned for **company & engineering insights** (story points closed, sprint velocity, shipped epics, AI coding agent adoption, microservice traffic, incidents, and security patching).

Built with **React 19**, **TypeScript**, and **Vite**, with zero heavy chart library dependencies—every visualization uses lightweight custom `<canvas>` and `<svg>` components.

## Chapters Included

- **Hero (`2026` Matrix Canvas):** Animated dot-matrix `2026` numerals built out of your company's metrics, ticket IDs, and release tags, plus headline KPIs.
- **01 · Delivery:** Searchable shipped-milestone mosaic (`Jan`–`Nov`), Top-10 segmented leaderboard (**Epics | Sprints | Releases**), and three scroll-themed deep dives (Platform Migration, 24h Global Ship-a-thon, and Peak Rollout).
- **02 · AI & Bots:** Animated code-to-agent flow diagram, monthly automation area chart, 6-card repo AI readiness sparklines, and Top-10 AI models & providers leaderboard.
- **03 · Architecture:** Service concentration KPIs and an interactive **Map | Bar chart** regional traffic view.
- **04 · Reliability:** Incident map and sortable list view filterable by root cause (`Deploy Regression`, `Cloud Provider`, `Database Lock`, `Traffic Spike`, etc.).
- **05 · Security:** Passkey/MFA adoption curve, interactive stacked vulnerability bar chart with play/pause year scrubber, daily patch heatmap, and per-CVE mitigation sparklines.

## Plugging In Your Company Data

All copy, numbers, charts, milestones, and metrics live in a single typed file:

```ts
src/data/companyStats.ts
```

Replace the dummy values in `companyStats` with exports from Jira/Linear, GitHub, your AI gateway, cloud telemetry, PagerDuty, and Dependabot/Snyk.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
