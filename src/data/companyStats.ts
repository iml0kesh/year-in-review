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
  env: 'Prod' | 'Non-Prod' | 'Both';
  impact: string;
}

export interface AIReadinessMetric {
  id: string;
  label: string;
  value: string;
  previous: string;
  series: number[];
}

export interface VitScopeItem {
  id: string;
  name: string;
  domain: string;
  sharePct: number;
  vitsClosed: string;
  slaPct: string;
  medianAgeDays: number;
  changePct: string;
}

export type IncidentCause =
  | 'Prod Change'
  | 'Non-Prod Promotion'
  | 'Carrier / Upstream'
  | 'IAM / Policy Drift'
  | 'Patch Window'
  | 'Tooling';

export interface IncidentRecord {
  id: string;
  title: string;
  environment: 'Prod' | 'Non-Prod';
  squad: string;
  date: string;
  durationMin: number;
  severity: 'P1' | 'P2' | 'P3';
  cause: IncidentCause;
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
 * SECOPS & VULNERABILITY MANAGEMENT — 2026 YEAR IN REVIEW DATA
 * Replace dummy numbers in this single file with your Jira / ServiceNow / VIT exports.
 * ============================================================================
 */
export const companyStats = {
  company: {
    brandName: 'Wipro',
    productLabel: 'nbn SecOps',
    year: 2026,
    heroTitle: 'Year in Review',
    heroSubtitle:
      'What a year it has been for our SecOps & Vulnerability Management teams — celebrating our 2026 achievements, key adoptions, and carrying the same energy into 2027.',
    heroHighlights: [
      { label: 'Story Points Closed', value: '11,480 pts' },
      { label: 'Prod + Non-Prod Changes', value: '3,842' },
      { label: 'Change Success Rate', value: '98.6%' },
      { label: 'VITs Remediated', value: '18,420' },
    ],
    copyright: '© 2026 Wipro · nbn SecOps & Vulnerability Management',
  },

  overview: {
    title: 'What a year it has been, in five chapters',
    lede:
      'Across 26 sprints, 3,842 Prod and Non-Prod changes, and 18,420 closed Vulnerable Items (VITs), 2026 was defined by disciplined execution, new operational adoptions, and strong collaboration — setting the momentum for an even bigger 2027.',
    chapters: [
      {
        num: '01',
        id: 'delivery',
        title: 'Story Points',
        subtitle: 'What we achieved',
        description:
          '11,480 story points closed across 26 two-week sprints, major epics, and platform hardening milestones.',
      },
      {
        num: '02',
        id: 'ai-automation',
        title: 'Changes',
        subtitle: 'What we adopted',
        description:
          '1,412 Prod (97.9% success) and 2,430 Non-Prod (99.2% success) changes shipped with stronger pre-CAB validation.',
      },
      {
        num: '03',
        id: 'architecture',
        title: 'VITs & Vulns',
        subtitle: 'Vulnerability team impact',
        description:
          '18,420 VITs remediated across Critical, High, and Medium tiers with 97.4% SLA compliance.',
      },
      {
        num: '04',
        id: 'reliability',
        title: 'Incidents',
        subtitle: 'Resilience under pressure',
        description:
          '18 total incidents across Prod and Non-Prod environments, 0 P1 SLA breaches, and 21m median MTTR.',
      },
      {
        num: '05',
        id: 'security',
        title: 'Patching',
        subtitle: 'Energy into 2027',
        description:
          'Year-over-year patching scale, daily remediation cadence, and top CVE families cleared.',
      },
    ],
  },

  chapter01: {
    title: 'Story Points & Delivery',
    lede:
      'In 2026, our SecOps and Vulnerability Management squads closed 11,480 story points across 26 sprints (+24% YoY) while maintaining 98.6% overall change success.',
    milestonesTitle: 'Key deliveries & milestones',
    milestonesDescription:
      'Major Jira epics and operational initiatives completed across Prod and Non-Prod environments from January to November.',
    milestones: [
      { id: 'm1', month: 'Jan', code: 'SEC-104', title: 'SIEM Log Pipeline v3', storyPoints: 89, team: 'SOC Eng', env: 'Prod', impact: '-38% ingest lag' },
      { id: 'm2', month: 'Jan', code: 'SEC-118', title: 'PAM Break-Glass Vault', storyPoints: 144, team: 'IAM & PAM', env: 'Prod', impact: '100% JIT rotation' },
      { id: 'm3', month: 'Jan', code: 'VUL-132', title: 'Qualys → ServiceNow VIT Sync', storyPoints: 55, team: 'Vuln Mgmt', env: 'Prod', impact: 'Auto-routing live' },
      { id: 'm4', month: 'Feb', code: 'SEC-201', title: 'CrowdStrike EDR Policy v4', storyPoints: 112, team: 'Endpoint Sec', env: 'Prod', impact: '18k hosts covered' },
      { id: 'm5', month: 'Feb', code: 'CHG-219', title: 'Pre-CAB Change Validator', storyPoints: 76, team: 'ChangeOps', env: 'Non-Prod', impact: '-45% CAB wait' },
      { id: 'm6', month: 'Feb', code: 'VUL-240', title: 'Critical VIT 14-Day SLA Rule', storyPoints: 68, team: 'Vuln Mgmt', env: 'Both', impact: '97.4% SLA hit' },
      { id: 'm7', month: 'Mar', code: 'SEC-310', title: 'AWS Sydney Guardrails Cutover', storyPoints: 210, team: 'Cloud SecOps', env: 'Prod', impact: '100% SCP coverage' },
      { id: 'm8', month: 'Mar', code: 'NET-328', title: 'DDoS BGP FlowSpec Tuning', storyPoints: 52, team: 'NetSec', env: 'Prod', impact: '<15s mitigation' },
      { id: 'm9', month: 'Apr', code: 'IAM-402', title: 'Zero-Trust Admin Gateway', storyPoints: 128, team: 'IAM & PAM', env: 'Prod', impact: 'FIDO2 enforced' },
      { id: 'm10', month: 'Apr', code: 'GRC-419', title: 'Essential Eight Patch Audit', storyPoints: 64, team: 'Vuln Mgmt', env: 'Both', impact: 'Maturity Level 3' },
      { id: 'm11', month: 'May', code: 'VUL-508', title: 'Container Image VIT Gate', storyPoints: 165, team: 'AppSec & Vuln', env: 'Non-Prod', impact: 'Pre-prod blocking' },
      { id: 'm12', month: 'May', code: 'SEC-522', title: 'DNS RPZ Threat Feed Sync', storyPoints: 84, team: 'Threat Intel', env: 'Prod', impact: '2.1M IoCs live' },
      { id: 'm13', month: 'Jun', code: 'NET-601', title: 'TLS 1.3 Legacy Deprecation', storyPoints: 118, team: 'NetSec', env: 'Prod', impact: '100% external APIs' },
      { id: 'm14', month: 'Jun', code: 'VUL-624', title: 'Windows Server Patch Ring v2', storyPoints: 92, team: 'Vuln Mgmt', env: 'Both', impact: '4,200 VITs closed' },
      { id: 'm15', month: 'Jul', code: 'NET-704', title: 'Q3 Core Firewall Consolidation', storyPoints: 340, team: 'NetSec', env: 'Prod', impact: '0 outage cutover' },
      { id: 'm16', month: 'Jul', code: 'CLD-739', title: 'Non-Prod Patch Verification', storyPoints: 63, team: 'Cloud SecOps', env: 'Non-Prod', impact: '99.2% pass rate' },
      { id: 'm17', month: 'Aug', code: 'SOC-805', title: '24/7 Shift Handover Portal', storyPoints: 135, team: 'SecOps', env: 'Both', impact: '-52% handover lag' },
      { id: 'm18', month: 'Aug', code: 'VUL-842', title: 'Overdue VIT Backlog Burn', storyPoints: 108, team: 'Vuln Mgmt', env: 'Prod', impact: '-62% aging VITs' },
      { id: 'm19', month: 'Sep', code: 'EDG-911', title: 'API Schema WAF Enforcement', storyPoints: 130, team: 'Edge Sec', env: 'Prod', impact: '99.4% clean traffic' },
      { id: 'm20', month: 'Sep', code: 'APP-945', title: 'Secrets Vault Auto-Lease', storyPoints: 74, team: 'AppSec', env: 'Both', impact: '0 static keys' },
      { id: 'm21', month: 'Oct', code: 'VUL-1012', title: 'K8s Base Image CVE Sweep', storyPoints: 96, team: 'Vuln Mgmt', env: 'Non-Prod', impact: '2,840 VITs closed' },
      { id: 'm22', month: 'Oct', code: 'GRC-1044', title: 'DR Failover Security Audit', storyPoints: 156, team: 'SecOps', env: 'Prod', impact: 'RTO < 30m pass' },
      { id: 'm23', month: 'Nov', code: 'CHG-1120', title: 'Peak Season Freeze Hardening', storyPoints: 240, team: 'All Squads', env: 'Prod', impact: '99.6% change success' },
      { id: 'm24', month: 'Nov', code: 'VUL-1168', title: 'Q4 Critical VIT Zero-Backlog', storyPoints: 112, team: 'Vuln Mgmt', env: 'Prod', impact: '0 overdue P1 VITs' },
    ] as MilestoneTile[],

    leaderboardTitle: 'Story points & sprint leaders',
    leaderboardTabs: {
      Sprints: {
        description:
          'Top 10 two-week sprints ranked by story points closed above our 2025 baseline (365 pts/sprint).',
        items: [
          { rank: '01', date: 'Sprint 22', title: 'Peak Season Freeze & Critical VIT Closure', subtitle: 'Nov 2–15 · 562 pts closed · 99.4% change success', delta: '+54.0%' },
          { rank: '02', date: 'Sprint 14', title: 'Q3 Core Firewall Consolidation Cutover', subtitle: 'Jul 13–26 · 538 pts closed · 0 P1 incidents', delta: '+47.4%' },
          { rank: '03', date: 'Sprint 06', title: 'AWS Sydney Guardrails Production Push', subtitle: 'Mar 23–Apr 5 · 516 pts closed · 148 CRQs', delta: '+41.4%' },
          { rank: '04', date: 'Sprint 20', title: 'K8s VIT Sweep & DR Failover Sprint', subtitle: 'Oct 5–18 · 498 pts closed · 2,840 VITs closed', delta: '+36.4%' },
          { rank: '05', date: 'Sprint 16', title: 'Overdue VIT Burn & Shift Handover', subtitle: 'Aug 10–23 · 486 pts closed · -62% aging VITs', delta: '+33.2%' },
          { rank: '06', date: 'Sprint 10', title: 'Container VIT Gate & Threat Feed Sync', subtitle: 'May 18–31 · 474 pts closed · 162 CRQs', delta: '+29.9%' },
          { rank: '07', date: 'Sprint 18', title: 'API WAF & Vault Auto-Lease Sprint', subtitle: 'Sep 7–20 · 462 pts closed · 99.1% change success', delta: '+26.6%' },
          { rank: '08', date: 'Sprint 08', title: 'Essential Eight & Zero-Trust Sprint', subtitle: 'Apr 20–May 3 · 451 pts closed · 134 CRQs', delta: '+23.6%' },
          { rank: '09', date: 'Sprint 03', title: 'EDR Ring Rollout & Critical VIT SLA', subtitle: 'Feb 9–22 · 438 pts closed · 98.7% change success', delta: '+20.0%' },
          { rank: '10', date: 'Sprint 01', title: 'SIEM Pipeline & Qualys VIT Sync Kickoff', subtitle: 'Jan 12–25 · 424 pts closed · 119 CRQs', delta: '+16.2%' },
        ] as RankedHighlight[],
      },
      Epics: {
        description:
          'Top 10 Jira epics ranked by total story points closed across SecOps and Vulnerability Management.',
        items: [
          { rank: '01', date: 'Jul–Sep', title: 'Core Perimeter & Firewall Consolidation', subtitle: 'NetSec · 340 story points · 112 CRQs', delta: '+340 pts' },
          { rank: '02', date: 'Oct–Nov', title: 'Peak Season Freeze & Patch Hardening', subtitle: 'All Squads · 240 story points', delta: '+240 pts' },
          { rank: '03', date: 'Feb–Mar', title: 'AWS Sydney Cloud Guardrails (SCP)', subtitle: 'Cloud SecOps · 210 story points', delta: '+210 pts' },
          { rank: '04', date: 'Apr–May', title: 'Container & OS VIT Pre-Prod Gating', subtitle: 'Vuln Mgmt · 165 story points', delta: '+165 pts' },
          { rank: '05', date: 'Sep–Oct', title: 'Multi-Region DR Security Compliance', subtitle: 'SecOps · 156 story points', delta: '+156 pts' },
          { rank: '06', date: 'Jan', title: 'Privileged Access Management (PAM) Vault', subtitle: 'IAM & PAM · 144 story points', delta: '+144 pts' },
          { rank: '07', date: 'Aug', title: '24/7 Follow-the-Sun Handover Portal', subtitle: 'SOC & Ops · 135 story points', delta: '+135 pts' },
          { rank: '08', date: 'Aug–Sep', title: 'Edge API Schema WAF Enforcement', subtitle: 'Edge Sec · 130 story points', delta: '+130 pts' },
          { rank: '09', date: 'Mar–Apr', title: 'Zero-Trust Admin FIDO2 Gateway', subtitle: 'IAM & PAM · 128 story points', delta: '+128 pts' },
          { rank: '10', date: 'May–Jun', title: 'External TLS 1.3 Legacy Decommission', subtitle: 'NetSec · 118 story points', delta: '+118 pts' },
        ] as RankedHighlight[],
      },
      Squads: {
        description:
          'Story points closed per engineering squad across the 26 sprints of 2026.',
        items: [
          { rank: '01', date: '26 Sprints', title: 'Vulnerability Management (VITs & Patching)', subtitle: '18,420 VITs closed · 97.4% SLA', delta: '2,840 pts' },
          { rank: '02', date: '26 Sprints', title: 'Network & Perimeter Security (NetSec)', subtitle: '612 Prod & Non-Prod CRQs', delta: '2,310 pts' },
          { rank: '03', date: '26 Sprints', title: 'Cloud SecOps (AWS & Landing Zones)', subtitle: '64 cloud accounts hardened', delta: '1,980 pts' },
          { rank: '04', date: '26 Sprints', title: 'IAM & Privileged Access (PAM)', subtitle: '1,180 privileged accounts onboarded', delta: '1,640 pts' },
          { rank: '05', date: '26 Sprints', title: 'SOC Engineering & SIEM Operations', subtitle: '42 TB/day telemetry pipeline', delta: '1,420 pts' },
          { rank: '06', date: '26 Sprints', title: 'Edge WAF & AppSec Hardening', subtitle: 'API schema & pre-prod scanning', delta: '1,290 pts' },
        ] as RankedHighlight[],
      },
    },

    deepDives: {
      changesFlow: {
        title: 'Prod vs. Non-Prod Change Execution',
        subtitle: 'Monthly Change Volume & Success Rate across Squads',
        description:
          'Every production change followed a Non-Prod validation gate first. Out of 3,842 total ServiceNow changes in 2026, 2,430 ran in Non-Prod (99.2% success) before 1,412 Production promotions (97.9% success).',
        teams: ['All Teams', 'Vuln Mgmt', 'NetSec', 'Cloud SecOps', 'IAM & PAM', 'SOC Eng', 'Edge Sec'],
        stages: ['Q1 BASELINE', 'Q2 PATCH RINGS', 'Q3 CONSOLIDATION', 'Q4 PEAK FREEZE'],
        prodTrace: [92, 108, 124, 118, 132, 146, 158, 134, 126, 138, 144, 112],
        nonProdTrace: [164, 188, 210, 196, 224, 248, 260, 232, 218, 228, 240, 186],
      },
      followTheSun: {
        title: '24/7 Follow-the-Sun Operations',
        subtitle: 'Shift handover across Melbourne/Sydney (AEST) and Bengaluru (IST)',
        description:
          'Onshore leads in Melbourne/Sydney and offshore pods in Bengaluru maintained uninterrupted 24/7 coverage across AEST maintenance windows, patch rollouts, and VIT escalations.',
        hubs: [
          { name: 'Melbourne & Sydney (AEST)', window: '22:00–08:00 UTC', changes: '1,620 CRQs', points: '4,890 pts' },
          { name: 'Bengaluru Operations Pod (IST)', window: '03:30–14:30 UTC', changes: '1,840 CRQs', points: '5,210 pts' },
          { name: 'Off-Peak Maintenance Windows', window: '14:00–22:00 UTC', changes: '382 CRQs', points: '1,380 pts' },
        ],
        utcMonths: ['00h', '02h', '04h', '06h', '08h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'],
        utcLoad: [68, 82, 91, 88, 79, 84, 72, 64, 48, 42, 54, 66],
      },
      successByTier: {
        title: 'Change Success Rate by Environment & Risk Tier',
        subtitle: '3,842 ServiceNow CRQs segmented by environment and change class',
        description:
          'Standard pre-approved changes and Non-Prod promotions exceeded 99% first-time success, while Normal and Emergency Prod changes achieved 96.4%–97.8% success.',
        tiers: [
          { label: 'Standard / Pre-Approved Changes', count: '1,180 CRQs', successPct: 99.6 },
          { label: 'Non-Prod (Dev / Staging / SVT)', count: '2,430 CRQs', successPct: 99.2 },
          { label: 'Normal Production Changes', count: '1,284 CRQs', successPct: 97.8 },
          { label: 'Overall Combined Success Rate', count: '3,842 CRQs', successPct: 98.6 },
          { label: 'Emergency Production Changes', count: '128 CRQs', successPct: 96.4 },
        ],
      },
    },
  },

  chapter02: {
    title: 'Changes (Prod & Non-Prod)',
    lede:
      'ServiceNow change execution across Development, Staging, SVT, and Production — 3,842 total changes completed at a 98.6% overall success rate.',
    flow: {
      title: 'Non-Prod validation to Prod release',
      subtitle: '98.6% combined change success rate',
      description:
        'Out of 3,842 changes executed in 2026, 2,430 were tested in Non-Prod environments (99.2% success) prior to 1,412 Production promotions (97.9% success). Rollbacks stayed under 1.4%.',
      nonProdCount: 2430,
      prodCount: 1412,
      nonProdSuccess: '99.2%',
      prodSuccess: '97.9%',
    },
    trendTitle: 'Monthly Prod vs. Non-Prod change success rate (%)',
    trendMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    trendSeries: [
      { name: 'Non-Prod Success %', color: '#60a5fa', data: [98.4, 98.7, 98.9, 99.0, 99.1, 99.3, 99.2, 99.4, 99.3, 99.5, 99.6] },
      { name: 'Combined Success %', color: '#ff5e1f', data: [97.6, 97.9, 98.1, 98.3, 98.5, 98.6, 98.4, 98.8, 98.9, 99.0, 99.2] },
      { name: 'Prod Success %', color: '#22c55e', data: [96.8, 97.1, 97.4, 97.6, 97.8, 97.9, 97.5, 98.1, 98.3, 98.5, 98.8] },
    ],
    readinessTitle: 'Change hygiene & CAB KPIs across 2026',
    readiness: [
      { id: 'r1', label: 'Overall Change Success', value: '98.6%', previous: 'up from 96.4% in Jan', series: [96.4, 96.9, 97.3, 97.7, 98.0, 98.2, 98.4, 98.6] },
      { id: 'r2', label: 'Non-Prod First-Pass Rate', value: '99.2%', previous: '2,430 Non-Prod CRQs', series: [98.1, 98.3, 98.6, 98.8, 99.0, 99.1, 99.2, 99.2] },
      { id: 'r3', label: 'Prod First-Pass Rate', value: '97.9%', previous: '1,412 Prod CRQs', series: [95.8, 96.2, 96.7, 97.0, 97.3, 97.5, 97.7, 97.9] },
      { id: 'r4', label: 'Zero-Incident Changes', value: '99.5%', previous: 'only 18 caused incidents', series: [98.8, 99.0, 99.1, 99.2, 99.3, 99.4, 99.5, 99.5] },
      { id: 'r5', label: 'CAB On-Time Approval', value: '96.8%', previous: 'up from 84% in Jan', series: [84, 87, 90, 92, 94, 95, 96, 96.8] },
      { id: 'r6', label: 'Rollback Readiness', value: '100%', previous: 'every Prod CRQ tested', series: [94, 96, 97, 98, 99, 100, 100, 100] },
    ] as AIReadinessMetric[],

    changesLeaderboardTitle: 'Top Production & Non-Production change tracks',
    changeTabs: {
      'Prod Changes': [
        { rank: '01', date: 'Prod · Jul', title: 'CHG-2026-0704 Core Firewall Rule Consolidation', subtitle: '418 rule objects · NetSec · 0 dropped packets', delta: '100% pass' },
        { rank: '02', date: 'Prod · Mar', title: 'CHG-2026-0310 AWS Sydney Guardrails Cutover', subtitle: '64 accounts · Cloud SecOps · Zero drift', delta: '100% pass' },
        { rank: '03', date: 'Prod · Nov', title: 'CHG-2026-1120 Peak Retail Freeze WAF Lockdown', subtitle: 'Edge Sec · 142 policies promoted from staging', delta: '99.6% pass' },
        { rank: '04', date: 'Prod · Aug', title: 'CHG-2026-0842 Prod Critical VIT Patch Wave', subtitle: 'Vuln Mgmt · 1,840 Critical VITs closed', delta: '99.4% pass' },
        { rank: '05', date: 'Prod · Jan', title: 'CHG-2026-0118 Privileged Access JIT Vault Cutover', subtitle: 'IAM & PAM · 1,180 admin accounts onboarded', delta: '99.1% pass' },
        { rank: '06', date: 'Prod · Jun', title: 'CHG-2026-0601 External API TLS 1.3 Enforcement', subtitle: 'NetSec · 86 edge endpoints upgraded', delta: '98.8% pass' },
        { rank: '07', date: 'Prod · Feb', title: 'CHG-2026-0201 CrowdStrike Sensor Ring Promotion', subtitle: 'Endpoint Sec · 18k hosts updated smoothly', delta: '98.9% pass' },
        { rank: '08', date: 'Prod · Sep', title: 'CHG-2026-0911 Edge API Schema Validation Rules', subtitle: 'Edge Sec · Zero false-positive rollbacks', delta: '99.4% pass' },
        { rank: '09', date: 'Prod · Oct', title: 'CHG-2026-1044 Multi-Region DR Security Failover', subtitle: 'SecOps · Full Melbourne/Sydney verification', delta: '100% pass' },
        { rank: '10', date: 'Prod · May', title: 'CHG-2026-0522 DNS RPZ Threat Feed Production Sync', subtitle: 'Threat Intel · 2.1M IoCs live', delta: '99.5% pass' },
      ] as RankedHighlight[],
      'Non-Prod Changes': [
        { rank: '01', date: 'Non-Prod', title: 'CHG-2026-0508 Container VIT Pre-Prod Gate', subtitle: '2,430 Non-Prod builds validated before release', delta: '99.2% pass' },
        { rank: '02', date: 'Non-Prod', title: 'CHG-2026-0219 Pre-CAB Automated CRQ Linter', subtitle: 'ChangeOps · 1,890 staging CRQs checked', delta: '99.5% pass' },
        { rank: '03', date: 'Non-Prod', title: 'CHG-2026-0624 Windows Server Patch Ring 1 (SVT)', subtitle: 'Vuln Mgmt · 4,200 VITs tested prior to Prod', delta: '99.4% pass' },
        { rank: '04', date: 'Non-Prod', title: 'CHG-2026-0132 Non-Prod WAF Staging Mirror', subtitle: 'Edge Sec · Eliminated Prod policy drift', delta: '99.7% pass' },
        { rank: '05', date: 'Non-Prod', title: 'CHG-2026-1012 K8s Base Image CVE Rebuild Ring', subtitle: 'Vuln Mgmt · 2,840 Non-Prod VITs cleared', delta: '99.1% pass' },
        { rank: '06', date: 'Non-Prod', title: 'CHG-2026-0739 Cloud Patch Rollback Chaos Drills', subtitle: 'Cloud SecOps · 14 failure scenarios verified', delta: '100% pass' },
        { rank: '07', date: 'Non-Prod', title: 'CHG-2026-0412 IAM Policy Simulation Sandbox', subtitle: 'IAM & PAM · Least-privilege diffs tested', delta: '99.3% pass' },
        { rank: '08', date: 'Non-Prod', title: 'CHG-2026-0318 SIEM Parser Upgrade in Staging', subtitle: 'SOC Eng · Zero log drops during soak test', delta: '99.6% pass' },
        { rank: '09', date: 'Non-Prod', title: 'CHG-2026-0819 Qualys Scanner Credential Rotation', subtitle: 'Vuln Mgmt · Verified across 60 Non-Prod subnets', delta: '99.8% pass' },
        { rank: '10', date: 'Non-Prod', title: 'CHG-2026-1102 Freeze-Window Dry Run Validation', subtitle: 'All Squads · Pre-peak load & rollback check', delta: '100% pass' },
      ] as RankedHighlight[],
    },
  },

  chapter03: {
    title: 'Vulnerability Management (VITs)',
    lede:
      'How our Vulnerability Management team tracked, prioritized, and closed 18,420 Vulnerable Items (VITs) across Critical, High, and Medium SLAs.',
    headlineStats: [
      { value: '18,420', label: 'Total VITs closed across Prod & Non-Prod in 2026' },
      { value: '97.4%', label: 'Critical & High VIT SLA compliance rate' },
      { value: '-62%', label: 'Reduction in overdue Critical VIT backlog YoY' },
    ],
    services: [
      { id: 'v1', name: 'OS & Server Patching VITs', domain: 'Windows & Linux Fleet', sharePct: 31.4, vitsClosed: '5,784 VITs', slaPct: '98.1% SLA', medianAgeDays: 11, changePct: '+44%' },
      { id: 'v2', name: 'Container & Kubernetes Base Images', domain: 'Cloud & Registry', sharePct: 22.8, vitsClosed: '4,200 VITs', slaPct: '97.6% SLA', medianAgeDays: 9, changePct: '+68%' },
      { id: 'v3', name: 'Third-Party Runtime & Middleware', domain: 'OpenSSL, Java, Node', sharePct: 16.5, vitsClosed: '3,039 VITs', slaPct: '96.9% SLA', medianAgeDays: 14, changePct: '+35%' },
      { id: 'v4', name: 'Network & Perimeter Appliance CVEs', domain: 'Firewalls, Routers, Load Balancers', sharePct: 12.1, vitsClosed: '2,229 VITs', slaPct: '98.8% SLA', medianAgeDays: 8, changePct: '+29%' },
      { id: 'v5', name: 'Web & API Application Findings', domain: 'DAST / SAST / WAF Rules', sharePct: 9.8, vitsClosed: '1,805 VITs', slaPct: '95.4% SLA', medianAgeDays: 16, changePct: '+52%' },
      { id: 'v6', name: 'Endpoint & Browser Advisories', domain: 'Workstations & Virtual Desktops', sharePct: 7.4, vitsClosed: '1,363 VITs', slaPct: '99.1% SLA', medianAgeDays: 6, changePct: '+22%' },
    ] as VitScopeItem[],
  },

  chapter04: {
    title: 'Incidents & Reliability',
    lede:
      'Every production and non-production incident recorded in 2026 — tracked by root cause, environment, MTTR, and story points invested in permanent hardening.',
    summaryCount: '18 total incidents across 3,842 changes',
    summaryDetail: '0 P1 SLA breaches · 5 P2 · 13 P3 · 21m median MTTR',
    incidents: [
      { id: 'i1', title: 'WAF Regex False Positive on Portal API', environment: 'Prod', squad: 'Edge Sec', date: '14 Feb', durationMin: 18, severity: 'P2', cause: 'Prod Change', storyPointsToFix: 13 },
      { id: 'i2', title: 'Non-Prod SIEM Forwarder Buffer Spill', environment: 'Non-Prod', squad: 'SOC Eng', date: '03 Apr', durationMin: 26, severity: 'P3', cause: 'Tooling', storyPointsToFix: 8 },
      { id: 'i3', title: 'Upstream Carrier BGP Flaps on Sydney PoP', environment: 'Prod', squad: 'NetSec', date: '19 May', durationMin: 24, severity: 'P2', cause: 'Carrier / Upstream', storyPointsToFix: 13 },
      { id: 'i4', title: 'PAM JIT Token Renewal Latency Spike', environment: 'Prod', squad: 'IAM & PAM', date: '28 Jun', durationMin: 15, severity: 'P2', cause: 'IAM / Policy Drift', storyPointsToFix: 13 },
      { id: 'i5', title: 'Core Firewall Rule Order Cutover Warning', environment: 'Non-Prod', squad: 'NetSec', date: '12 Jul', durationMin: 29, severity: 'P3', cause: 'Non-Prod Promotion', storyPointsToFix: 21 },
      { id: 'i6', title: 'Windows Patch Ring Reboot Window Overrun', environment: 'Prod', squad: 'Vuln Mgmt', date: '12 Aug', durationMin: 17, severity: 'P2', cause: 'Patch Window', storyPointsToFix: 8 },
      { id: 'i7', title: 'K8s Staging Admission Webhook Timeout', environment: 'Non-Prod', squad: 'Cloud SecOps', date: '04 Sep', durationMin: 22, severity: 'P3', cause: 'Non-Prod Promotion', storyPointsToFix: 8 },
      { id: 'i8', title: 'Splunk Heavy Forwarder Cert Expiry Alert', environment: 'Prod', squad: 'SOC Eng', date: '18 Oct', durationMin: 19, severity: 'P2', cause: 'IAM / Policy Drift', storyPointsToFix: 13 },
      { id: 'i9', title: 'Peak Freeze Staging Policy Diff Blocked', environment: 'Non-Prod', squad: 'ChangeOps', date: '14 Nov', durationMin: 14, severity: 'P3', cause: 'Non-Prod Promotion', storyPointsToFix: 5 },
      { id: 'i10', title: 'API Rate-Limit Threshold Tuning Event', environment: 'Prod', squad: 'Edge Sec', date: '22 Nov', durationMin: 12, severity: 'P3', cause: 'Prod Change', storyPointsToFix: 5 },
    ] as IncidentRecord[],
  },

  chapter05: {
    title: 'Patching & CVEs',
    lede:
      'Stronger zero-trust identity defaults, Essential Eight compliance progress, and annual VIT & CVE remediation trends.',
    passkeyTrend: {
      title: 'Zero-trust MFA & patch compliance coverage',
      startPct: 68,
      endPct: 96,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      series: [68, 71, 74, 78, 81, 84, 87, 90, 92, 94, 96],
    },
    yearlyVulns: [
      { year: 2020, critical: 140, high: 620, medium: 1420, low: 1180, info: 320 },
      { year: 2021, critical: 195, high: 840, medium: 1860, low: 1450, info: 410 },
      { year: 2022, critical: 260, high: 1120, medium: 2410, low: 1890, info: 490 },
      { year: 2023, critical: 340, high: 1540, medium: 3180, low: 2340, info: 580 },
      { year: 2024, critical: 480, high: 2120, medium: 4150, low: 2910, info: 670 },
      { year: 2025, critical: 640, high: 2890, medium: 5340, low: 3620, info: 790 },
      { year: 2026, critical: 1120, high: 4680, medium: 7420, low: 4380, info: 820 },
    ] as YearlySecurityBar[],
    dailyHeatmapNote:
      'Each square represents one day from January 1 to November 30, shaded by total VITs closed and patch deployments completed.',
    mitigatedRows: [
      { id: 'v1', name: 'OpenSSL & TLS Stack Advisories', cve: 'VIT-GRP-OPENSSL', peakValue: '1,420 VITs', series: [120, 140, 210, 480, 620, 390, 240, 180, 150, 130, 110, 95] },
      { id: 'v2', name: 'Windows Server Cumulative Patching', cve: 'VIT-GRP-WIN2026', peakValue: '2,180 VITs', series: [240, 310, 280, 420, 510, 640, 490, 410, 380, 350, 320, 290] },
      { id: 'v3', name: 'Kubernetes & Container Base Images', cve: 'VIT-GRP-K8S', peakValue: '1,640 VITs', series: [90, 130, 180, 240, 390, 520, 470, 360, 410, 330, 280, 240] },
      { id: 'v4', name: 'Network Firewall & Appliance CVEs', cve: 'VIT-GRP-NETSEC', peakValue: '840 VITs', series: [40, 60, 95, 140, 110, 290, 210, 120, 95, 85, 70, 60] },
      { id: 'v5', name: 'Browser & Endpoint Runtime Updates', cve: 'VIT-GRP-EDR', peakValue: '1,190 VITs', series: [110, 140, 160, 190, 220, 310, 280, 240, 210, 195, 180, 165] },
    ] as MitigatedVulnRow[],
  },
};
