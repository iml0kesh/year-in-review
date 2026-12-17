export interface RankedHighlight {
  rank: string;
  date: string;
  title: string;
  subtitle: string;
  delta: string;
}

export interface MonthlyPoints {
  month: string;
  points: number;
  prodChanges: number;
  nonProdChanges: number;
  successRate: number;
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
}

export interface MitigatedVulnRow {
  id: string;
  name: string;
  cve: string;
  count: number;
  label: string;
}

/**
 * ============================================================================
 * SECOPS & VULNERABILITY MANAGEMENT — 2026 YEAR IN REVIEW DATA
 * Replace dummy numbers in this file with your Jira / ServiceNow / VIT exports.
 * ============================================================================
 */
export const companyStats = {
  company: {
    brandName: 'Wipro',
    productLabel: 'nbn SecOps',
    year: 2026,
    heroTitle: 'Year in Review',
    heroSubtitle:
      'Story points closed, Prod & Non-Prod changes delivered, and vulnerabilities remediated across 2026.',
    heroHighlights: [
      { label: 'Story Points Closed', value: '11,480 pts' },
      { label: 'Prod + Non-Prod Changes', value: '3,842' },
      { label: 'Change Success Rate', value: '98.6%' },
      { label: 'VITs Remediated', value: '18,420' },
    ],
    copyright: '© 2026 Wipro · nbn SecOps & Vulnerability Management',
  },

  wrapped: {
    heading: '2026. Every sprint and change counted.',
    intro:
      'From closing record story points and shipping safer Prod and Non-Prod changes to clearing thousands of VITs, 2026 was about turning engineering discipline into measurable impact.',
    subheading: 'Our biggest wins, at a glance',
    posterKicker: '2026 WRAPPED · SECOPS',
    posterTitleLines: ['OUR', 'BIGGEST', 'WINS OF', '2026'],
    posterTagline: 'We shipped. We hardened. We raised the bar.',
    posterSideNote: 'A YEAR OF EXECUTION ON REPEAT',
    posterFooter: 'KEEP BUILDING · KEEP IMPROVING',
    panelTitle: 'THE YEAR, BY THE NUMBERS',
    panelBadge: 'OUR TOP 9 METRICS',
    bottomBanner: 'The biggest win? Zero P1 SLA breaches across 3,842 Prod & Non-Prod changes.',
    tracks: [
      { code: 'METRIC 01', value: '11,480', title: 'STORY POINTS CLOSED', sub: 'Across 26 sprints' },
      { code: 'METRIC 02', value: '3,842', title: 'CHANGES COMPLETED', sub: '1,412 Prod · 2,430 Non-Prod' },
      { code: 'METRIC 03', value: '98.6%', title: 'CHANGE SUCCESS RATE', sub: '99.2% Non-Prod · 97.9% Prod' },
      { code: 'METRIC 04', value: '18,420', title: 'VITS REMEDIATED', sub: 'Critical, High & Medium' },
      { code: 'METRIC 05', value: '97.4%', title: 'VIT SLA COMPLIANCE', sub: '-62% overdue Criticals' },
      { code: 'METRIC 06', value: '0', title: 'P1 SLA BREACHES', sub: 'Full-year operational uptime' },
      { code: 'METRIC 07', value: '21 min', title: 'MEDIAN INCIDENT MTTR', sub: 'Fast triage & containment' },
      { code: 'METRIC 08', value: '100%', title: 'WINDOW ADHERENCE', sub: 'Onshore & offshore aligned' },
      { code: 'METRIC 09', value: '+24%', title: 'VELOCITY GROWTH YOY', sub: 'Above 2025 sprint baseline' },
    ],
    bulletsHeading: 'A few highlights worth turning up:',
    bullets: [
      { strong: '11,480 story points', rest: 'closed across 26 two-week sprints (+24% YoY)' },
      { strong: '3,842 ServiceNow changes', rest: 'delivered at 99.2% Non-Prod and 97.9% Prod success' },
      { strong: '18,420 Vulnerable Items (VITs)', rest: 'remediated by the Vuln team at 97.4% SLA' },
      { strong: 'Zero P1 SLA breaches', rest: 'with a 21-minute median incident MTTR' },
      { strong: '100% on-time coordination', rest: 'across onshore and offshore teams within target timings' },
    ],
    closingNote:
      'And behind every metric is practical engineering, shared ownership, and momentum we are carrying straight into 2027.',
  },

  overview: {
    title: '2026 in five chapters',
    lede:
      'From sprint velocity and safer change execution to VIT closures, here are our key achievements and adoptions from the year.',
    chapters: [
      {
        num: '01',
        id: 'delivery',
        title: 'Story Points',
        subtitle: 'Sprint velocity & wins',
        description: '11,480 story points closed across 26 sprints (+24% YoY).',
      },
      {
        num: '02',
        id: 'changes',
        title: 'Changes',
        subtitle: 'Prod & Non-Prod CRQs',
        description: '3,842 changes executed at a 98.6% combined success rate.',
      },
      {
        num: '03',
        id: 'vits',
        title: 'VITs & Vulns',
        subtitle: 'Vulnerability team impact',
        description: '18,420 VITs closed with 97.4% SLA compliance.',
      },
      {
        num: '04',
        id: 'reliability',
        title: 'Incidents',
        subtitle: 'Resilience & MTTR',
        description: '18 incidents across 3,842 changes and 0 P1 SLA breaches.',
      },
      {
        num: '05',
        id: 'security',
        title: 'Patching',
        subtitle: 'Posture into 2027',
        description: 'Record annual patching volume and top CVE families cleared.',
      },
    ],
  },

  monthly: [
    { month: 'Jan', points: 860, prodChanges: 92, nonProdChanges: 164, successRate: 97.6 },
    { month: 'Feb', points: 910, prodChanges: 108, nonProdChanges: 188, successRate: 97.9 },
    { month: 'Mar', points: 1020, prodChanges: 124, nonProdChanges: 210, successRate: 98.1 },
    { month: 'Apr', points: 960, prodChanges: 118, nonProdChanges: 196, successRate: 98.3 },
    { month: 'May', points: 1040, prodChanges: 132, nonProdChanges: 224, successRate: 98.5 },
    { month: 'Jun', points: 1090, prodChanges: 146, nonProdChanges: 248, successRate: 98.6 },
    { month: 'Jul', points: 1180, prodChanges: 158, nonProdChanges: 260, successRate: 98.4 },
    { month: 'Aug', points: 1120, prodChanges: 134, nonProdChanges: 232, successRate: 98.8 },
    { month: 'Sep', points: 1060, prodChanges: 126, nonProdChanges: 218, successRate: 98.9 },
    { month: 'Oct', points: 1110, prodChanges: 138, nonProdChanges: 228, successRate: 99.0 },
    { month: 'Nov', points: 1130, prodChanges: 136, nonProdChanges: 262, successRate: 99.2 },
  ] as MonthlyPoints[],

  chapter01: {
    title: 'Story Points & Delivery',
    lede: '11,480 story points closed across 26 sprints (+24% YoY) with steady quarterly momentum.',
    leaderboardTitle: 'Top sprints, epics & squads',
    leaderboardTabs: {
      Sprints: [
        { rank: '01', date: 'Sprint 22', title: 'Peak Season Freeze & Critical VIT Closure', subtitle: 'Nov 2–15 · 562 pts · 99.4% change success', delta: '+54.0%' },
        { rank: '02', date: 'Sprint 14', title: 'Q3 Core Firewall Consolidation Cutover', subtitle: 'Jul 13–26 · 538 pts · 0 P1 incidents', delta: '+47.4%' },
        { rank: '03', date: 'Sprint 06', title: 'AWS Sydney Guardrails Production Push', subtitle: 'Mar 23–Apr 5 · 516 pts · 148 CRQs', delta: '+41.4%' },
        { rank: '04', date: 'Sprint 20', title: 'K8s VIT Sweep & DR Failover Sprint', subtitle: 'Oct 5–18 · 498 pts · 2,840 VITs closed', delta: '+36.4%' },
        { rank: '05', date: 'Sprint 16', title: 'Overdue VIT Burn & Shift Handover', subtitle: 'Aug 10–23 · 486 pts · -62% aging VITs', delta: '+33.2%' },
        { rank: '06', date: 'Sprint 10', title: 'Container VIT Gate & Threat Feed Sync', subtitle: 'May 18–31 · 474 pts · 162 CRQs', delta: '+29.9%' },
        { rank: '07', date: 'Sprint 18', title: 'API WAF & Vault Auto-Lease Sprint', subtitle: 'Sep 7–20 · 462 pts · 99.1% change success', delta: '+26.6%' },
        { rank: '08', date: 'Sprint 08', title: 'Essential Eight & Zero-Trust Sprint', subtitle: 'Apr 20–May 3 · 451 pts · 134 CRQs', delta: '+23.6%' },
        { rank: '09', date: 'Sprint 03', title: 'EDR Ring Rollout & Critical VIT SLA', subtitle: 'Feb 9–22 · 438 pts · 98.7% change success', delta: '+20.0%' },
        { rank: '10', date: 'Sprint 01', title: 'SIEM Pipeline & Qualys VIT Sync Kickoff', subtitle: 'Jan 12–25 · 424 pts · 119 CRQs', delta: '+16.2%' },
      ] as RankedHighlight[],
      Epics: [
        { rank: '01', date: 'Jul–Sep', title: 'Core Perimeter & Firewall Consolidation', subtitle: 'NetSec · 112 CRQs', delta: '340 pts' },
        { rank: '02', date: 'Oct–Nov', title: 'Peak Season Freeze & Patch Hardening', subtitle: 'All Squads', delta: '240 pts' },
        { rank: '03', date: 'Feb–Mar', title: 'AWS Sydney Cloud Guardrails (SCP)', subtitle: 'Cloud SecOps', delta: '210 pts' },
        { rank: '04', date: 'Apr–May', title: 'Container & OS VIT Pre-Prod Gating', subtitle: 'Vuln Mgmt', delta: '165 pts' },
        { rank: '05', date: 'Sep–Oct', title: 'Multi-Region DR Security Compliance', subtitle: 'SecOps', delta: '156 pts' },
        { rank: '06', date: 'Jan', title: 'Privileged Access Management (PAM) Vault', subtitle: 'IAM & PAM', delta: '144 pts' },
        { rank: '07', date: 'Aug', title: '24/7 Follow-the-Sun Handover Portal', subtitle: 'SOC & Ops', delta: '135 pts' },
        { rank: '08', date: 'Aug–Sep', title: 'Edge API Schema WAF Enforcement', subtitle: 'Edge Sec', delta: '130 pts' },
        { rank: '09', date: 'Mar–Apr', title: 'Zero-Trust Admin FIDO2 Gateway', subtitle: 'IAM & PAM', delta: '128 pts' },
        { rank: '10', date: 'May–Jun', title: 'External TLS 1.3 Legacy Decommission', subtitle: 'NetSec', delta: '118 pts' },
      ] as RankedHighlight[],
      Squads: [
        { rank: '01', date: '26 Sprints', title: 'Vulnerability Management (VITs & Patching)', subtitle: '18,420 VITs closed · 97.4% SLA', delta: '2,840 pts' },
        { rank: '02', date: '26 Sprints', title: 'Network & Perimeter Security (NetSec)', subtitle: '612 Prod & Non-Prod CRQs', delta: '2,310 pts' },
        { rank: '03', date: '26 Sprints', title: 'Cloud SecOps (AWS & Landing Zones)', subtitle: '64 cloud accounts hardened', delta: '1,980 pts' },
        { rank: '04', date: '26 Sprints', title: 'IAM & Privileged Access (PAM)', subtitle: '1,180 privileged accounts onboarded', delta: '1,640 pts' },
        { rank: '05', date: '26 Sprints', title: 'SOC Engineering & SIEM Operations', subtitle: '42 TB/day telemetry pipeline', delta: '1,420 pts' },
        { rank: '06', date: '26 Sprints', title: 'Edge WAF & AppSec Hardening', subtitle: 'API schema & pre-prod scanning', delta: '1,290 pts' },
      ] as RankedHighlight[],
    },
    collaboration: {
      title: 'Onshore & offshore delivery alignment',
      description:
        'Our onshore and offshore teams worked seamlessly within agreed timings and maintenance windows, keeping handovers smooth and delivering consistent performance across all 26 sprints.',
      highlights: [
        { label: 'Shift Alignment', value: 'Onshore + Offshore' },
        { label: 'Window Adherence', value: '100% On-Time' },
        { label: 'Delivery Cadence', value: '26 Sprints' },
      ],
    },
  },

  chapter02: {
    title: 'Changes (Prod & Non-Prod)',
    lede: '3,842 ServiceNow changes executed across Dev, Staging, SVT, and Prod — 98.6% overall success.',
    tiers: [
      { label: 'Standard / Pre-Approved Changes', count: '1,180 CRQs', successPct: 99.6 },
      { label: 'Non-Prod (Dev / Staging / SVT)', count: '2,430 CRQs', successPct: 99.2 },
      { label: 'Overall Combined Success Rate', count: '3,842 CRQs', successPct: 98.6 },
      { label: 'Normal Production Changes', count: '1,284 CRQs', successPct: 97.8 },
      { label: 'Emergency Production Changes', count: '128 CRQs', successPct: 96.4 },
    ],
    changesLeaderboardTitle: 'Top Prod & Non-Prod change tracks',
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
    lede: '18,420 Vulnerable Items (VITs) closed across Critical, High, and Medium SLAs.',
    headlineStats: [
      { value: '18,420', label: 'Total VITs closed in 2026' },
      { value: '97.4%', label: 'Critical & High SLA compliance' },
      { value: '-62%', label: 'Overdue Critical backlog YoY' },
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
    lede: '18 total incidents across 3,842 changes — 0 P1 SLA breaches and 21m median MTTR.',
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
    lede: 'Year-over-year VIT closure scale and the largest vulnerability families cleared in 2026.',
    yearlyVulns: [
      { year: 2020, critical: 140, high: 620, medium: 1420, low: 1180 },
      { year: 2021, critical: 195, high: 840, medium: 1860, low: 1450 },
      { year: 2022, critical: 260, high: 1120, medium: 2410, low: 1890 },
      { year: 2023, critical: 340, high: 1540, medium: 3180, low: 2340 },
      { year: 2024, critical: 480, high: 2120, medium: 4150, low: 2910 },
      { year: 2025, critical: 640, high: 2890, medium: 5340, low: 3620 },
      { year: 2026, critical: 1120, high: 4680, medium: 7420, low: 4380 },
    ] as YearlySecurityBar[],
    mitigatedRows: [
      { id: 'v1', name: 'Windows Server Cumulative Patching', cve: 'VIT-GRP-WIN2026', count: 5784, label: '5,784 VITs' },
      { id: 'v2', name: 'Kubernetes & Container Base Images', cve: 'VIT-GRP-K8S', count: 4200, label: '4,200 VITs' },
      { id: 'v3', name: 'OpenSSL & TLS Stack Advisories', cve: 'VIT-GRP-OPENSSL', count: 3039, label: '3,039 VITs' },
      { id: 'v4', name: 'Network Firewall & Appliance CVEs', cve: 'VIT-GRP-NETSEC', count: 2229, label: '2,229 VITs' },
      { id: 'v5', name: 'Browser & Endpoint Runtime Updates', cve: 'VIT-GRP-EDR', count: 1363, label: '1,363 VITs' },
    ] as MitigatedVulnRow[],
  },
};
