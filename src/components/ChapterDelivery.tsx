import { useState } from 'react';
import { Layers, Users, Zap } from 'lucide-react';
import { companyStats } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

type LeaderboardTab = 'Sprints' | 'Epics' | 'Squads';

export function ChapterDelivery() {
  const [activeTab, setActiveTab] = useState<LeaderboardTab>('Sprints');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const monthly = companyStats.monthly;
  const maxPoints = Math.max(...monthly.map((m) => m.points));
  const { collaboration } = companyStats.chapter01;

  return (
    <section id="delivery" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">01</span>
            <span>Story Points</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter01.title}</h2>
          <p className="yir-lede">{companyStats.chapter01.lede}</p>
        </div>

        {/* Monthly Story Points Bar Chart */}
        <div id="sprint-velocity" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 44 }}>
          <SectionToolbar
            title="Monthly story points closed"
            methodology="Completed Jira story points across 26 two-week sprints from January through November 2026."
            rightSlot={
              <span className="mono" style={{ fontSize: 13, color: 'var(--mk-accent)' }}>
                {hoveredMonth !== null
                  ? `${monthly[hoveredMonth].month}: ${monthly[hoveredMonth].points.toLocaleString()} pts`
                  : 'Total: 11,480 pts'}
              </span>
            }
          />
          <p className="yir-sec-intro">
            2026 saw steady sprint execution across every quarter as our squads scaled delivery without sacrificing quality. The monthly breakdown below tracks completed story points from January through November.
          </p>

          <div className="yir-card" style={{ padding: '24px 24px 18px' }}>
            <div className="yir-vbars">
              {monthly.map((m, idx) => {
                const heightPct = (m.points / maxPoints) * 100;
                const isHovered = hoveredMonth === idx;
                return (
                  <div
                    key={m.month}
                    className="yir-vbar-col"
                    onMouseEnter={() => setHoveredMonth(idx)}
                    onMouseLeave={() => setHoveredMonth(null)}
                  >
                    <span className="yir-vbar-val mono">{m.points}</span>
                    <div className="yir-vbar-track">
                      <div
                        className="yir-vbar-fill"
                        style={{
                          height: `${heightPct}%`,
                          background: isHovered
                            ? 'linear-gradient(180deg, #ffa04d, #ff5e1f)'
                            : idx >= 6
                              ? '#ff5e1f'
                              : 'rgba(255, 94, 31, 0.72)',
                        }}
                      />
                    </div>
                    <span className="yir-vbar-lbl mono">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Sprints / Epics / Squads */}
        <div id="velocity-leaders" className="yir-rule-top">
          <SectionToolbar
            title={companyStats.chapter01.leaderboardTitle}
            methodology="Sprint rankings compare story points closed against the 2025 rolling baseline (365 pts/sprint)."
            rightSlot={
              <div className="yir-seg" role="tablist" aria-label="Delivery category">
                {(['Sprints', 'Epics', 'Squads'] as LeaderboardTab[]).map((tab) => {
                  const Icon = tab === 'Sprints' ? Zap : tab === 'Epics' ? Layers : Users;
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
          <p className="yir-sec-intro">
            Across 26 two-week sprints, several high-impact initiatives pushed velocity well above our 2025 baseline. Switch between Sprints, Epics, and Squads below to see where our teams closed the most work.
          </p>

          <div className="yir-lb">
            {companyStats.chapter01.leaderboardTabs[activeTab].map((item) => (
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

        {/* Clean Onshore & Offshore Alignment Note (No UTC chart) */}
        <div id="deep-dives" className="yir-rule-top">
          <SectionToolbar
            title={collaboration.title}
            methodology="Delivery coordination across onshore leads and offshore engineering pods throughout 2026."
          />
          <p className="yir-sec-intro">{collaboration.description}</p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 16,
            }}
          >
            {collaboration.highlights.map((item) => (
              <div key={item.label} className="yir-card">
                <div className="mono" style={{ fontSize: 11, color: 'var(--mk-accent)', marginBottom: 6, textTransform: 'uppercase' }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 20, fontWeight: 500, color: 'var(--mk-fg-strong)' }}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
