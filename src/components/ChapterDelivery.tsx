import { useMemo, useState } from 'react';
import { Search, Layers, Zap, GitCommitHorizontal } from 'lucide-react';
import { companyStats, type MilestoneTile } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

type LeaderboardTab = 'Changes' | 'Sprints' | 'Epics';

export function ChapterDelivery() {
  const [search, setSearch] = useState('');
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneTile | null>(null);
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('Changes');
  const [selectedTeam, setSelectedTeam] = useState('All SecOps');

  const filteredMilestones = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return companyStats.chapter01.milestones;
    return companyStats.chapter01.milestones.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.team.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.month.toLowerCase().includes(q) ||
        m.env.toLowerCase().includes(q)
    );
  }, [search]);

  const mosaicItems = useMemo(() => {
    const out: ({ kind: 'month'; month: string } | { kind: 'tile'; item: MilestoneTile })[] = [];
    let lastMonth = '';
    for (const m of filteredMilestones) {
      if (m.month !== lastMonth) {
        out.push({ kind: 'month', month: m.month });
        lastMonth = m.month;
      }
      out.push({ kind: 'tile', item: m });
    }
    return out;
  }, [filteredMilestones]);

  const currentTab = companyStats.chapter01.leaderboardTabs[activeTab];
  const { changesFlow, followTheSun, successByTier } = companyStats.chapter01.deepDives;

  const teamMultiplier = useMemo(() => {
    const idx = changesFlow.teams.indexOf(selectedTeam);
    return idx <= 0 ? 1 : 0.72 + (idx % 4) * 0.12;
  }, [selectedTeam, changesFlow.teams]);

  const makeSvgPath = (vals: number[], width: number, height: number, maxVal: number) => {
    return vals
      .map((v, i) => {
        const x = (i / (vals.length - 1)) * width;
        const y = height - (Math.min(maxVal, v * teamMultiplier) / maxVal) * (height - 16) - 8;
        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <section id="delivery" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">01</span>
            <span>Delivery &amp; Changes</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter01.title}</h2>
          <p className="yir-lede">{companyStats.chapter01.lede}</p>
        </div>

        {/* Shipped Milestones Mosaic */}
        <div id="milestones" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 48 }}>
          <SectionToolbar
            title={companyStats.chapter01.milestonesTitle}
            anchorId="milestones"
            methodology="Aggregated from Wipro nbn SecOps Jira epics and linked ServiceNow change requests completed between Jan 1 and Nov 30, 2026."
            rightSlot={
              <div className="yir-search-input">
                <Search size={14} color="var(--www-text-3)" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by squad, Prod/Non-Prod, or ticket..."
                  aria-label="Filter SecOps deliveries"
                />
              </div>
            }
          />
          <p style={{ margin: '0 0 18px', color: 'var(--www-text-2)', maxWidth: 680 }}>
            {companyStats.chapter01.milestonesDescription}
          </p>

          <div className="yir-mosaic-wrap">
            <div className="yir-mosaic-grid">
              {mosaicItems.map((entry, idx) =>
                entry.kind === 'month' ? (
                  <div key={`mo-${entry.month}-${idx}`} className="yir-mosaic-tile yir-mosaic-tile--month">
                    {entry.month}
                  </div>
                ) : (
                  <button
                    key={entry.item.id}
                    type="button"
                    className="yir-mosaic-tile"
                    onClick={() => setSelectedMilestone(entry.item)}
                    style={
                      selectedMilestone?.id === entry.item.id
                        ? { borderColor: 'var(--mk-accent)', background: 'rgba(255, 94, 31, 0.12)' }
                        : undefined
                    }
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: 6 }}>
                      <span className="yir-mosaic-tile__code" style={{ fontSize: 9.5 }}>{entry.item.code}</span>
                      <span className="mono" style={{ fontSize: 9, color: entry.item.env === 'Prod' ? '#22c55e' : '#60a5fa', whiteSpace: 'nowrap' }}>
                        {entry.item.env}
                      </span>
                    </div>
                    <span className="yir-mosaic-tile__label">{entry.item.title}</span>
                    <span className="mono" style={{ fontSize: 10, color: 'var(--www-text-3)' }}>
                      {entry.item.storyPoints} pts
                    </span>
                  </button>
                )
              )}
            </div>

            {selectedMilestone && (
              <div
                className="yir-card"
                style={{
                  marginTop: 14,
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 12,
                  borderColor: 'var(--mk-accent)',
                }}
              >
                <div>
                  <span className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)' }}>
                    {selectedMilestone.code} · {selectedMilestone.month} 2026 · {selectedMilestone.team} · {selectedMilestone.env}
                  </span>
                  <div style={{ fontSize: 16, fontWeight: 500, color: 'var(--mk-fg-strong)', marginTop: 2 }}>
                    {selectedMilestone.title}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
                  <span className="mono" style={{ fontSize: 13 }}>
                    <strong style={{ color: 'var(--mk-fg-strong)' }}>{selectedMilestone.storyPoints}</strong> pts
                  </span>
                  <span className="mono" style={{ fontSize: 13, color: 'var(--mk-green)' }}>
                    {selectedMilestone.impact}
                  </span>
                  <button
                    type="button"
                    className="yir-pill-select"
                    onClick={() => setSelectedMilestone(null)}
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Top-10 Leaderboard with Segmented Tabs */}
        <div id="velocity-leaders" className="yir-rule-top">
          <SectionToolbar
            title={companyStats.chapter01.leaderboardTitle}
            anchorId="velocity-leaders"
            methodology="Tracks ServiceNow change success rates (Prod vs. Non-Prod), two-week sprint story point velocity vs. 2025 baseline, and highest-volume epics."
            rightSlot={
              <div className="yir-seg" role="tablist" aria-label="Delivery category">
                {(['Changes', 'Sprints', 'Epics'] as LeaderboardTab[]).map((tab) => {
                  const Icon = tab === 'Changes' ? GitCommitHorizontal : tab === 'Sprints' ? Zap : Layers;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab}
                      className={`yir-seg__btn ${activeTab === tab ? 'is-active' : ''}`}
                      onClick={() => setActiveTab(tab)}
                    >
                      <Icon size={13} />
                      <span>{tab}</span>
                    </button>
                  );
                })}
              </div>
            }
          />

          <p style={{ margin: '0 0 18px', color: 'var(--www-text-2)', maxWidth: 680 }}>
            {currentTab.description}
          </p>

          <div className="yir-lb">
            {currentTab.items.map((item) => (
              <div key={`${activeTab}-${item.rank}`} className="yir-lb__row">
                <span className="yir-lb__rank">{item.rank}</span>
                <span className="yir-lb__date">{item.date}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="yir-lb__title">{item.title}</div>
                  <span className="yir-lb__sub">{item.subtitle}</span>
                </div>
                <span className="yir-lb__delta">
                  <span>▲</span>
                  <span>{item.delta}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Clean Executive Deep Dives (No overkill spinning animations) */}
        <div id="deep-dives" className="yir-rule-top">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, marginBottom: 32 }}>
            <h2 className="yir-h2" style={{ margin: 0 }}>Change &amp; delivery deep dives</h2>
            <p style={{ margin: 0, maxWidth: 520, color: 'var(--www-text-2)' }}>
              A closer look at how Prod and Non-Prod changes moved through CAB validation, 24/7 AEST–IST shift coverage, and success rates by risk tier.
            </p>
          </div>

          {/* Deep Dive 1: Prod vs Non-Prod Change Execution */}
          <div id="scene-pitch" className="yir-deepdive yir-scene-surface">
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={changesFlow.title}
                  anchorId="scene-pitch"
                  methodology="Monthly ServiceNow change tickets (CRQs) separated by Production vs. Non-Production environments across all nbn SecOps squads."
                />
                <p style={{ color: 'rgba(255,255,255,0.86)', lineHeight: '23px', marginTop: 12 }}>
                  {changesFlow.description}
                </p>

                <div style={{ marginTop: 22 }}>
                  <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 8 }}>
                    FILTER SQUAD TRACE
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {changesFlow.teams.map((team) => (
                      <button
                        key={team}
                        type="button"
                        onClick={() => setSelectedTeam(team)}
                        className="yir-pill-select"
                        style={
                          selectedTeam === team
                            ? { background: '#ff5e1f', borderColor: '#ff5e1f', color: '#fff' }
                            : { background: 'rgba(0,0,0,0.28)', borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }
                        }
                      >
                        {team}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="yir-deepdive__pitch-bg">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
                  <span style={{ fontSize: 15, fontWeight: 500, color: '#fff' }}>{changesFlow.subtitle}</span>
                  <div style={{ display: 'flex', gap: 14, fontSize: 12 }} className="mono">
                    <span style={{ color: '#ff5e1f' }}>● Prod (97.9%)</span>
                    <span style={{ color: '#93c5fd' }}>● Non-Prod (99.2%)</span>
                  </div>
                </div>

                <svg viewBox="0 0 640 225" width="100%" height="225" style={{ overflow: 'visible' }}>
                  {[0.25, 0.5, 0.75].map((ratio) => (
                    <line
                      key={ratio}
                      x1="0"
                      y1={195 * ratio}
                      x2="640"
                      y2={195 * ratio}
                      stroke="rgba(255,255,255,0.12)"
                      strokeDasharray="3 4"
                    />
                  ))}
                  {changesFlow.stages.map((st, idx) => {
                    const x = idx * 160 + 16;
                    return (
                      <g key={st}>
                        <rect x={x} y="8" width="128" height="186" fill="rgba(255,255,255,0.035)" rx="4" />
                        <text
                          x={x + 64}
                          y="216"
                          textAnchor="middle"
                          fill="rgba(255,255,255,0.68)"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {st}
                        </text>
                      </g>
                    );
                  })}

                  <path
                    d={makeSvgPath(changesFlow.nonProdTrace, 640, 190, 280)}
                    fill="none"
                    stroke="#93c5fd"
                    strokeWidth="2.4"
                  />
                  <path
                    d={makeSvgPath(changesFlow.prodTrace, 640, 190, 280)}
                    fill="none"
                    stroke="#ff5e1f"
                    strokeWidth="2.8"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Deep Dive 2: Clean 24/7 Follow-the-Sun SecOps Coverage (No spinning globe) */}
          <div id="scene-eclipse" className="yir-deepdive yir-scene-surface">
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={followTheSun.title}
                  anchorId="scene-eclipse"
                  methodology="Aggregated ServiceNow change execution and SIEM alert handovers across Melbourne/Sydney (AEST) and Bengaluru (IST) SecOps pods."
                />
                <p style={{ color: 'rgba(255,255,255,0.84)', lineHeight: '23px', marginTop: 12 }}>
                  {followTheSun.description}
                </p>

                <div style={{ marginTop: 20, display: 'grid', gap: 10 }}>
                  {followTheSun.hubs.map((hub) => (
                    <div
                      key={hub.name}
                      style={{
                        padding: '11px 14px',
                        borderRadius: 8,
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 500, color: '#fff', fontSize: 14 }}>{hub.name}</div>
                        <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.62)' }}>{hub.window}</div>
                      </div>
                      <div className="mono" style={{ fontSize: 12, color: '#ff8a4c', textAlign: 'right', whiteSpace: 'nowrap', flexShrink: 0 }}>
                        {hub.changes} · {hub.points}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="yir-deepdive__eclipse-bg">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <span style={{ fontWeight: 500, color: '#fff' }}>{followTheSun.subtitle}</span>
                  <span className="mono" style={{ fontSize: 12, color: '#ff8a4c' }}>24h UTC Workload</span>
                </div>

                {/* Minimal UTC Bar Profile (Clean, crisp, zero overkill animation) */}
                <svg viewBox="0 0 600 180" width="100%" height="180">
                  {[25, 50, 75].map((pct) => {
                    const y = 148 - (pct / 100) * 125;
                    return (
                      <line key={pct} x1="0" y1={y} x2="600" y2={y} stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
                    );
                  })}
                  {followTheSun.utcLoad.map((val, i) => {
                    const barW = 34;
                    const x = 14 + i * 48;
                    const h = (val / 100) * 125;
                    const y = 148 - h;
                    const isPeakWindow = i <= 6;
                    return (
                      <g key={followTheSun.utcMonths[i]}>
                        <rect
                          x={x}
                          y={y}
                          width={barW}
                          height={h}
                          rx="3"
                          fill={isPeakWindow ? '#ff5e1f' : '#60a5fa'}
                          fillOpacity={0.85}
                        />
                        <text
                          x={x + barW / 2}
                          y="168"
                          textAnchor="middle"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                          fill="rgba(255,255,255,0.68)"
                        >
                          {followTheSun.utcMonths[i]}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div style={{ display: 'flex', gap: 18, marginTop: 10, fontSize: 12 }} className="mono">
                  <span style={{ color: '#ff5e1f' }}>■ AEST + IST Core Shift Overlap</span>
                  <span style={{ color: '#60a5fa' }}>■ Off-Peak Maintenance Window</span>
                </div>
              </div>
            </div>
          </div>

          {/* Deep Dive 3: Change Success Rate by Environment & Risk Tier */}
          <div id="scene-sunset" className="yir-deepdive yir-scene-surface">
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={successByTier.title}
                  anchorId="scene-sunset"
                  methodology="First-attempt change completion without rollback or incident across 3,842 ServiceNow change requests in 2026."
                />
                <p style={{ color: 'rgba(255,255,255,0.84)', lineHeight: '23px', marginTop: 12 }}>
                  {successByTier.description}
                </p>
              </div>

              <div className="yir-deepdive__sunset-bg">
                <div style={{ fontSize: 15, fontWeight: 500, color: '#fff', marginBottom: 18 }}>
                  {successByTier.subtitle}
                </div>
                <div style={{ display: 'grid', gap: 16 }}>
                  {successByTier.tiers.map((tier) => (
                    <div key={tier.label}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                        <span style={{ color: '#fff' }}>{tier.label}</span>
                        <span className="mono" style={{ color: '#ffa04d' }}>
                          {tier.successPct.toFixed(1)}% · {tier.count}
                        </span>
                      </div>
                      <div style={{ height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${tier.successPct}%`,
                            height: '100%',
                            borderRadius: 999,
                            background: 'linear-gradient(90deg, #ff5e1f, #22c55e)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
