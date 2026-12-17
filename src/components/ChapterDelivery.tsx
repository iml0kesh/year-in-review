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
  const { followTheSun } = companyStats.chapter01;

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

        {/* Monthly Story Points Bar Chart (Clean, Readable, Interactive) */}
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

          <div className="yir-lb" style={{ marginTop: 18 }}>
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

        {/* 24/7 Operations Coverage */}
        <div id="deep-dives" className="yir-rule-top">
          <div id="scene-eclipse" className="yir-deepdive yir-scene-surface" style={{ borderTop: 0, paddingTop: 0 }}>
            <div className="yir-deepdive__split">
              <div>
                <SectionToolbar
                  title={followTheSun.title}
                  methodology="Continuous delivery and incident coverage across Melbourne/Sydney (AEST) and Bengaluru (IST)."
                />
                <p style={{ color: 'var(--www-text-2)', lineHeight: '22px', marginTop: 10 }}>
                  {followTheSun.description}
                </p>

                <div style={{ marginTop: 18, display: 'grid', gap: 10 }}>
                  {followTheSun.hubs.map((hub) => (
                    <div
                      key={hub.name}
                      style={{
                        padding: '11px 14px',
                        borderRadius: 8,
                        background: 'var(--mk-card-elevated)',
                        border: '1px solid var(--yir-rule)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 10,
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 500, color: 'var(--mk-fg-strong)', fontSize: 14 }}>{hub.name}</div>
                        <div className="mono" style={{ fontSize: 11, color: 'var(--www-text-3)' }}>{hub.window}</div>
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
                  <span style={{ fontWeight: 500, color: '#fff' }}>24h UTC Operations Load</span>
                  <span className="mono" style={{ fontSize: 12, color: '#ff8a4c' }}>AEST + IST Handover</span>
                </div>

                <div className="yir-vbars" style={{ height: 170 }}>
                  {followTheSun.utcLoad.map((val, i) => (
                    <div key={followTheSun.utcLabels[i]} className="yir-vbar-col">
                      <span className="yir-vbar-val mono" style={{ color: 'rgba(255,255,255,0.72)' }}>{val}%</span>
                      <div className="yir-vbar-track" style={{ background: 'rgba(255,255,255,0.06)' }}>
                        <div
                          className="yir-vbar-fill"
                          style={{
                            height: `${val}%`,
                            background: i <= 6 ? '#ff5e1f' : '#60a5fa',
                          }}
                        />
                      </div>
                      <span className="yir-vbar-lbl mono" style={{ color: 'rgba(255,255,255,0.68)' }}>
                        {followTheSun.utcLabels[i]}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 18, marginTop: 14, fontSize: 11.5 }} className="mono">
                  <span style={{ color: '#ff5e1f' }}>■ Core AEST + IST Window</span>
                  <span style={{ color: '#60a5fa' }}>■ Off-Peak Maintenance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
