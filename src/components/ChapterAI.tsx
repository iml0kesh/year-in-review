import { useState } from 'react';
import { Bot, Cpu } from 'lucide-react';
import { companyStats } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

export function ChapterAI() {
  const [hoverMonthIdx, setHoverMonthIdx] = useState<number>(companyStats.chapter02.trendMonths.length - 1);
  const [aiTab, setAiTab] = useState<'Models' | 'Providers'>('Models');

  const { flow, trendMonths, trendSeries, readiness, aiTabs } = companyStats.chapter02;

  return (
    <section id="ai-automation" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">02</span>
            <span>AI &amp; Bots</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter02.title}</h2>
          <p className="yir-lede">{companyStats.chapter02.lede}</p>
        </div>

        {/* Bots/Agents vs Engineers Flow Diagram */}
        <div id="agents-engineers" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 48 }}>
          <div className="yir-deepdive__split">
            <div>
              <SectionToolbar
                title={flow.title}
                anchorId="agents-engineers"
                methodology="Commit authorship and PR review telemetry tagged by IDE agent headers, GitHub App bot actors, and verified developer accounts."
              />
              <p style={{ color: 'var(--www-text-2)', lineHeight: '22px', marginTop: 12 }}>
                <strong style={{ color: 'var(--mk-accent)' }}>{flow.subtitle}.</strong> {flow.description}
              </p>

              <div style={{ display: 'flex', gap: 24, marginTop: 24 }}>
                <div>
                  <div className="mono" style={{ fontSize: 28, color: 'var(--mk-fg-strong)' }}>
                    {flow.automatedGrowth}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--www-text-3)' }}>AI &amp; Bot commit volume</div>
                </div>
                <div>
                  <div className="mono" style={{ fontSize: 28, color: 'var(--mk-fg-strong)' }}>
                    {flow.humanGrowth}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--www-text-3)' }}>Human-authored PRs</div>
                </div>
              </div>
            </div>

            {/* Iconic Code Window -> Dotted Paths -> Alternating Bot/Human Silhouettes */}
            <div className="yir-card" style={{ padding: '24px 20px', overflow: 'hidden' }}>
              <svg viewBox="0 0 600 280" width="100%" height="260">
                {/* Code Window Node */}
                <rect x="24" y="54" width="136" height="124" rx="8" fill="var(--mk-surface)" stroke="var(--mk-line)" />
                <line x1="24" y1="74" x2="160" y2="74" stroke="var(--mk-line)" />
                <circle cx="38" cy="64" r="3.5" fill="#ef4444" />
                <circle cx="50" cy="64" r="3.5" fill="#eab308" />
                <circle cx="62" cy="64" r="3.5" fill="#22c55e" />
                {[0, 1, 2, 3, 4, 5, 6].map((line) => (
                  <rect
                    key={line}
                    x="36"
                    y={86 + line * 12}
                    width={60 + ((line * 29) % 50)}
                    height="5"
                    rx="2"
                    fill="var(--www-text-3)"
                    fillOpacity="0.28"
                  />
                ))}

                {/* Dotted flow lines fanning out to 10 recipients */}
                {Array.from({ length: 10 }).map((_, idx) => {
                  const yEnd = 22 + idx * 26;
                  const yStart = 96 + idx * 4.5;
                  const isBot = idx % 2 === 0 || idx === 3 || idx === 7;
                  return (
                    <g key={idx}>
                      <path
                        d={`M 164 ${yStart} C 300 ${yStart}, 340 ${yEnd}, 530 ${yEnd}`}
                        fill="none"
                        stroke={isBot ? '#ff5e1f' : 'var(--www-text-3)'}
                        strokeOpacity={isBot ? 0.65 : 0.25}
                        strokeWidth="1.6"
                        strokeDasharray="2 5"
                      />
                      <circle
                        cx="552"
                        cy={yEnd}
                        r="9"
                        fill={isBot ? 'rgba(255,94,31,0.16)' : 'var(--mk-surface)'}
                        stroke={isBot ? '#ff5e1f' : 'var(--mk-line)'}
                      />
                      <text
                        x="552"
                        y={yEnd + 3}
                        textAnchor="middle"
                        fontSize="9"
                        fontFamily="JetBrains Mono, monospace"
                        fill={isBot ? '#ff5e1f' : 'var(--www-text-2)'}
                      >
                        {isBot ? 'AI' : 'EN'}
                      </text>
                    </g>
                  );
                })}

                {/* Counters underneath code window */}
                <text x="24" y="218" fill="var(--mk-fg-strong)" fontSize="26" fontFamily="JetBrains Mono, monospace">
                  {flow.agentCommits.toLocaleString()}
                </text>
                <rect x="24" y="232" width="8" height="8" rx="2" fill="#ff5e1f" />
                <text x="38" y="240" fill="var(--www-text-2)" fontSize="11">
                  agents &amp; bots
                </text>

                <text x="148" y="218" fill="var(--mk-fg-strong)" fontSize="26" fontFamily="JetBrains Mono, monospace">
                  {flow.humanCommits.toLocaleString()}
                </text>
                <rect x="148" y="232" width="8" height="8" rx="2" fill="#7c3a1e" />
                <text x="162" y="240" fill="var(--www-text-2)" fontSize="11">
                  engineers
                </text>
              </svg>
            </div>
          </div>

          {/* Monthly Trend Area Chart */}
          <div className="yir-card" style={{ marginTop: 28 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              <span style={{ fontWeight: 500, color: 'var(--mk-fg-strong)' }}>
                {companyStats.chapter02.trendTitle}
              </span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 12 }} className="mono">
                {trendSeries.map((s) => (
                  <span key={s.name} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 8, height: 8, borderRadius: 2, background: s.color }} />
                    {s.name}: <strong>{s.data[hoverMonthIdx]}%</strong>
                  </span>
                ))}
                <span style={{ color: 'var(--mk-accent)' }}>({trendMonths[hoverMonthIdx]})</span>
              </div>
            </div>

            <svg viewBox="0 0 700 180" width="100%" height="180" style={{ overflow: 'visible' }}>
              {[20, 40, 60].map((val) => {
                const y = 150 - (val / 70) * 130;
                return (
                  <g key={val}>
                    <line x1="28" y1={y} x2="690" y2={y} stroke="var(--yir-rule)" />
                    <text x="0" y={y + 4} fontSize="10" fill="var(--www-text-3)" fontFamily="JetBrains Mono, monospace">
                      {val}%
                    </text>
                  </g>
                );
              })}

              {trendSeries.map((series) => {
                const points = series.data
                  .map((v, i) => {
                    const x = 36 + (i / (trendMonths.length - 1)) * 644;
                    const y = 150 - (v / 70) * 130;
                    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <path
                    key={series.name}
                    d={points}
                    fill="none"
                    stroke={series.color}
                    strokeWidth="2.4"
                  />
                );
              })}

              {trendMonths.map((mo, i) => {
                const x = 36 + (i / (trendMonths.length - 1)) * 644;
                return (
                  <g key={mo} onMouseEnter={() => setHoverMonthIdx(i)} style={{ cursor: 'pointer' }}>
                    <rect x={x - 24} y="10" width="48" height="150" fill="transparent" />
                    {hoverMonthIdx === i && (
                      <line x1={x} y1="15" x2={x} y2="150" stroke="var(--mk-accent)" strokeDasharray="3 3" />
                    )}
                    <text
                      x={x}
                      y="172"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fill={hoverMonthIdx === i ? 'var(--mk-accent)' : 'var(--www-text-3)'}
                    >
                      {mo}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* 6-Card Repo AI Readiness Sparkline Grid */}
        <div id="repo-readiness" className="yir-rule-top">
          <SectionToolbar
            title={companyStats.chapter02.readinessTitle}
            anchorId="repo-readiness"
            methodology="Nightly repository scan across 142 active production services checking for AGENTS.md instructions, MCP tool manifests, and automated eval suites."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 16,
              marginTop: 18,
            }}
          >
            {readiness.map((card) => {
              const path = card.series
                .map((v, i) => {
                  const x = (i / (card.series.length - 1)) * 220;
                  const y = 52 - (v / 100) * 44;
                  return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(' ');
              return (
                <div key={card.id} className="yir-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                    <span style={{ fontSize: 14, color: 'var(--www-text-2)' }}>{card.label}</span>
                    <span className="mono" style={{ fontSize: 22, color: 'var(--mk-fg-strong)' }}>
                      {card.value}
                    </span>
                  </div>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--www-text-3)', marginBottom: 12 }}>
                    {card.previous}
                  </div>
                  <svg viewBox="0 0 220 56" width="100%" height="56">
                    <path d={`${path} L220,56 L0,56 Z`} fill="rgba(255, 94, 31, 0.14)" />
                    <path d={path} fill="none" stroke="#ff5e1f" strokeWidth="2" />
                  </svg>
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Gateway Top-10 Models / Providers */}
        <div id="ai-models" className="yir-rule-top">
          <SectionToolbar
            title={companyStats.chapter02.aiGatewayTitle}
            anchorId="ai-models"
            methodology="Share of successful LLM API calls routed through our internal AI Gateway across developer IDEs, CI pipelines, and product features."
            rightSlot={
              <div className="yir-seg">
                {(['Models', 'Providers'] as const).map((tab) => {
                  const Icon = tab === 'Models' ? Cpu : Bot;
                  return (
                    <button
                      key={tab}
                      type="button"
                      className={`yir-seg__btn ${aiTab === tab ? 'is-active' : ''}`}
                      onClick={() => setAiTab(tab)}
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
            {aiTabs[aiTab].map((item) => (
              <div key={`${aiTab}-${item.rank}`} className="yir-lb__row">
                <span className="yir-lb__rank">{item.rank}</span>
                <span className="yir-lb__date">{item.date}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="yir-lb__title">{item.title}</div>
                  <span className="yir-lb__sub">{item.subtitle}</span>
                </div>
                <span className="yir-lb__delta yir-lb__delta--orange">{item.delta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
