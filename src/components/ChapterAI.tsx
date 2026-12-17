import { useState } from 'react';
import { CheckCircle2, GitCommitHorizontal } from 'lucide-react';
import { companyStats } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

export function ChapterAI() {
  const [changeTab, setChangeTab] = useState<'Prod Changes' | 'Non-Prod Changes'>('Prod Changes');
  const [hoveredMonth, setHoveredMonth] = useState<number | null>(null);

  const monthly = companyStats.monthly;
  const maxChanges = Math.max(...monthly.map((m) => m.nonProdChanges));
  const { tiers, changeTabs } = companyStats.chapter02;

  return (
    <section id="changes" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">02</span>
            <span>Changes</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter02.title}</h2>
          <p className="yir-lede">{companyStats.chapter02.lede}</p>
        </div>

        {/* Grouped Prod vs Non-Prod Monthly Bar Chart */}
        <div id="change-overview" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 44 }}>
          <SectionToolbar
            title="Prod vs. Non-Prod changes by month"
            methodology="ServiceNow Change Requests (CRQs) grouped by environment across 2026 (2,430 Non-Prod · 1,412 Prod)."
            rightSlot={
              <div style={{ display: 'flex', gap: 16, fontSize: 12, alignItems: 'center' }} className="mono">
                <span style={{ color: '#60a5fa' }}>■ Non-Prod (99.2% pass)</span>
                <span style={{ color: '#22c55e' }}>■ Prod (97.9% pass)</span>
              </div>
            }
          />
          <p className="yir-sec-intro">
            Every Production release started with disciplined validation in Non-Production environments first. Compare monthly Non-Prod and Prod ServiceNow change volumes alongside our 98.6% combined success rate below.
          </p>

          <div className="yir-card" style={{ padding: '24px 24px 18px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <span style={{ fontSize: 13, color: 'var(--www-text-2)' }}>
                Hover any month to inspect Prod, Non-Prod, and monthly success rate
              </span>
              <span className="mono" style={{ fontSize: 12.5, color: 'var(--mk-accent)' }}>
                {hoveredMonth !== null
                  ? `${monthly[hoveredMonth].month}: ${monthly[hoveredMonth].nonProdChanges} Non-Prod · ${monthly[hoveredMonth].prodChanges} Prod · ${monthly[hoveredMonth].successRate}% pass`
                  : 'Total: 2,430 Non-Prod · 1,412 Prod'}
              </span>
            </div>

            <div className="yir-vbars" style={{ height: 195 }}>
              {monthly.map((m, idx) => (
                <div
                  key={m.month}
                  className="yir-vbar-col"
                  onMouseEnter={() => setHoveredMonth(idx)}
                  onMouseLeave={() => setHoveredMonth(null)}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: '100%', width: '100%', justifyContent: 'center' }}>
                    <div
                      className="yir-vbar-fill"
                      style={{
                        width: '38%',
                        height: `${(m.nonProdChanges / maxChanges) * 100}%`,
                        background: hoveredMonth === idx ? '#93c5fd' : '#60a5fa',
                        borderRadius: '3px 3px 0 0',
                      }}
                    />
                    <div
                      className="yir-vbar-fill"
                      style={{
                        width: '38%',
                        height: `${(m.prodChanges / maxChanges) * 100}%`,
                        background: hoveredMonth === idx ? '#4ade80' : '#22c55e',
                        borderRadius: '3px 3px 0 0',
                      }}
                    />
                  </div>
                  <span className="yir-vbar-lbl mono">{m.month}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Change Success Rate by Risk Tier (Clean Horizontal Bars) */}
        <div id="change-tiers" className="yir-rule-top">
          <div id="scene-pitch" className="yir-deepdive__pitch-bg">
            <SectionToolbar
              title="Change success rate by environment &amp; tier"
              methodology="First-attempt change completion without rollback or incident across 3,842 ServiceNow CRQs."
            />
            <p className="yir-sec-intro" style={{ color: 'rgba(255,255,255,0.78)' }}>
              By adopting tighter pre-CAB validation and automated checks in Non-Prod, first-pass execution stayed above 99% in staging and 97.9% in Production across all risk tiers.
            </p>
            <div style={{ display: 'grid', gap: 16, marginTop: 18 }}>
              {tiers.map((tier) => (
                <div key={tier.label}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13.5, gap: 12 }}>
                    <span style={{ color: '#fff', fontWeight: 500 }}>{tier.label}</span>
                    <span className="mono" style={{ color: '#ffa04d', whiteSpace: 'nowrap' }}>
                      {tier.successPct.toFixed(1)}% · {tier.count}
                    </span>
                  </div>
                  <div style={{ height: 10, borderRadius: 999, background: 'rgba(255,255,255,0.1)', overflow: 'hidden' }}>
                    <div
                      className="yir-hbar-fill"
                      style={{
                        width: `${tier.successPct}%`,
                        background: 'linear-gradient(90deg, #ff5e1f, #22c55e)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Prod & Non-Prod Change Tracks */}
        <div id="change-leaders" className="yir-rule-top">
          <SectionToolbar
            title={companyStats.chapter02.changesLeaderboardTitle}
            methodology="Key Production and Non-Production ServiceNow change tracks completed in 2026."
            rightSlot={
              <div className="yir-seg">
                {(['Prod Changes', 'Non-Prod Changes'] as const).map((tab) => {
                  const Icon = tab === 'Prod Changes' ? CheckCircle2 : GitCommitHorizontal;
                  return (
                    <button
                      key={tab}
                      type="button"
                      className={`yir-seg__btn ${changeTab === tab ? 'is-active' : ''}`}
                      onClick={() => setChangeTab(tab)}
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
            From core firewall consolidations to cloud guardrails and pre-prod container gates, these standout change tracks were delivered smoothly across both environments.
          </p>

          <div className="yir-lb">
            {changeTabs[changeTab].map((item) => (
              <div key={`${changeTab}-${item.rank}`} className="yir-lb__row">
                <span className="yir-lb__rank">{item.rank}</span>
                <span className="yir-lb__date">{item.date}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="yir-lb__title">{item.title}</div>
                  <span className="yir-lb__sub">{item.subtitle}</span>
                </div>
                <span className="yir-lb__delta">{item.delta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
