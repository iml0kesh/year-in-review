import { useMemo, useState } from 'react';
import { Search, Layers, Zap, Rocket } from 'lucide-react';
import { companyStats, type MilestoneTile } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

type LeaderboardTab = 'Epics' | 'Sprints' | 'Releases';

export function ChapterDelivery() {
  const [search, setSearch] = useState('');
  const [selectedMilestone, setSelectedMilestone] = useState<MilestoneTile | null>(null);
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('Epics');
  const [selectedTeam, setSelectedTeam] = useState('All Squads');
  const [utcIndex, setUtcIndex] = useState(14);

  const filteredMilestones = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return companyStats.chapter01.milestones;
    return companyStats.chapter01.milestones.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.team.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.month.toLowerCase().includes(q)
    );
  }, [search]);

  // Group milestones by month to inject month tiles like Cloudflare Radar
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
  const { migration, hackathon, peakRollout } = companyStats.chapter01.deepDives;

  // Offset traces slightly by selectedTeam for interactive feedback
  const teamMultiplier = useMemo(() => {
    const idx = migration.teams.indexOf(selectedTeam);
    return idx <= 0 ? 1 : 0.78 + (idx % 4) * 0.11;
  }, [selectedTeam, migration.teams]);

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
            <span>Delivery</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter01.title}</h2>
          <p className="yir-lede">{companyStats.chapter01.lede}</p>
        </div>

        {/* Shipped Milestones Mosaic */}
        <div id="milestones" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 48 }}>
          <SectionToolbar
            title={companyStats.chapter01.milestonesTitle}
            anchorId="milestones"
            methodology="Aggregated from completed Jira/Linear epics marked Done between Jan 1 and Nov 30, 2026, weighted by finalized story points."
            rightSlot={
              <div className="yir-search-input">
                <Search size={14} color="var(--www-text-3)" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by squad, ticket, or month..."
                  aria-label="Filter shipped milestones"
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
                    <span className="yir-mosaic-tile__code">{entry.item.code}</span>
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
                    {selectedMilestone.code} · {selectedMilestone.month} 2026 · {selectedMilestone.team}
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
            methodology="Compares story points closed per epic, two-week sprint deltas against the prior year's 460 pt rolling average, and 72-hour post-launch adoption spikes."
            rightSlot={
              <div className="yir-seg" role="tablist" aria-label="Velocity category">
                {(['Epics', 'Sprints', 'Releases'] as LeaderboardTab[]).map((tab) => {
                  const Icon = tab === 'Epics' ? Layers : tab === 'Sprints' ? Zap : Rocket;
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

          <p style={{ margin: '0 0 18px', color: 'var(--www-text-2)', maxWidth: 660 }}>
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

        {/* Delivery Deep Dives */}
        <div id="deep-dives" className="yir-rule-top">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 16, marginBottom: 32 }}>
            <h2 className="yir-h2" style={{ margin: 0 }}>Delivery deep dives</h2>
            <p style={{ margin: 0, maxWidth: 520, color: 'var(--www-text-2)' }}>
              Three engineering moments stood out above the rest — a zero-downtime monolith split, a 24-hour global ship-a-thon, and our v4.0 peak traffic launch.
            </p>
          </div>

          {/* Deep Dive 1: Pitch Green Scene */}
          <div id="scene-pitch" className="yir-deepdive yir-scene-surface">
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={migration.title}
                  anchorId="scene-pitch"
                  methodology="Tracks daily deployment throughput and sprint story-point burn across Platform vs. Product squads during the 14-week Q3 migration."
                />
                <p style={{ color: 'rgba(255,255,255,0.85)', lineHeight: '23px', marginTop: 12 }}>
                  {migration.description}
                </p>

                <div style={{ marginTop: 22 }}>
                  <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginBottom: 8 }}>
                    FILTER SQUAD TRACE
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {migration.teams.map((team) => (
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
                  <span style={{ fontSize: 15, fontWeight: 500, color: '#fff' }}>{migration.subtitle}</span>
                  <div style={{ display: 'flex', gap: 14, fontSize: 12 }} className="mono">
                    <span style={{ color: '#ff5e1f' }}>● Platform</span>
                    <span style={{ color: '#93c5fd' }}>● Product</span>
                  </div>
                </div>

                <svg viewBox="0 0 640 230" width="100%" height="230" style={{ overflow: 'visible' }}>
                  {[0.25, 0.5, 0.75].map((ratio) => (
                    <line
                      key={ratio}
                      x1="0"
                      y1={200 * ratio}
                      x2="640"
                      y2={200 * ratio}
                      stroke="rgba(255,255,255,0.12)"
                      strokeDasharray="3 4"
                    />
                  ))}
                  {/* Stage bands */}
                  {migration.stages.map((st, idx) => {
                    const x = idx * 160 + 20;
                    return (
                      <g key={st}>
                        <rect x={x} y="8" width="110" height="190" fill="rgba(255,255,255,0.035)" rx="4" />
                        <text
                          x={x + 55}
                          y="222"
                          textAnchor="middle"
                          fill="rgba(255,255,255,0.65)"
                          fontSize="10"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {st}
                        </text>
                      </g>
                    );
                  })}

                  <path
                    d={makeSvgPath(migration.productTrace, 640, 195, 100)}
                    fill="none"
                    stroke="#93c5fd"
                    strokeWidth="2.4"
                  />
                  <path
                    d={makeSvgPath(migration.platformTrace, 640, 195, 100)}
                    fill="none"
                    stroke="#ff5e1f"
                    strokeWidth="2.8"
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Deep Dive 2: Midnight Navy / Globe Scene */}
          <div id="scene-eclipse" className="yir-deepdive yir-scene-surface">
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={hackathon.title}
                  anchorId="scene-eclipse"
                  methodology="Commit timestamps and PR merge events sampled across our three engineering hubs during the August 14 continuous 24-hour relay."
                />
                <p style={{ color: 'rgba(255,255,255,0.84)', lineHeight: '23px', marginTop: 12 }}>
                  {hackathon.description}
                </p>

                <div style={{ marginTop: 20, display: 'grid', gap: 10 }}>
                  {hackathon.hubs.map((hub) => (
                    <div
                      key={hub.name}
                      style={{
                        padding: '10px 14px',
                        borderRadius: 8,
                        background: 'rgba(255,255,255,0.06)',
                        border: '1px solid rgba(255,255,255,0.12)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 500, color: '#fff', fontSize: 14 }}>{hub.name}</div>
                        <div className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)' }}>{hub.utc}</div>
                      </div>
                      <div className="mono" style={{ fontSize: 12, color: '#ff8a4c' }}>
                        {hub.prs} PRs · {hub.points} pts
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="yir-deepdive__eclipse-bg">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                  <span style={{ fontWeight: 500, color: '#fff' }}>{hackathon.subtitle}</span>
                  <div className="mono" style={{ fontSize: 13, color: '#ff5e1f' }}>
                    UTC {String(utcIndex).padStart(2, '0')}:00
                  </div>
                </div>

                {/* Stylized Shaded Globe + Relay Arc */}
                <div style={{ display: 'flex', justifyContent: 'center', margin: '8px 0 18px' }}>
                  <svg viewBox="0 0 260 180" width="260" height="170">
                    <defs>
                      <radialGradient id="globeGrad" cx="38%" cy="35%" r="65%">
                        <stop offset="0%" stopColor="#1e40af" />
                        <stop offset="65%" stopColor="#0f2557" />
                        <stop offset="100%" stopColor="#050d21" />
                      </radialGradient>
                    </defs>
                    <circle cx="130" cy="90" r="78" fill="url(#globeGrad)" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                    <ellipse cx="130" cy="90" rx="78" ry="26" fill="none" stroke="rgba(255,255,255,0.12)" />
                    <ellipse cx="130" cy="90" rx="34" ry="78" fill="none" stroke="rgba(255,255,255,0.12)" />
                    <path
                      d="M174 108 Q132 34 78 82"
                      fill="none"
                      stroke="#ff5e1f"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="174" cy="108" r="5" fill="#ff5e1f" />
                    <circle cx="132" cy="54" r="5" fill="#ffa04d" />
                    <circle cx="78" cy="82" r="5" fill="#ff5e1f" />
                    <text x="174" y="124" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="JetBrains Mono, monospace">BLR</text>
                    <text x="132" y="44" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="JetBrains Mono, monospace">LDN</text>
                    <text x="78" y="99" textAnchor="middle" fill="#fff" fontSize="9" fontFamily="JetBrains Mono, monospace">SFO</text>
                  </svg>
                </div>

                {/* UTC Scrub Curve */}
                <svg viewBox="0 0 600 130" width="100%" height="130">
                  <line x1="0" y1="105" x2="600" y2="105" stroke="rgba(255,255,255,0.15)" />
                  <path
                    d={hackathon.utcCurve
                      .map((v, i) => {
                        const x = (i / (hackathon.utcCurve.length - 1)) * 600;
                        const y = 105 - (v / 100) * 90;
                        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="#ff5e1f"
                    strokeWidth="2.5"
                  />
                  {(() => {
                    const idx = Math.min(utcIndex, hackathon.utcCurve.length - 1);
                    const cx = (idx / (hackathon.utcCurve.length - 1)) * 600;
                    const cy = 105 - (hackathon.utcCurve[idx] / 100) * 90;
                    return (
                      <g>
                        <line x1={cx} y1="10" x2={cx} y2="105" stroke="rgba(255,94,31,0.5)" strokeDasharray="3 3" />
                        <circle cx={cx} cy={cy} r="5" fill="#ff5e1f" stroke="#fff" strokeWidth="1.5" />
                      </g>
                    );
                  })()}
                </svg>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
                  <span className="mono" style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>SCRUB UTC HOUR</span>
                  <input
                    type="range"
                    min={0}
                    max={hackathon.utcCurve.length - 1}
                    value={utcIndex}
                    onChange={(e) => setUtcIndex(Number(e.target.value))}
                    className="yir-slider"
                    style={{ flex: 1 }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Deep Dive 3: Sunset Gradient Rollout */}
          <div id="scene-sunset" className="yir-deepdive yir-scene-surface">
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={peakRollout.title}
                  anchorId="scene-sunset"
                  methodology="Peak requests-per-second multiplier recorded over the first 24 hours of regional canary activation on November 19."
                />
                <p style={{ color: 'rgba(255,255,255,0.84)', lineHeight: '23px', marginTop: 12 }}>
                  {peakRollout.description}
                </p>
              </div>

              <div className="yir-deepdive__sunset-bg">
                <div style={{ fontSize: 15, fontWeight: 500, color: '#fff', marginBottom: 18 }}>
                  {peakRollout.subtitle}
                </div>
                <div style={{ display: 'grid', gap: 14 }}>
                  {peakRollout.regions.map((reg) => {
                    const pct = (reg.multiplier / 5.5) * 100;
                    return (
                      <div key={reg.region}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                          <span style={{ color: '#fff' }}>{reg.region}</span>
                          <span className="mono" style={{ color: '#ffa04d' }}>
                            {reg.multiplier.toFixed(1)}× RPS · {reg.storyPoints} pts
                          </span>
                        </div>
                        <div style={{ height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${pct}%`,
                              height: '100%',
                              borderRadius: 999,
                              background: 'linear-gradient(90deg, #ff5e1f, #ec60a3)',
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
