import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { companyStats } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

export function ChapterSecurity() {
  const { passkeyTrend, yearlyVulns, dailyHeatmapNote, mitigatedRows } = companyStats.chapter05;
  const [maxYearIdx, setMaxYearIdx] = useState(yearlyVulns.length - 1);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setMaxYearIdx((prev) => {
        if (prev >= yearlyVulns.length - 1) {
          setPlaying(false);
          return yearlyVulns.length - 1;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(timer);
  }, [playing, yearlyVulns.length]);

  const maxBarTotal = Math.max(
    ...yearlyVulns.map((y) => y.critical + y.high + y.medium + y.low + y.info)
  );

  // Deterministic 11 months x 28 days heatmap grid
  const heatmapCells = Array.from({ length: 11 * 28 }, (_, i) => {
    const intensity = ((i * 37 + 13) % 100) / 100;
    const isPatchDay = i % 14 === 3 || i % 29 === 7;
    return isPatchDay ? 0.92 : intensity * 0.55;
  });

  return (
    <section id="security" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">05</span>
            <span>Security</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter05.title}</h2>
          <p className="yir-lede">{companyStats.chapter05.lede}</p>
        </div>

        {/* Passkey & MFA Adoption */}
        <div id="passkey-adoption" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 48 }}>
          <SectionToolbar
            title={passkeyTrend.title}
            anchorId="passkey-adoption"
            methodology="Share of employee & enterprise customer logins verified via FIDO2 passkeys or hardware security keys between Jan and Nov 2026."
          />
          <p style={{ color: 'var(--www-text-2)', margin: '4px 0 18px', maxWidth: 660 }}>
            Adoption rose from <strong style={{ color: 'var(--mk-fg-strong)' }}>{passkeyTrend.startPct}%</strong> in January to{' '}
            <strong style={{ color: 'var(--mk-accent)' }}>{passkeyTrend.endPct}%</strong> by November 30, cutting phishing-susceptible sessions by over half.
          </p>

          <div className="yir-card">
            <svg viewBox="0 0 700 170" width="100%" height="170">
              {[25, 50, 75].map((pct) => {
                const y = 140 - (pct / 100) * 120;
                return (
                  <g key={pct}>
                    <line x1="34" y1={y} x2="688" y2={y} stroke="var(--yir-rule)" />
                    <text x="0" y={y + 4} fontSize="10" fill="var(--www-text-3)" fontFamily="JetBrains Mono, monospace">
                      {pct}%
                    </text>
                  </g>
                );
              })}
              {(() => {
                const path = passkeyTrend.series
                  .map((v, i) => {
                    const x = 40 + (i / (passkeyTrend.months.length - 1)) * 640;
                    const y = 140 - (v / 100) * 120;
                    return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ');
                return (
                  <>
                    <path d={`${path} L680,140 L40,140 Z`} fill="rgba(255, 94, 31, 0.16)" />
                    <path d={path} fill="none" stroke="#ff5e1f" strokeWidth="2.5" />
                  </>
                );
              })()}
              {passkeyTrend.months.map((m, i) => {
                const x = 40 + (i / (passkeyTrend.months.length - 1)) * 640;
                return (
                  <text key={m} x={x} y="162" textAnchor="middle" fontSize="10" fill="var(--www-text-3)" fontFamily="JetBrains Mono, monospace">
                    {m}
                  </text>
                );
              })}
            </svg>
          </div>
        </div>

        {/* Stacked Annual Vulnerabilities Bar Chart + Interactive Play Scrubber */}
        <div id="cve-yearly" className="yir-rule-top">
          <SectionToolbar
            title="Vulnerabilities detected & patched by severity"
            anchorId="cve-yearly"
            methodology="Annual count of dependency & container advisories detected by SAST/SCA scanners across internal repositories, grouped by CVSS severity."
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, margin: '10px 0 18px', fontSize: 12 }} className="mono">
            {[
              { label: 'Critical', color: '#ef4444' },
              { label: 'High', color: '#f97316' },
              { label: 'Medium', color: '#eab308' },
              { label: 'Low', color: '#fde047' },
              { label: 'Info', color: '#22c55e' },
            ].map((item) => (
              <span key={item.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 8, height: 8, borderRadius: 2, background: item.color }} />
                {item.label}
              </span>
            ))}
          </div>

          <div className="yir-card">
            <svg viewBox="0 0 700 220" width="100%" height="220">
              {[0, 0.5, 1].map((r) => {
                const y = 185 - r * 160;
                return (
                  <g key={r}>
                    <line x1="36" y1={y} x2="680" y2={y} stroke="var(--yir-rule)" />
                    <text x="0" y={y + 4} fontSize="10" fill="var(--www-text-3)" fontFamily="JetBrains Mono, monospace">
                      {Math.round(maxBarTotal * r)}
                    </text>
                  </g>
                );
              })}

              {yearlyVulns.map((row, idx) => {
                const barW = 46;
                const x = 66 + idx * 78;
                const visible = idx <= maxYearIdx;
                const segments = [
                  { val: row.critical, color: '#ef4444' },
                  { val: row.high, color: '#f97316' },
                  { val: row.medium, color: '#eab308' },
                  { val: row.low, color: '#fde047' },
                  { val: row.info, color: '#22c55e' },
                ];
                let cursorY = 185;
                return (
                  <g key={row.year} opacity={visible ? 1 : 0.18}>
                    {segments.map((seg, sIdx) => {
                      const h = (seg.val / maxBarTotal) * 160;
                      cursorY -= h;
                      return (
                        <rect
                          key={sIdx}
                          x={x}
                          y={cursorY}
                          width={barW}
                          height={Math.max(1, h)}
                          fill={seg.color}
                        />
                      );
                    })}
                    <text
                      x={x + barW / 2}
                      y="206"
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fill={idx === maxYearIdx ? 'var(--mk-accent)' : 'var(--www-text-3)'}
                    >
                      {row.year}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Scrubber Pill */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: 14,
                padding: '6px 14px',
                borderRadius: 999,
                border: '1px solid var(--mk-line)',
                background: 'var(--mk-surface)',
              }}
            >
              <button
                type="button"
                className="yir-theme-btn"
                onClick={() => {
                  if (maxYearIdx >= yearlyVulns.length - 1) setMaxYearIdx(0);
                  setPlaying((p) => !p);
                }}
                aria-label="Play year progression"
              >
                {playing ? <Pause size={13} /> : <Play size={13} />}
              </button>
              <input
                type="range"
                min={0}
                max={yearlyVulns.length - 1}
                value={maxYearIdx}
                onChange={(e) => {
                  setPlaying(false);
                  setMaxYearIdx(Number(e.target.value));
                }}
                className="yir-slider"
                style={{ flex: 1 }}
              />
              <span className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)' }}>
                Through {yearlyVulns[maxYearIdx].year}
              </span>
            </div>
          </div>

          {/* Daily Patch Heatmap */}
          <div style={{ marginTop: 32 }}>
            <h4 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 400, color: 'var(--mk-fg-strong)' }}>
              Automated dependency patches each day
            </h4>
            <p style={{ margin: '0 0 14px', fontSize: 13, color: 'var(--www-text-2)' }}>{dailyHeatmapNote}</p>
            <div className="yir-card" style={{ overflowX: 'auto' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(44, minmax(10px, 1fr))',
                  gap: 3,
                  minWidth: 520,
                }}
              >
                {heatmapCells.map((v, i) => (
                  <div
                    key={i}
                    style={{
                      aspectRatio: '1 / 1',
                      borderRadius: 2,
                      background: `rgba(255, 94, 31, ${Math.max(0.08, v)})`,
                    }}
                  />
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }} className="mono">
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((m) => (
                  <span key={m} style={{ fontSize: 11, color: 'var(--www-text-3)' }}>{m}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Small-Multiple Mitigated Exposures Sparklines */}
        <div id="cve-mitigations" className="yir-rule-top">
          <SectionToolbar
            title="Blocked exploit attempts by rule"
            anchorId="cve-mitigations"
            methodology="Each row shows blocked requests per week on our edge WAF & API Gateway, scaled to each signature's own peak."
          />

          <div className="yir-card" style={{ marginTop: 18, display: 'grid', gap: 14 }}>
            {mitigatedRows.map((row) => {
              const maxVal = Math.max(...row.series, 1);
              const path = row.series
                .map((v, i) => {
                  const x = (i / (row.series.length - 1)) * 300;
                  const y = 34 - (v / maxVal) * 28;
                  return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                })
                .join(' ');
              const peakIdx = row.series.indexOf(maxVal);
              const px = (peakIdx / (row.series.length - 1)) * 300;
              const py = 34 - (maxVal / maxVal) * 28;

              return (
                <div
                  key={row.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(180px, 1fr) minmax(180px, 320px)',
                    alignItems: 'center',
                    gap: 16,
                    paddingBottom: 12,
                    borderBottom: '1px dashed var(--yir-rule-dashed)',
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--mk-fg-strong)' }}>{row.name}</div>
                    <div className="mono" style={{ fontSize: 11, color: 'var(--www-text-3)' }}>{row.cve}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <svg viewBox="0 0 300 40" width="100%" height="38">
                      <line x1="0" y1="34" x2="300" y2="34" stroke="var(--yir-rule)" />
                      <path d={path} fill="none" stroke="#ff5e1f" strokeWidth="2" />
                      <circle cx={px} cy={py} r="3.5" fill="#111" stroke="#ff5e1f" strokeWidth="2" />
                    </svg>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--mk-accent)', minWidth: 42, textAlign: 'right' }}>
                      {row.peakValue}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
