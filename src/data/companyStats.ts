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

export interface ServiceScopeItem {
  id: string;
  name: string;
  domain: string;
  sharePct: number;
  eventsPerDay: string;
  mttrMin: number;
  changePct: string;
}

export type IncidentCause =
  | 'Prod Change'
  | 'Non-Prod Promotion'
  | 'Carrier / Upstream'
  | 'IAM / Policy Drift'
  | 'DDoS / Traffic Surge'
  | 'SIEM / Tooling';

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
 * WIPRO × nbn AUSTRALIA SECOPS — 2026 YEAR IN REVIEW DATA
 * Replace dummy numbers in this single file with your Jira / ServiceNow / SIEM exports.
 * ============================================================================
 */
export const companyStats = {
  company: {
    brandName: 'Wipro',
    productLabel: 'nbn SecOps',
    eyebrow: 'WIPRO × nbn AUSTRALIA · SECOPS TELEMETRY',
    year: 2026,
    heroTitle: 'Year in Review',
    heroSubtitle:
      'How Wipro’s nbn SecOps squads delivered change safely, closed record story points, and defended national broadband infrastructure in 2026.',
    heroHighlights: [
      { label: 'Story Points Closed', value: '11,480 pts' },
      { label: 'Prod + Non-Prod Changes', value: '3,842' },
      { label: 'Change Success Rate', value: '98.6%' },
      { label: 'SecOps SLA Compliance', value: '99.98%' },
    ],
    copyright: '© 2026 Wipro · nbn Australia SecOps Delivery Team',
  },

  overview: {
    title: 'nbn SecOps 2026, in five chapters',
    lede:
      'Across 26 sprints and 3,842 production and non-production changes, security operations is measured in both delivery velocity and zero-impact execution. Here is what changed across our squads in 2026.',
    chapters: [
      {
        num: '01',
        id: 'delivery',
        title: 'Delivery & Changes',
        subtitle: 'Story points & change success',
        description:
          '11,480 story points closed, 1,412 Prod & 2,430 Non-Prod changes executed at a 98.6% success rate.',
      },
      {
        num: '02',
        id: 'ai-automation',
        title: 'SOAR & AI',
        subtitle: 'Automated triage & playbooks',
        description:
          'How SOAR playbooks and AI copilot workflows accelerated alert triage, pre-CAB checks, and patching.',
      },
      {
        num: '03',
        id: 'architecture',
        title: 'Coverage',
        subtitle: 'Protected nbn platforms',
        description:
          'Workload distribution across IAM, Cloud SecOps, Edge WAF, SIEM, and core telco environments.',
      },
      {
        num: '04',
        id: 'reliability',
        title: 'Incidents',
        subtitle: 'Change impact & MTTR',
        description:
          'Every P1/P2/P3 incident traced across Prod and Non-Prod environments, with 0 P1 SLA breaches.',
      },
      {
        num: '05',
        id: 'security',
        title: 'Defenses',
        subtitle: 'Vulnerabilities & posture',
        description:
          'Zero-trust MFA/PAM rollout, annual CVE remediation volume, and blocked edge exploits.',
      },
    ],
  },

  chapter01: {
    title: 'Delivery & Changes',
    lede:
      'In 2026, Wipro’s nbn SecOps squads closed 11,480 story points across 26 sprints and completed 3,842 ServiceNow changes — 1,412 in Production (97.9% success) and 2,430 in Non-Production (99.2% success).',
    milestonesTitle: 'Key SecOps deliveries',
    milestonesDescription:
      'Major security engineering milestones delivered across Prod and Non-Prod environments from January to November — filterable by squad or ticket.',
    milestones: [
      { id: 'm1', month: 'Jan', code: 'SEC-104', title: 'SIEM Log Pipeline v3', storyPoints: 89, team: 'SOC Eng', env: 'Prod', impact: '-38% ingest lag' },
      { id: 'm2', month: 'Jan', code: 'SEC-118', title: 'PAM Break-Glass Vault', storyPoints: 144, team: 'IAM & PAM', env: 'Prod', impact: '100% JIT rotation' },
      { id: 'm3', month: 'Jan', code: 'SEC-132', title: 'Non-Prod WAF Staging Sync', storyPoints: 55, team: 'Edge Sec', env: 'Non-Prod', impact: 'Zero prod drift' },
      { id: 'm4', month: 'Feb', code: 'SEC-201', title: 'CrowdStrike EDR Policy v4', storyPoints: 112, team: 'Endpoint Sec', env: 'Prod', impact: '18k hosts covered' },
      { id: 'm5', month: 'Feb', code: 'SEC-219', title: 'Pre-CAB Automated Validator', storyPoints: 76, team: 'ChangeOps', env: 'Non-Prod', impact: '-45% CAB lead time' },
      { id: 'm6', month: 'Feb', code: 'SEC-240', title: 'SOAR Phishing Triage Bot', storyPoints: 68, team: 'Automation', env: 'Prod', impact: '4m median triage' },
      { id: 'm7', month: 'Mar', code: 'SEC-310', title: 'AWS Sydney Guardrails Cutover', storyPoints: 210, team: 'Cloud SecOps', env: 'Prod', impact: '100% SCP coverage' },
      { id: 'm8', month: 'Mar', code: 'SEC-328', title: 'DDoS BGP FlowSpec Tuning', storyPoints: 52, team: 'NetSec', env: 'Prod', impact: '<15s mitigation' },
      { id: 'm9', month: 'Apr', code: 'SEC-402', title: 'Zero-Trust Admin Gateway', storyPoints: 128, team: 'IAM & PAM', env: 'Prod', impact: 'FIDO2 enforced' },
      { id: 'm10', month: 'Apr', code: 'SEC-419', title: 'Essential Eight Audit Pack', storyPoints: 64, team: 'GRC & SecOps', env: 'Both', impact: 'Maturity Level 3' },
      { id: 'm11', month: 'May', code: 'SEC-508', title: 'CNAPP Container Scanner', storyPoints: 165, team: 'AppSec', env: 'Non-Prod', impact: 'Pre-merge gating' },
      { id: 'm12', month: 'May', code: 'SEC-522', title: 'DNS RPZ Threat Feed Sync', storyPoints: 84, team: 'Threat Intel', env: 'Prod', impact: '2.1M IoCs live' },
      { id: 'm13', month: 'Jun', code: 'SEC-601', title: 'TLS 1.3 Legacy Deprecation', storyPoints: 118, team: 'NetSec', env: 'Prod', impact: '100% external APIs' },
      { id: 'm14', month: 'Jun', code: 'SEC-624', title: 'Splunk Indexer Tier Split', storyPoints: 92, team: 'SOC Eng', env: 'Prod', impact: '2.4x query speed' },
      { id: 'm15', month: 'Jul', code: 'SEC-704', title: 'Q3 Core Firewall Consolidation', storyPoints: 340, team: 'NetSec', env: 'Prod', impact: '0 outage cutover' },
      { id: 'm16', month: 'Jul', code: 'SEC-739', title: 'Non-Prod Chaos Sec Drills', storyPoints: 63, team: 'Cloud SecOps', env: 'Non-Prod', impact: '14 playbooks verified' },
      { id: 'm17', month: 'Aug', code: 'SEC-805', title: '24/7 Shift Handover Portal', storyPoints: 135, team: 'SOC Tier 2', env: 'Both', impact: '-52% handover gaps' },
      { id: 'm18', month: 'Aug', code: 'SEC-842', title: 'AI Alert Summarizer v2', storyPoints: 108, team: 'Automation', env: 'Prod', impact: '64% auto-enriched' },
      { id: 'm19', month: 'Sep', code: 'SEC-911', title: 'API Schema WAF Enforcement', storyPoints: 130, team: 'Edge Sec', env: 'Prod', impact: '99.4% clean traffic' },
      { id: 'm20', month: 'Sep', code: 'SEC-945', title: 'Secrets Vault Auto-Lease', storyPoints: 74, team: 'AppSec', env: 'Both', impact: '0 static keys' },
      { id: 'm21', month: 'Oct', code: 'SEC-1012', title: 'K8s Admission Policy v3', storyPoints: 96, team: 'Cloud SecOps', env: 'Non-Prod', impact: 'Signed images only' },
      { id: 'm22', month: 'Oct', code: 'SEC-1044', title: 'DR Failover Security Audit', storyPoints: 156, team: 'GRC & SecOps', env: 'Prod', impact: 'RTO < 30m pass' },
      { id: 'm23', month: 'Nov', code: 'SEC-1120', title: 'Peak Season WAF Lock & Shield', storyPoints: 240, team: 'All Squads', env: 'Prod', impact: '99.6% change success' },
      { id: 'm24', month: 'Nov', code: 'SEC-1168', title: 'CVE Auto-Patch Pipeline', storyPoints: 112, team: 'Vuln Mgmt', env: 'Both', impact: '-41% SLA breach' },
    ] as MilestoneTile[],

    leaderboardTitle: 'Change & delivery performance leaders',
    leaderboardTabs: {
      Changes: {
        description:
          'Top 10 high-complexity Production and Non-Production ServiceNow change tracks executed by Wipro nbn SecOps with zero rollback incidents.',
        items: [
          { rank: '01', date: 'Prod · Jul', title: 'CHG-2026-0704 Core Firewall Rule Consolidation', subtitle: '418 rule objects · NetSec · 0 dropped packets', delta: '100% pass' },
          { rank: '02', date: 'Prod · Mar', title: 'CHG-2026-0310 AWS Sydney Guardrails Rollout', subtitle: '64 accounts · Cloud SecOps · Zero drift', delta: '100% pass' },
          { rank: '03', date: 'Non-Prod', title: 'CHG-2026-0508 CNAPP Pre-Prod Gate Enforcement', subtitle: '2,430 Non-Prod builds validated across CI', delta: '99.2% pass' },
          { rank: '04', date: 'Prod · Nov', title: 'CHG-2026-1120 Peak Retail Event WAF Lockdown', subtitle: 'Edge Sec · 142 policies promoted from staging', delta: '99.6% pass' },
          { rank: '05', date: 'Prod · Jan', title: 'CHG-2026-0118 Privileged Access JIT Vault Cutover', subtitle: 'IAM & PAM · 1,180 admin accounts onboarded', delta: '99.1% pass' },
          { rank: '06', date: 'Prod · Jun', title: 'CHG-2026-0601 External API TLS 1.3 Enforcement', subtitle: 'NetSec · 86 edge endpoints upgraded', delta: '98.8% pass' },
          { rank: '07', date: 'Non-Prod', title: 'CHG-2026-0219 Automated Pre-CAB Change Linter', subtitle: 'ChangeOps · 1,890 CRQs pre-validated', delta: '99.5% pass' },
          { rank: '08', date: 'Prod · Feb', title: 'CHG-2026-0201 CrowdStrike Sensor Ring Promotion', subtitle: 'Endpoint Sec · Non-Prod → Prod canary rings', delta: '98.9% pass' },
          { rank: '09', date: 'Prod · Sep', title: 'CHG-2026-0911 Edge API Schema Validation Rules', subtitle: 'Edge Sec · Zero false-positive rollbacks', delta: '99.4% pass' },
          { rank: '10', date: 'Prod · Oct', title: 'CHG-2026-1044 Multi-Region DR Security Failover', subtitle: 'GRC & Cloud SecOps · Full Melbourne/Sydney test', delta: '100% pass' },
        ] as RankedHighlight[],
      },
      Sprints: {
        description:
          'Top 10 two-week SecOps sprints ranked by story points closed above our 2025 baseline (365 pts/sprint).',
        items: [
          { rank: '01', date: 'Sprint 22', title: 'Peak Season WAF Hardening & Freeze Prep', subtitle: 'Nov 2–15 · 562 pts closed · 99.4% change success', delta: '+54.0%' },
          { rank: '02', date: 'Sprint 14', title: 'Q3 Core Firewall Consolidation Cutover', subtitle: 'Jul 13–26 · 538 pts closed · 0 P1 incidents', delta: '+47.4%' },
          { rank: '03', date: 'Sprint 06', title: 'AWS Sydney Guardrails Production Push', subtitle: 'Mar 23–Apr 5 · 516 pts closed · 148 CRQs', delta: '+41.4%' },
          { rank: '04', date: 'Sprint 20', title: 'DR Failover & K8s Admission Sprint', subtitle: 'Oct 5–18 · 498 pts closed · 98.9% change success', delta: '+36.4%' },
          { rank: '05', date: 'Sprint 16', title: 'AI Triage & Shift Handover Automation', subtitle: 'Aug 10–23 · 486 pts closed · -52% handover lag', delta: '+33.2%' },
          { rank: '06', date: 'Sprint 10', title: 'CNAPP & Threat Feed Integration', subtitle: 'May 18–31 · 474 pts closed · 162 CRQs', delta: '+29.9%' },
          { rank: '07', date: 'Sprint 18', title: 'API WAF & Vault Auto-Lease Sprint', subtitle: 'Sep 7–20 · 462 pts closed · 99.1% change success', delta: '+26.6%' },
          { rank: '08', date: 'Sprint 08', title: 'Essential Eight & Zero-Trust Sprint', subtitle: 'Apr 20–May 3 · 451 pts closed · 134 CRQs', delta: '+23.6%' },
          { rank: '09', date: 'Sprint 03', title: 'EDR Ring Rollout & SOAR Phishing Bot', subtitle: 'Feb 9–22 · 438 pts closed · 98.7% change success', delta: '+20.0%' },
          { rank: '10', date: 'Sprint 01', title: 'SIEM Pipeline & PAM Vault Kickoff', subtitle: 'Jan 12–25 · 424 pts closed · 119 CRQs', delta: '+16.2%' },
        ] as RankedHighlight[],
      },
      Epics: {
        description:
          'Top 10 SecOps epics ranked by total story points closed across Wipro’s nbn Australia delivery squads.',
        items: [
          { rank: '01', date: 'Jul–Sep', title: 'Core Perimeter & Firewall Consolidation', subtitle: 'NetSec · 340 story points · 112 CRQs', delta: '+340 pts' },
          { rank: '02', date: 'Oct–Nov', title: 'Peak Season WAF & Edge Shielding', subtitle: 'All SecOps Squads · 240 story points', delta: '+240 pts' },
          { rank: '03', date: 'Feb–Mar', title: 'AWS Sydney Cloud Guardrails (SCP)', subtitle: 'Cloud SecOps · 210 story points', delta: '+210 pts' },
          { rank: '04', date: 'Apr–May', title: 'CNAPP Pre-Prod Container Gating', subtitle: 'AppSec · 165 story points', delta: '+165 pts' },
          { rank: '05', date: 'Sep–Oct', title: 'Multi-Region DR Security Compliance', subtitle: 'GRC & SecOps · 156 story points', delta: '+156 pts' },
          { rank: '06', date: 'Jan', title: 'Privileged Access Management (PAM) Vault', subtitle: 'IAM & PAM · 144 story points', delta: '+144 pts' },
          { rank: '07', date: 'Aug', title: '24/7 Follow-the-Sun Handover Portal', subtitle: 'SOC Tier 2 · 135 story points', delta: '+135 pts' },
          { rank: '08', date: 'Aug–Sep', title: 'Edge API Schema WAF Enforcement', subtitle: 'Edge Sec · 130 story points', delta: '+130 pts' },
          { rank: '09', date: 'Mar–Apr', title: 'Zero-Trust Admin FIDO2 Gateway', subtitle: 'IAM & PAM · 128 story points', delta: '+128 pts' },
          { rank: '10', date: 'May–Jun', title: 'External TLS 1.3 Legacy Decommission', subtitle: 'NetSec · 118 story points', delta: '+118 pts' },
        ] as RankedHighlight[],
      },
    },

    deepDives: {
      changesFlow: {
        title: 'Prod vs. Non-Prod Change Execution',
        subtitle: 'Monthly Change Volume & Success Rate across SecOps Squads',
        description:
          'Every production change followed a strict Non-Prod validation gate first. Out of 3,842 total changes in 2026, 2,430 were validated in Non-Prod (99.2% success) before 1,412 Production promotions (97.9% success).',
        teams: ['All SecOps', 'NetSec', 'Cloud SecOps', 'IAM & PAM', 'SOC Eng', 'Edge Sec', 'AppSec'],
        stages: ['Q1 BASELINE', 'Q2 AUTOMATION', 'Q3 CONSOLIDATION', 'Q4 PEAK FREEZE'],
        prodTrace: [92, 108, 124, 118, 132, 146, 158, 134, 126, 138, 144, 112],
        nonProdTrace: [164, 188, 210, 196, 224, 248, 260, 232, 218, 228, 240, 186],
      },
      followTheSun: {
        title: '24/7 Follow-the-Sun SecOps Coverage',
        subtitle: 'Continuous shift handover across Melbourne/Sydney (AEST) and Bengaluru (IST)',
        description:
          'Wipro’s Melbourne/Sydney onshore leads and Bengaluru offshore SecOps pods maintained uninterrupted 24/7 monitoring, change execution during AEST maintenance windows, and zero-gap shift handovers.',
        hubs: [
          { name: 'Melbourne & Sydney (AEST)', window: '22:00–08:00 UTC', changes: '1,620 CRQs', points: '4,890 pts' },
          { name: 'Bengaluru SecOps Pod (IST)', window: '03:30–14:30 UTC', changes: '1,840 CRQs', points: '5,210 pts' },
          { name: 'Off-Peak / Weekend Maintenance', window: '14:00–22:00 UTC', changes: '382 CRQs', points: '1,380 pts' },
        ],
        utcMonths: ['00h', '02h', '04h', '06h', '08h', '10h', '12h', '14h', '16h', '18h', '20h', '22h'],
        utcLoad: [68, 82, 91, 88, 79, 84, 72, 64, 48, 42, 54, 66],
      },
      successByTier: {
        title: 'Change Success Rate by Environment & Risk Tier',
        subtitle: '3,842 ServiceNow CRQs segmented by environment and change class',
        description:
          'Standard pre-approved changes and Non-Prod promotions exceeded 99% first-time success, while high-risk Emergency and Normal Prod changes maintained 96.4%–97.8% success with rapid automated rollback.',
        tiers: [
          { label: 'Automated Pre-CAB / Standard', count: '1,180 CRQs', successPct: 99.6 },
          { label: 'Non-Prod (Dev / Staging / SVT)', count: '2,430 CRQs', successPct: 99.2 },
          { label: 'Normal Production Changes', count: '1,284 CRQs', successPct: 97.8 },
          { label: 'Overall Combined Success Rate', count: '3,842 CRQs', successPct: 98.6 },
          { label: 'Emergency Production Changes', count: '128 CRQs', successPct: 96.4 },
        ],
      },
    },
  },

  chapter02: {
    title: 'SOAR & AI',
    lede:
      'Automated SOAR playbooks, pre-CAB validation bots, and AI triage assistants took over repetitive alert enrichment so SecOps engineers could focus on high-severity threats.',
    flow: {
      title: 'Playbooks and analysts',
      subtitle: '64% of tier-1 alerts & pre-CAB checks automated',
      description:
        'Across 48,600 SIEM alerts and 3,842 change requests, SOAR playbooks and AI triage handled 64% of initial enrichment and non-prod verification, cutting median alert triage time by 48%.',
      automatedCount: 31104,
      analystCount: 17496,
      automatedGrowth: '+88%',
      humanGrowth: '+19%',
    },
    trendTitle: 'SecOps automation share across 2026',
    trendMonths: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
    trendSeries: [
      { name: 'SOAR + AI Auto-Triage', color: '#ff5e1f', data: [38, 41, 45, 48, 52, 55, 58, 61, 63, 65, 67] },
      { name: 'CI / Pre-CAB Bots', color: '#60a5fa', data: [29, 31, 33, 35, 36, 38, 40, 41, 42, 43, 44] },
      { name: 'Manual Only', color: '#52525b', data: [33, 28, 22, 17, 12, 7, 5, 4, 3, 2, 2] },
    ],
    readinessTitle: 'SecOps automation readiness across 84 protected services',
    readiness: [
      { id: 'r1', label: 'SOAR Playbook Coverage', value: '91%', previous: 'up from 58% in Jan', series: [58, 63, 68, 74, 79, 84, 88, 91] },
      { id: 'r2', label: 'Pre-CAB Automated Checks', value: '96%', previous: 'up from 74% in Jan', series: [74, 78, 82, 86, 89, 92, 94, 96] },
      { id: 'r3', label: 'EDR Sensor Health', value: '99.4%', previous: 'up from 96% in Jan', series: [96, 97, 97.5, 98, 98.5, 99, 99.2, 99.4] },
      { id: 'r4', label: 'IaC Security Gates', value: '88%', previous: 'up from 51% in Jan', series: [51, 57, 63, 69, 75, 80, 85, 88] },
      { id: 'r5', label: 'SIEM Detection Tests', value: '82%', previous: 'up from 44% in Jan', series: [44, 50, 56, 63, 69, 74, 78, 82] },
      { id: 'r6', label: 'Automated Rollback Guard', value: '85%', previous: 'up from 62% in Jan', series: [62, 66, 70, 74, 77, 80, 83, 85] },
    ] as AIReadinessMetric[],

    aiGatewayTitle: 'Top security automation & AI workflows',
    aiTabs: {
      Playbooks: [
        { rank: '01', date: 'SOAR', title: 'Phishing Email Quarantine & Header Parse', subtitle: '9,420 alerts auto-closed · 3.8m MTTR', delta: '28.4%' },
        { rank: '02', date: 'ChangeOps', title: 'Non-Prod → Prod CRQ Pre-Flight Linter', subtitle: '2,430 Non-Prod changes verified before CAB', delta: '19.6%' },
        { rank: '03', date: 'Cloud', title: 'AWS IAM Misconfiguration Auto-Remediate', subtitle: 'Public S3 / permissive SG auto-blocked', delta: '14.2%' },
        { rank: '04', date: 'Threat', title: 'IOC Enrichment & Firewall RPZ Sync', subtitle: '2.1M threat indicators correlated daily', delta: '11.8%' },
        { rank: '05', date: 'Endpoint', title: 'EDR Host Isolation on High-Risk Signal', subtitle: 'Zero lateral spread across 18k endpoints', delta: '8.5%' },
        { rank: '06', date: 'AppSec', title: 'PR Secret & Token Leak Blocker', subtitle: '314 leaked keys caught pre-merge', delta: '6.1%' },
        { rank: '07', date: 'IAM', title: 'Stale Privileged Token Auto-Revoke', subtitle: 'JIT lease expiry across PAM vault', delta: '4.4%' },
        { rank: '08', date: 'Vuln', title: 'CVE Severity Prioritization & Ticket Routing', subtitle: 'Auto-assigned by squad ownership map', delta: '3.2%' },
        { rank: '09', date: 'SOC', title: 'Incident Shift Handover Summary Gen', subtitle: 'AEST ↔ IST 24/7 context brief', delta: '2.3%' },
        { rank: '10', date: 'Audit', title: 'Essential Eight Evidence Collector', subtitle: 'Daily compliance snapshot export', delta: '1.5%' },
      ] as RankedHighlight[],
      Tools: [
        { rank: '01', date: 'SIEM', title: 'Splunk Enterprise Security', subtitle: 'Core log correlation & incident queues', delta: '32.0%' },
        { rank: '02', date: 'SOAR', title: 'Palo Alto XSOAR / Playbooks', subtitle: 'Automated enrichment & containment', delta: '21.5%' },
        { rank: '03', date: 'EDR', title: 'CrowdStrike Falcon', subtitle: 'Endpoint telemetry & host isolation', delta: '15.8%' },
        { rank: '04', date: 'Cloud', title: 'Wiz / AWS Security Hub', subtitle: 'CNAPP & cloud posture guardrails', delta: '10.4%' },
        { rank: '05', date: 'ITSM', title: 'ServiceNow SecOps & Change', subtitle: 'CRQ approvals, Prod/Non-Prod tracking', delta: '7.9%' },
        { rank: '06', date: 'PAM', title: 'CyberArk / Vault JIT', subtitle: 'Privileged session brokering', delta: '4.8%' },
        { rank: '07', date: 'Edge', title: 'Cloudflare WAF & DDoS', subtitle: 'L7 filtering & API schema shield', delta: '3.4%' },
        { rank: '08', date: 'Copilot', title: 'AI Log & Postmortem Summarizer', subtitle: 'Internal RAG over runbooks', delta: '2.1%' },
        { rank: '09', date: 'AppSec', title: 'Snyk & Container Signing', subtitle: 'CI dependency & image gates', delta: '1.3%' },
        { rank: '10', date: 'Agile', title: 'Jira SecOps Delivery Boards', subtitle: '11,480 story points tracked', delta: '0.8%' },
      ] as RankedHighlight[],
    },
  },

  chapter03: {
    title: 'Coverage & Scope',
    lede:
      'Where SecOps story points, monitoring coverage, and change activity focused across nbn Australia’s core domains and cloud environments.',
    headlineStats: [
      { value: '84', label: 'Protected production & platform services' },
      { value: '98.6%', label: 'Combined Prod + Non-Prod change success rate' },
      { value: '14m', label: 'Median alert-to-triage response time (-48% YoY)' },
    ],
    services: [
      { id: 's1', name: 'Core Edge WAF & DDoS Shield', domain: 'Perimeter & Edge', sharePct: 22.4, eventsPerDay: '680M/day', mttrMin: 11, changePct: '+38%' },
      { id: 's2', name: 'IAM & Privileged Access (PAM)', domain: 'Identity & Zero-Trust', sharePct: 17.8, eventsPerDay: '145M/day', mttrMin: 14, changePct: '+29%' },
      { id: 's3', name: 'AWS Sydney Landing Zones', domain: 'Cloud SecOps', sharePct: 16.2, eventsPerDay: '310M/day', mttrMin: 18, changePct: '+64%' },
      { id: 's4', name: 'SIEM Ingestion & Log Analytics', domain: 'SOC Engineering', sharePct: 14.5, eventsPerDay: '42 TB/day', mttrMin: 16, changePct: '+52%' },
      { id: 's5', name: 'Endpoint EDR & Server Fleet', domain: 'Endpoint Sec', sharePct: 11.3, eventsPerDay: '18k hosts', mttrMin: 13, changePct: '+21%' },
      { id: 's6', name: 'CI/CD AppSec & Container Gates', domain: 'Non-Prod / DevSecOps', sharePct: 9.6, eventsPerDay: '2,430 CRQs', mttrMin: 9, changePct: '+74%' },
      { id: 's7', name: 'GRC & Essential Eight Audits', domain: 'Compliance', sharePct: 8.2, eventsPerDay: 'Continuous', mttrMin: 19, changePct: '+41%' },
    ] as ServiceScopeItem[],
  },

  chapter04: {
    title: 'Incidents & Reliability',
    lede:
      'Every production and non-production incident recorded in 2026 — tracked by root cause, environment, MTTR, and story points invested in permanent hardening.',
    summaryCount: '18 total incidents across 3,842 changes',
    summaryDetail: '0 P1 SLA breaches · 5 P2 · 13 P3 · 21m median MTTR',
    incidents: [
      { id: 'i1', title: 'WAF Regex False Positive on Portal API', environment: 'Prod', squad: 'Edge Sec', date: '14 Feb', durationMin: 18, severity: 'P2', cause: 'Prod Change', storyPointsToFix: 13 },
      { id: 'i2', title: 'Non-Prod SIEM Forwarder Buffer Spill', environment: 'Non-Prod', squad: 'SOC Eng', date: '03 Apr', durationMin: 26, severity: 'P3', cause: 'SIEM / Tooling', storyPointsToFix: 8 },
      { id: 'i3', title: 'Upstream Carrier BGP Flaps on Sydney PoP', environment: 'Prod', squad: 'NetSec', date: '19 May', durationMin: 24, severity: 'P2', cause: 'Carrier / Upstream', storyPointsToFix: 13 },
      { id: 'i4', title: 'PAM JIT Token Renewal Latency Spike', environment: 'Prod', squad: 'IAM & PAM', date: '28 Jun', durationMin: 15, severity: 'P2', cause: 'IAM / Policy Drift', storyPointsToFix: 13 },
      { id: 'i5', title: 'Core Firewall Rule Order Cutover Warning', environment: 'Non-Prod', squad: 'NetSec', date: '12 Jul', durationMin: 29, severity: 'P3', cause: 'Non-Prod Promotion', storyPointsToFix: 21 },
      { id: 'i6', title: 'Volumetric HTTP Flood Absorbed at Edge', environment: 'Prod', squad: 'Edge Sec', date: '12 Aug', durationMin: 11, severity: 'P2', cause: 'DDoS / Traffic Surge', storyPointsToFix: 8 },
      { id: 'i7', title: 'K8s Staging Admission Webhook Timeout', environment: 'Non-Prod', squad: 'Cloud SecOps', date: '04 Sep', durationMin: 22, severity: 'P3', cause: 'Non-Prod Promotion', storyPointsToFix: 8 },
      { id: 'i8', title: 'Splunk Heavy Forwarder Cert Expiry Alert', environment: 'Prod', squad: 'SOC Eng', date: '18 Oct', durationMin: 19, severity: 'P2', cause: 'IAM / Policy Drift', storyPointsToFix: 13 },
      { id: 'i9', title: 'Peak Freeze Staging Policy Diff Blocked', environment: 'Non-Prod', squad: 'ChangeOps', date: '14 Nov', durationMin: 14, severity: 'P3', cause: 'Non-Prod Promotion', storyPointsToFix: 5 },
      { id: 'i10', title: 'API Rate-Limit Threshold Tuning Event', environment: 'Prod', squad: 'Edge Sec', date: '22 Nov', durationMin: 12, severity: 'P3', cause: 'Prod Change', storyPointsToFix: 5 },
    ] as IncidentRecord[],
  },

  chapter05: {
    title: 'Defenses & Posture',
    lede:
      'Stronger zero-trust identity controls, Essential Eight compliance gains, and faster vulnerability remediation across every tier.',
    passkeyTrend: {
      title: 'Zero-trust MFA & PAM enrollment',
      startPct: 61,
      endPct: 94,
      months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
      series: [61, 65, 69, 73, 77, 81, 84, 87, 90, 92, 94],
    },
    yearlyVulns: [
      { year: 2020, critical: 14, high: 52, medium: 124, low: 110, info: 32 },
      { year: 2021, critical: 19, high: 74, medium: 168, low: 142, info: 40 },
      { year: 2022, critical: 24, high: 96, medium: 210, low: 165, info: 48 },
      { year: 2023, critical: 32, high: 122, medium: 254, low: 195, info: 55 },
      { year: 2024, critical: 46, high: 164, medium: 312, low: 228, info: 62 },
      { year: 2025, critical: 62, high: 210, medium: 380, low: 264, info: 70 },
      { year: 2026, critical: 118, high: 364, medium: 540, low: 342, info: 84 },
    ] as YearlySecurityBar[],
    dailyHeatmapNote:
      'Each cell represents one day from January 1 to November 30, shaded by total automated patches, WAF rule updates, and vulnerability closures.',
    mitigatedRows: [
      { id: 'v1', name: 'Edge API Path Traversal Signature', cve: 'CVE-2026-39104', peakValue: '18.4k', series: [0, 0, 1, 9, 18, 11, 6, 4, 3, 2, 2, 1] },
      { id: 'v2', name: 'React / RSC Payload Inspection Guard', cve: 'CVE-2026-28410', peakValue: '11.2k', series: [0, 0, 0, 1, 4, 11, 8, 5, 3, 2, 1, 1] },
      { id: 'v3', name: 'JWT Algorithm Confusion Block', cve: 'CVE-2026-51209', peakValue: '5.6k', series: [0, 1, 1, 2, 3, 6, 4, 3, 2, 2, 1, 1] },
      { id: 'v4', name: 'Cloud Metadata SSRF Filter', cve: 'NBN-WAF-04', peakValue: '3.4k', series: [1, 1, 2, 2, 1, 3, 4, 3, 2, 2, 2, 2] },
      { id: 'v5', name: 'Credential Stuffing Bot Shield', cve: 'EDGE-BOT-11', peakValue: '9.1k', series: [2, 3, 4, 3, 5, 9, 7, 5, 4, 4, 3, 3] },
    ] as MitigatedVulnRow[],
  },
};
