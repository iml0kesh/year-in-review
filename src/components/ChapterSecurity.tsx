import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { companyStats } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

export function ChapterSecurity() {
  const { yearlyVulns, mitigatedRows } = companyStats.chapter05;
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
    ...yearlyVulns.map((y) => y.critical + y.high + y.medium + y.low)
  );
  const maxFamilyCount = Math.max(...mitigatedRows.map((r) => r.count), 1);

  return (
    <section id="security" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">05</span>
            <span>Patching &amp; CVEs</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter05.title}</h2>
          <p className="yir-lede">{companyStats.chapter05.lede}</p>
        </div>

        {/* Stacked Annual VITs & CVEs Bar Chart + Scrubber */}
        <div id="cve-yearly" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 44 }}>
          <SectionToolbar
            title="VITs &amp; CVEs closed by year"
            methodology="Annual count of Vulnerable Items (VITs) and CVE advisories remediated across Production and Non-Production estates."
          />
          <p className="yir-sec-intro">
            Remediation volume grew again in 2026 as faster scanner-to-ticket routing and structured patch windows cleared vulnerabilities across every severity tier.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, margin: '8px 0 18px', fontSize: 12 }} className="mono">
            {[
              { label: 'Critical', color: '#ef4444' },
              { label: 'High', color: '#f97316' },
              { label: 'Medium', color: '#eab308' },
              { label: 'Low', color: '#22c55e' },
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
                    <line x1="42" y1={y} x2="680" y2={y} stroke="var(--yir-rule)" />
                    <text x="0" y={y + 4} fontSize="10" fill="var(--www-text-3)" fontFamily="JetBrains Mono, monospace">
                      {Math.round(maxBarTotal * r).toLocaleString()}
                    </text>
                  </g>
                );
              })}

              {yearlyVulns.map((row, idx) => {
                const barW = 54;
                const x = 74 + idx * 88;
                const visible = idx <= maxYearIdx;
                const segments = [
                  { val: row.critical, color: '#ef4444' },
                  { val: row.high, color: '#f97316' },
                  { val: row.medium, color: '#eab308' },
                  { val: row.low, color: '#22c55e' },
                ];
                let cursorY = 185;
                return (
                  <g key={row.year} opacity={visible ? 1 : 0.18} style={{ transition: 'opacity 0.35s ease' }}>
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
        </div>

        {/* Top Remediated CVE Families (Clean Horizontal Bar Chart) */}
        <div id="cve-mitigations" className="yir-rule-top">
          <SectionToolbar
            title="Top remediated VIT &amp; CVE families"
            methodology="Largest vulnerability families closed across Windows, Kubernetes, OpenSSL, Network, and Endpoint estates in 2026."
          />
          <p className="yir-sec-intro">
            From Windows Server cumulative updates and Kubernetes base images to OpenSSL and perimeter advisories, these families accounted for the largest share of VITs closed this year.
          </p>

          <div className="yir-card" style={{ display: 'grid', gap: 16 }}>
            {mitigatedRows.map((row) => (
              <div key={row.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13.5, gap: 12, flexWrap: 'wrap' }}>
                  <span>
                    <strong style={{ color: 'var(--mk-fg-strong)' }}>{row.name}</strong>{' '}
                    <span className="mono" style={{ fontSize: 11, color: 'var(--www-text-3)' }}>· {row.cve}</span>
                  </span>
                  <span className="mono" style={{ color: 'var(--mk-accent)' }}>{row.label}</span>
                </div>
                <div style={{ height: 10, borderRadius: 999, background: 'var(--mk-surface)', overflow: 'hidden' }}>
                  <div
                    className="yir-hbar-fill"
                    style={{
                      width: `${(row.count / maxFamilyCount) * 100}%`,
                      background: 'linear-gradient(90deg, #ff5e1f, #ffa04d)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
