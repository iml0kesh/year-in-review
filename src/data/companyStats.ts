export interface RankedHighlight {
  rank: string;
  date: string;
  title: string;
  subtitle: string;
  delta: string;
}

export interface MilestoneTile {
  id: string;
  month: string;
  code: string;
  title: string;
  storyPoints: number;
  team: string;
  impact: string;
}

export interface AIReadinessMetric {
  id: string;
  label: string;
  value: string;
  previous: string;
  series: number[];
}

export interface ServiceTrafficShare {
  id: string;
  name: string;
  region: string;
  sharePct: number;
  requestsPerDay: string;
  p99Ms: number;
  lat: number;
  lng: number;
  changePct: string;
}

export type IncidentCause =
  | 'Deploy Regression'
  | 'Cloud Provider'
  | 'Database Lock'
  | 'Traffic Spike'
  | 'Config Drift'
  | 'Third-Party API'
  | 'Other';

export interface IncidentMarker {
  id: string;
  title: string;
  region: string;
  date: string;
  durationMin: number;
  severity: 'SEV-1' | 'SEV-2' | 'SEV-3';
  cause: IncidentCause;
  lat: number;
  lng: number;
  storyPointsToFix: number;
}

export interface YearlySecurityBar {
  year: number;
  critical: number;
  high: number;
  medium: number;
  low: number;
  info: number;
}

export interface MitigatedVulnRow {
  id: string;
  name: string;
  cve: string;
  peakValue: string;
  series: number[];
}

/**
 * ============================================================================
 * REPLACE THIS FILE WITH YOUR OWN COMPANY STATS
 * Every number, label, chart series, and milestone on the page flows from here.
 * ============================================================================
 */
export const companyStats = {
  company: {
    brandName: 'Acme',
    productLabel: 'Engineering Radar',
    year: 2026,
    heroTitle: 'Year in Review',
    heroSubtitle:
      'How our engineering org shipped, scaled, and defended in 2026, as seen from Jira, GitHub, and production telemetry.',
    heroHighlights: [
      { label: 'Story Points Closed', value: '14,820 pts' },
      { label: 'PRs Merged', value: '6,418' },
      { label: 'Prod Deploys', value: '2,194' },
      { label: 'Uptime SLA', value: '99.97%' },
    ],
    matrixTokens: [
      '14,820',
      'PR#4192',
      '99.97%',
      'ENG-842',
      'v4.12.0',
      '+38pts',
      'SHIPPED',
      'CI:PASS',
      '0.42s',
      'SEV-0',
      'CORE-API',
      '2,194',
      'DEPLOY',
      'P99:28ms',
      'LGTM',
      'K8S-US',
    ],
    copyright: '© 2026 Acme Engineering. Replace with your company footer.',
    liveDashboardUrl: '#appendix',
    blogPostUrl: '#appendix',
  },

  overview: {
    title: "Our engineering 2026, in five chapters",
    lede:
      'A lot can happen in 26 two-week sprints. At product scale, velocity and reliability move together — which is why every December we step back and measure what actually changed across our codebase, AI workflows, infrastructure, and incidents.',
    chapters: [
      {
        num: '01',
        id: 'delivery',
        title: 'Delivery',
        subtitle: 'What we built and shipped',
        description:
          '14,820 story points closed across 184 shipped milestones, 26 sprints, and three major launch moments.',
      },
      {
        num: '02',
        id: 'ai-automation',
        title: 'AI & Bots',
        subtitle: 'The agentic engineering org',
        description:
          'How AI coding agents and CI bots accelerated PR throughput, repo readiness, and which LLMs devs chose.',
      },
      {
        num: '03',
        id: 'architecture',
        title: 'Architecture',
        subtitle: 'Who carries the workload',
        description:
          'Top product squads by throughput, edge service adoption, and how compute concentrated across core services.',
      },
      {
        num: '04',
        id: 'reliability',
        title: 'Reliability',
        subtitle: 'Incidents and uptime',
        description:
          'The 42 production incidents, deploy rollbacks, and upstream cloud outages we navigated across regions.',
      },
      {
        num: '05',
        id: 'security',
        title: 'Security',
        subtitle: 'Vulnerabilities and defenses',
        description:
          'Passkey/SSO enforcement, dependency hygiene, and the 1,284 CVEs our automated pipelines patched.',
      },
    ],
  },

  chapter01: {
    title: 'Delivery',
    lede:
      'In 2026, our 12 product and platform squads closed 14,820 story points (+28% YoY) across 6,418 merged pull requests and 2,194 production deployments.',
    milestonesTitle: 'Shipped milestones',
    milestonesDescription:
      'Every major epic, launch, and infrastructure migration shipped between January and November — filterable by squad or keyword.',
    milestones: [
      { id: 'm1', month: 'Jan', code: 'ENG-104', title: 'Unified Auth v3', storyPoints: 89, team: 'Identity', impact: '-42% login latency' },
      { id: 'm2', month: 'Jan', code: 'ENG-118', title: 'Zero-Downtime Postgres 17', storyPoints: 144, team: 'Core Data', impact: '0ms cutover pause' },
      { id: 'm3', month: 'Jan', code: 'ENG-132', title: 'Webhook Retry Queue', storyPoints: 55, team: 'Integrations', impact: '99.99% delivery' },
      { id: 'm4', month: 'Jan', code: 'ENG-149', title: 'Dark Mode Design Tokens', storyPoints: 34, team: 'Design Sys', impact: '100% parity' },
      { id: 'm5', month: 'Feb', code: 'ENG-201', title: 'Realtime Billing Ledger', storyPoints: 112, team: 'FinOps', impact: 'Instant invoices' },
      { id: 'm6', month: 'Feb', code: 'ENG-219', title: 'GraphQL Edge Cache', storyPoints: 76, team: 'Platform', impact: '-61% origin load' },
      { id: 'm7', month: 'Feb', code: 'ENG-240', title: 'SAML JIT Provisioning', storyPoints: 68, team: 'Enterprise', impact: '40+ orgs onboarded' },
      { id: 'm8', month: 'Feb', code: 'ENG-255', title: 'AI PR Reviewer Bot', storyPoints: 42, team: 'DevEx', impact: '-34% review wait' },
      { id: 'm9', month: 'Mar', code: 'ENG-310', title: 'EU Sovereign Region', storyPoints: 210, team: 'Infra', impact: 'Frankfurt live' },
      { id: 'm10', month: 'Mar', code: 'ENG-328', title: 'CSV Streaming Export', storyPoints: 39, team: 'Analytics', impact: '10M rows < 4s' },
      { id: 'm11', month: 'Mar', code: 'ENG-341', title: 'Mobile Offline Sync', storyPoints: 95, team: 'Mobile', impact: '99.4% sync rate' },
      { id: 'm12', month: 'Apr', code: 'ENG-402', title: 'Usage-Based Metering', storyPoints: 128, team: 'FinOps', impact: 'Sub-second rollup' },
      { id: 'm13', month: 'Apr', code: 'ENG-419', title: 'Audit Log Export API', storyPoints: 52, team: 'Security', impact: 'SOC2 Type II pass' },
      { id: 'm14', month: 'Apr', code: 'ENG-437', title: 'Playwright Sharding', storyPoints: 45, team: 'DevEx', impact: 'CI 18m -> 5m' },
      { id: 'm15', month: 'May', code: 'ENG-508', title: 'Workflow Builder v2', storyPoints: 165, team: 'Product', impact: '3.2x adoption' },
      { id: 'm16', month: 'May', code: 'ENG-522', title: 'Redis Cluster Split', storyPoints: 84, team: 'Core Data', impact: '3x headroom' },
      { id: 'm17', month: 'Jun', code: 'ENG-601', title: 'APAC Edge PoPs', storyPoints: 118, team: 'Infra', impact: 'Tokyo + Singapore' },
      { id: 'm18', month: 'Jun', code: 'ENG-624', title: 'Custom RBAC Roles', storyPoints: 92, team: 'Enterprise', impact: 'Granular scopes' },
      { id: 'm19', month: 'Jul', code: 'ENG-704', title: 'Q3 Platform Migration', storyPoints: 340, team: 'All Squads', impact: 'Monolith split' },
      { id: 'm20', month: 'Jul', code: 'ENG-739', title: 'OpenTelemetry Traces', storyPoints: 63, team: 'SRE', impact: '100% service span' },
      { id: 'm21', month: 'Aug', code: 'ENG-805', title: 'Global Ship-a-thon', storyPoints: 215, team: 'Company', impact: '29 prototypes' },
      { id: 'm22', month: 'Aug', code: 'ENG-842', title: 'Semantic Search Index', storyPoints: 108, team: 'AI Core', impact: 'p95 38ms' },
      { id: 'm23', month: 'Sep', code: 'ENG-911', title: 'SDK v4.0 Type-Safe', storyPoints: 130, team: 'SDK', impact: 'Zero breaking bugs' },
      { id: 'm24', month: 'Sep', code: 'ENG-945', title: 'Rate Limiter v2', storyPoints: 58, team: 'Edge', impact: 'DDoS auto-shield' },
      { id: 'm25', month: 'Oct', code: 'ENG-1012', title: 'Passkey First Login', storyPoints: 74, team: 'Identity', impact: '71% passkey share' },
      { id: 'm26', month: 'Oct', code: 'ENG-1044', title: 'Multi-Region Failover', storyPoints: 156, team: 'Infra', impact: 'RTO < 45s' },
      { id: 'm27', month: 'Nov', code: 'ENG-1120', title: 'v4.0 Peak Rollout', storyPoints: 280, team: 'All Squads', impact: '4.8x peak RPS' },
      { id: 'm28', month: 'Nov', code: 'ENG-1168', title: 'Agent MCP Gateway', storyPoints: 96, team: 'AI Core', impact: '18 internal tools' },
    ] as MilestoneTile[],

    leaderboardTitle: 'What moved our velocity the most',
    leaderboardTabs: {
      Epics: {
        description:
          'The top 10 epics ranked by story points closed and engineering hours invested across 2026.',
        items: [
          { rank: '01', date: 'Jul–Sep', title: 'Q3 Core Platform Service Split', subtitle: 'Platform & Core Data · 340 pts', delta: '+340 pts' },
          { rank: '02', date: 'Oct–Nov', title: 'v4.0 Black Friday Scale & Edge', subtitle: 'All Squads · 280 pts', delta: '+280 pts' },
          { rank: '03', date: 'Aug', title: '24h Global Ship-a-thon Productionize', subtitle: 'Cross-functional · 215 pts', delta: '+215 pts' },
          { rank: '04', date: 'Feb–Mar', title: 'EU Sovereign Cloud Launch (FRA)', subtitle: 'Infra · 210 pts', delta: '+210 pts' },
          { rank: '05', date: 'Apr–May', title: 'Visual Workflow Builder v2', subtitle: 'Product · 165 pts', delta: '+165 pts' },
          { rank: '06', date: 'Sep–Oct', title: 'Active-Active Multi-Region Failover', subtitle: 'Infra & SRE · 156 pts', delta: '+156 pts' },
          { rank: '07', date: 'Jan', title: 'Zero-Downtime Postgres 17 Upgrade', subtitle: 'Core Data · 144 pts', delta: '+144 pts' },
          { rank: '08', date: 'Aug–Sep', title: 'Type-Safe Public SDK v4.0', subtitle: 'SDK & DX · 130 pts', delta: '+130 pts' },
          { rank: '09', date: 'Mar–Apr', title: 'Real-Time Usage Metering Pipeline', subtitle: 'FinOps · 128 pts', delta: '+128 pts' },
          { rank: '10', date: 'May–Jun', title: 'APAC Edge PoP Expansion', subtitle: 'Infra · 118 pts', delta: '+118 pts' },
        ] as RankedHighlight[],
      },
      Sprints: {
        description:
          'The highest-velocity two-week sprints compared against our rolling 2025 baseline (460 pts/sprint).',
        items: [
          { rank: '01', date: 'Sprint 22', title: 'Pre-Black Friday Freeze & Hardening', subtitle: 'Nov 2–15 · 742 pts closed', delta: '+61.3%' },
          { rank: '02', date: 'Sprint 16', title: 'Post-Hackathon Ship Week', subtitle: 'Aug 10–23 · 698 pts closed', delta: '+51.7%' },
          { rank: '03', date: 'Sprint 14', title: 'Platform Migration Cutover', subtitle: 'Jul 13–26 · 675 pts closed', delta: '+46.7%' },
          { rank: '04', date: 'Sprint 06', title: 'EU Launch Readiness Push', subtitle: 'Mar 23–Apr 5 · 640 pts closed', delta: '+39.1%' },
          { rank: '05', date: 'Sprint 20', title: 'Q4 Security & Passkey Sprint', subtitle: 'Oct 5–18 · 624 pts closed', delta: '+35.7%' },
          { rank: '06', date: 'Sprint 10', title: 'Workflow Builder GA Release', subtitle: 'May 18–31 · 612 pts closed', delta: '+33.0%' },
          { rank: '07', date: 'Sprint 18', title: 'SDK v4.0 & Docs Overhaul', subtitle: 'Sep 7–20 · 598 pts closed', delta: '+30.0%' },
          { rank: '08', date: 'Sprint 08', title: 'FinOps Metering Launch', subtitle: 'Apr 20–May 3 · 584 pts closed', delta: '+27.0%' },
          { rank: '09', date: 'Sprint 03', title: 'Realtime Ledger & Edge Cache', subtitle: 'Feb 9–22 · 570 pts closed', delta: '+23.9%' },
          { rank: '10', date: 'Sprint 01', title: 'Postgres 17 Kickoff Sprint', subtitle: 'Jan 12–25 · 554 pts closed', delta: '+20.4%' },
        ] as RankedHighlight[],
      },
      Releases: {
        description:
          'Top production releases ranked by customer adoption surge in the 72 hours after feature flag rollout.',
        items: [
          { rank: '01', date: '19 Nov', title: 'v4.0 Engine & Instant Search', subtitle: '94% active workspace adoption', delta: '+184.2%' },
          { rank: '02', date: '18 May', title: 'Workflow Builder v2 Canvas', subtitle: '31k workflows created in 72h', delta: '+142.8%' },
          { rank: '03', date: '14 Aug', title: 'AI Copilot Inline Actions', subtitle: '68% daily engineer activation', delta: '+118.5%' },
          { rank: '04', date: '30 Mar', title: 'EU Data Residency Toggle', subtitle: '1,420 enterprise orgs migrated', delta: '+96.4%' },
          { rank: '05', date: '15 Sep', title: 'TypeScript SDK v4.0.0', subtitle: '48k npm downloads week 1', delta: '+88.1%' },
          { rank: '06', date: '08 Oct', title: 'Passkeys & Hardware MFA', subtitle: '71% org-wide enrollment', delta: '+74.0%' },
          { rank: '07', date: '22 Apr', title: 'Live Usage Cost Explorer', subtitle: '18k daily dashboard views', delta: '+65.3%' },
          { rank: '08', date: '11 Feb', title: 'GraphQL Edge Persisted Queries', subtitle: '-61% p95 API latency', delta: '+58.9%' },
          { rank: '09', date: '27 Jul', title: 'OpenTelemetry Native Exporter', subtitle: '420M spans/hr ingested', delta: '+52.4%' },
          { rank: '10', date: '24 Jan', title: 'Unified Auth v3 Session Engine', subtitle: '0 session drops on cutover', delta: '+47.6%' },
        ] as RankedHighlight[],
      },
    },

    deepDives: {
      migration: {
        title: 'Q3 Platform Migration',
        subtitle: 'Velocity vs. Deployment Throughput across 12 Squads',
        description:
          'Splitting our core monolith into domain services created two distinct delivery rhythms: Platform squads spiked during pre-cutover testing and dropped during freeze windows, while Product squads kept shipping behind feature flags.',
        teams: ['All Squads', 'Platform', 'Core Data', 'Product', 'Infra', 'FinOps', 'AI Core'],
        stages: ['PLANNING', 'SHADOW TRAFFIC', 'CUTOVER', 'CLEANUP'],
        platformTrace: [18, 22, 34, 48, 62, 55, 29, 14, 45, 76, 82, 54, 38, 30],
        productTrace: [44, 49, 52, 46, 38, 35, 68, 79, 64, 58, 66, 74, 72, 68],
      },
      hackathon: {
        title: '24-Hour Global Ship-a-thon',
        subtitle: 'Follow-the-sun commit activity across Bangalore, London, and San Francisco',
        description:
          'On August 14, 180 engineers across three time zones ran a continuous 24-hour relay. As each office hit 17:00 local time, PR merge velocity peaked and handed off the baton westward.',
        hubs: [
          { name: 'Bangalore Hub', utc: '04:00–12:00 UTC', prs: 148, points: 86, lat: 12.97, lng: 77.59 },
          { name: 'London Hub', utc: '10:00–18:00 UTC', prs: 112, points: 68, lat: 51.5, lng: -0.12 },
          { name: 'San Francisco Hub', utc: '16:00–00:00 UTC', prs: 134, points: 81, lat: 37.77, lng: -122.41 },
        ],
        utcCurve: [12, 18, 34, 58, 76, 84, 62, 48, 54, 72, 88, 91, 74, 66, 79, 95, 86, 64, 42, 28, 19, 14],
      },
      peakRollout: {
        title: 'v4.0 Peak Traffic Rollout',
        subtitle: 'Canary progression & RPS surge across regional clusters',
        description:
          'Our November 19 v4.0 release rolled out progressively by region at local midnight. Sydney hit 5.2× normal webhook throughput within 20 minutes, while US-East sustained 4.8× peak RPS with zero elevated 5xx rates.',
        regions: [
          { region: 'AP-Southeast (Sydney)', multiplier: 5.2, storyPoints: 48 },
          { region: 'AP-Northeast (Tokyo)', multiplier: 4.6, storyPoints: 52 },
          { region: 'EU-Central (Frankfurt)', multiplier: 4.1, storyPoints: 64 },
          { region: 'US-East (Virginia)', multiplier: 4.8, storyPoints: 76 },
          { region: 'US-West (Oregon)', multiplier: 3.9, storyPoints: 40 },
        ],
      },
    },
  },

  chapter02: {
    title: 'AI & Automation',
    lede:
      'Automated CI bots, review agents, and AI coding assistants moved from experimental helpers to core contributors across every repository.',
    flow: {
      title: 'Agents and engineers',
      subtitle: '58% of code reviews & scaffolds involved AI',
      description:
        'Across 6,418 merged PRs, AI coding assistants generated 38% of initial boilerplate/test diffs, while automated bots handled 62% of dependency bumps, lint fixes, and first-pass PR reviews. Human PRs still grew +24% year-over-year.',
      agentCommits: 29480,
      humanCommits: 21340,
      automatedGrowth: '+112%',
      humanGrowth: '+24%',
    },
    trendTitle: 'Automation share over 2026',
    trendMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    trendSeries: [
      { name: 'AI Coding Assistants', color: '#ff5e1f', data: [22, 25, 29, 34, 37, 42, 46, 51, 54, 57, 61] },
      { name: 'CI / Dependency Bots', color: '#60a5fa', data: [31, 32, 33, 34, 35, 36, 38, 39, 40, 41, 42] },
      { name: 'Manual Only', color: '#52525b', data: [47, 43, 38, 32, 28, 22, 16, 10, 6, 4, 3] },
    ],
    readinessTitle: 'Repo AI readiness across 142 internal services',
    readiness: [
      { id: 'r1', label: 'AGENTS.md / Rules', value: '89%', previous: 'up from 41% in Jan', series: [41, 48, 55, 63, 71, 79, 85, 89] },
      { id: 'r2', label: 'Automated CI Gates', value: '98%', previous: 'up from 91% in Jan', series: [91, 92, 93, 95, 96, 97, 98, 98] },
      { id: 'r3', label: 'MCP Tool Servers', value: '34%', previous: 'up from 4% in Apr', series: [4, 6, 9, 14, 19, 24, 29, 34] },
      { id: 'r4', label: 'Eval Benchmark Suite', value: '62%', previous: 'up from 18% in Jan', series: [18, 24, 31, 38, 45, 52, 58, 62] },
      { id: 'r5', label: 'OpenAPI / Schema Spec', value: '84%', previous: 'up from 68% in Jan', series: [68, 70, 73, 76, 78, 80, 82, 84] },
      { id: 'r6', label: 'Auto-Rollback Canary', value: '76%', previous: 'up from 49% in Jan', series: [49, 53, 58, 62, 67, 71, 74, 76] },
    ] as AIReadinessMetric[],

    aiGatewayTitle: 'Which AI models our engineers used most',
    aiTabs: {
      Models: [
        { rank: '01', date: 'Coding', title: 'Claude Sonnet 4.5 / Opus', subtitle: 'PR authoring & complex refactors', delta: '31.4%' },
        { rank: '02', date: 'Fast', title: 'Gemini 2.5 Flash', subtitle: 'CI triage & log summarization', delta: '21.8%' },
        { rank: '03', date: 'Reasoning', title: 'Gemini 3 Pro', subtitle: 'Architecture & root-cause analysis', delta: '16.2%' },
        { rank: '04', date: 'Autocomplete', title: 'GPT-5 mini', subtitle: 'Inline IDE completions', delta: '11.5%' },
        { rank: '05', date: 'Code Review', title: 'GPT-5.2 Codex', subtitle: 'Automated PR security & lint pass', delta: '7.4%' },
        { rank: '06', date: 'Embeddings', title: 'text-embedding-3-large', subtitle: 'Internal docs & codebase RAG', delta: '4.6%' },
        { rank: '07', date: 'Local', title: 'Qwen 3 Coder 32B', subtitle: 'Air-gapped sandbox tests', delta: '2.9%' },
        { rank: '08', date: 'Ops', title: 'DeepSeek R1', subtitle: 'SQL query optimization', delta: '1.8%' },
        { rank: '09', date: 'Eval', title: 'Llama 4 Maverick', subtitle: 'Synthetic load test generation', delta: '1.4%' },
        { rank: '10', date: 'Voice/UI', title: 'Gemini 2.5 Flash-Lite', subtitle: 'Support ticket classification', delta: '1.0%' },
      ] as RankedHighlight[],
      Providers: [
        { rank: '01', date: 'Gateway', title: 'Google Gemini', subtitle: 'CI triage, reasoning & product AI', delta: '39.0%' },
        { rank: '02', date: 'IDE', title: 'Anthropic Claude', subtitle: 'Agentic coding & multi-file edits', delta: '31.4%' },
        { rank: '03', date: 'Gateway', title: 'OpenAI', subtitle: 'Completions, embeddings & evals', delta: '23.5%' },
        { rank: '04', date: 'Self-Host', title: 'Qwen / Alibaba', subtitle: 'Private VPC code sandbox', delta: '2.9%' },
        { rank: '05', date: 'Self-Host', title: 'DeepSeek', subtitle: 'Offline analytics & SQL tuning', delta: '1.8%' },
        { rank: '06', date: 'Open', title: 'Meta Llama', subtitle: 'Batch classification & fixtures', delta: '1.4%' },
        { rank: '07', date: 'Edge', title: 'Mistral', subtitle: 'EU sovereign region routing', delta: '0.7%' },
        { rank: '08', date: 'Internal', title: 'Acme Fine-Tune v2', subtitle: 'Domain ticket router', delta: '0.5%' },
        { rank: '09', date: 'Audio', title: 'Whisper / Speech', subtitle: 'Meeting & postmortem transcripts', delta: '0.3%' },
        { rank: '10', date: 'Vision', title: 'Imagen / Visual QA', subtitle: 'Snapshot regression triage', delta: '0.2%' },
      ] as RankedHighlight[],
    },
  },

  chapter03: {
    title: 'Architecture',
    lede:
      'Where production traffic, compute, and story points concentrated across our cloud regions and 48 core microservices.',
    headlineStats: [
      { value: '48', label: 'Production microservices (up from 31 in 2025)' },
      { value: '7', label: 'Top services handling 50% of all API traffic' },
      { value: '28ms', label: 'Global median p95 response time (-34% YoY)' },
    ],
    services: [
      { id: 's1', name: 'api-gateway-edge', region: 'Global Edge', sharePct: 19.4, requestsPerDay: '412M/day', p99Ms: 18, lat: 38.9, lng: -77.0, changePct: '+42%' },
      { id: 's2', name: 'auth-session-svc', region: 'US-East (IAD)', sharePct: 11.8, requestsPerDay: '250M/day', p99Ms: 24, lat: 39.0, lng: -77.4, changePct: '+19%' },
      { id: 's3', name: 'billing-ledger-core', region: 'US-West (PDX)', sharePct: 8.6, requestsPerDay: '182M/day', p99Ms: 41, lat: 45.5, lng: -122.6, changePct: '+64%' },
      { id: 's4', name: 'eu-sovereign-proxy', region: 'EU-Central (FRA)', sharePct: 7.9, requestsPerDay: '168M/day', p99Ms: 21, lat: 50.1, lng: 8.68, changePct: '+210%' },
      { id: 's5', name: 'workflow-orchestrator', region: 'EU-West (LHR)', sharePct: 6.4, requestsPerDay: '136M/day', p99Ms: 56, lat: 51.5, lng: -0.12, changePct: '+128%' },
      { id: 's6', name: 'search-vector-engine', region: 'AP-South (BOM)', sharePct: 5.3, requestsPerDay: '112M/day', p99Ms: 38, lat: 19.07, lng: 72.87, changePct: '+88%' },
      { id: 's7', name: 'webhook-dispatcher', region: 'AP-Northeast (NRT)', sharePct: 4.5, requestsPerDay: '95M/day', p99Ms: 32, lat: 35.67, lng: 139.65, changePct: '+51%' },
      { id: 's8', name: 'telemetry-ingest-v2', region: 'AP-Southeast (SIN)', sharePct: 4.1, requestsPerDay: '87M/day', p99Ms: 29, lat: 1.35, lng: 103.81, changePct: '+73%' },
    ] as ServiceTrafficShare[],
  },

  chapter04: {
    title: 'Reliability',
    lede:
      'Every production incident in 2026 mapped by root cause, severity, and mean time to recovery. Zero SEV-1 data loss events all year.',
    summaryCount: '42 total incidents',
    summaryDetail: '3 SEV-1 · 11 SEV-2 · 28 SEV-3 · 19m median MTTR',
    incidents: [
      { id: 'i1', title: 'Redis Primary Failover Stall', region: 'US-East', date: '14 Feb', durationMin: 24, severity: 'SEV-1', cause: 'Database Lock', lat: 39.0, lng: -77.4, storyPointsToFix: 21 },
      { id: 'i2', title: 'Canary Config Map Syntax Drift', region: 'EU-Central', date: '03 Apr', durationMin: 11, severity: 'SEV-2', cause: 'Config Drift', lat: 50.1, lng: 8.68, storyPointsToFix: 8 },
      { id: 'i3', title: 'Upstream Cloud NAT Gateway Drop', region: 'US-West', date: '19 May', durationMin: 38, severity: 'SEV-1', cause: 'Cloud Provider', lat: 45.5, lng: -122.6, storyPointsToFix: 13 },
      { id: 'i4', title: 'Webhook Queue Unbounded Retry Burst', region: 'AP-Northeast', date: '28 Jun', durationMin: 17, severity: 'SEV-2', cause: 'Traffic Spike', lat: 35.67, lng: 139.65, storyPointsToFix: 13 },
      { id: 'i5', title: 'Monolith Split Schema Migration Lock', region: 'US-East', date: '21 Jul', durationMin: 29, severity: 'SEV-1', cause: 'Deploy Regression', lat: 38.5, lng: -76.5, storyPointsToFix: 34 },
      { id: 'i6', title: 'Stripe Webhook Signature Clock Skew', region: 'EU-West', date: '12 Aug', durationMin: 9, severity: 'SEV-3', cause: 'Third-Party API', lat: 51.5, lng: -0.12, storyPointsToFix: 5 },
      { id: 'i7', title: 'Search Index Memory Pressure', region: 'AP-South', date: '04 Sep', durationMin: 16, severity: 'SEV-2', cause: 'Traffic Spike', lat: 19.07, lng: 72.87, storyPointsToFix: 13 },
      { id: 'i8', title: 'BGP Route Leak in APAC Edge', region: 'AP-Southeast', date: '18 Oct', durationMin: 22, severity: 'SEV-2', cause: 'Cloud Provider', lat: 1.35, lng: 103.81, storyPointsToFix: 8 },
      { id: 'i9', title: 'v4.0 Cache Warmup Thundering Herd', region: 'US-East', date: '19 Nov', durationMin: 7, severity: 'SEV-2', cause: 'Deploy Regression', lat: 37.8, lng: -78.2, storyPointsToFix: 13 },
      { id: 'i10', title: 'TLS Cert Renewal Hook Timeout', region: 'SA-East', date: '29 Nov', durationMin: 14, severity: 'SEV-3', cause: 'Config Drift', lat: -23.55, lng: -46.63, storyPointsToFix: 5 },
    ] as IncidentMarker[],
  },

  chapter05: {
    title: 'Security',
    lede:
      'Stronger identity defaults, faster automated dependency patching, and how our security gates blocked exploit attempts.',
    passkeyTrend: {
      title: 'Passkey & hardware MFA adoption',
      startPct: 44,
      endPct: 78,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      series: [44, 47, 51, 54, 58, 62, 65, 69, 72, 75, 78],
    },
    yearlyVulns: [
      { year: 2019, critical: 12, high: 48, medium: 110, low: 95, info: 30 },
      { year: 2020, critical: 18, high: 64, medium: 142, low: 120, info: 40 },
      { year: 2021, critical: 26, high: 88, medium: 190, low: 145, info: 44 },
      { year: 2022, critical: 31, high: 105, medium: 230, low: 175, info: 52 },
      { year: 2023, critical: 44, high: 134, medium: 278, low: 210, info: 60 },
      { year: 2024, critical: 58, high: 182, medium: 340, low: 245, info: 68 },
      { year: 2025, critical: 74, high: 235, medium: 410, low: 280, info: 74 },
      { year: 2026, critical: 142, high: 418, medium: 612, low: 390, info: 96 },
    ] as YearlySecurityBar[],
    dailyHeatmapNote:
      'Every square represents one day from January 1 to November 30, shaded by total automated PR dependency patches and security rules applied.',
    mitigatedRows: [
      { id: 'v1', name: 'React Server / Flight Payload Guard', cve: 'CVE-2026-28410', peakValue: '14.2k', series: [0, 0, 1, 8, 14, 9, 5, 4, 3, 2, 2, 1] },
      { id: 'v2', name: 'Vite Dev Proxy Path Traversal Rule', cve: 'CVE-2026-39104', peakValue: '6.8k', series: [0, 0, 0, 0, 2, 7, 5, 3, 2, 1, 1, 1] },
      { id: 'v3', name: 'JWT Algorithm Confusion Block', cve: 'CVE-2026-51209', peakValue: '4.1k', series: [0, 1, 1, 1, 2, 4, 3, 2, 2, 1, 1, 1] },
      { id: 'v4', name: 'SSRF Metadata Endpoint Filter', cve: 'INTERNAL-WAF-04', peakValue: '2.9k', series: [1, 1, 2, 2, 1, 2, 3, 2, 2, 2, 1, 2] },
      { id: 'v5', name: 'GraphQL Deep-Nesting Query Cap', cve: 'DOS-GUARD-11', peakValue: '1.7k', series: [0, 0, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1] },
    ] as MitigatedVulnRow[],
  },
};
