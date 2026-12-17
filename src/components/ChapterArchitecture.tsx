import { useMemo, useState } from 'react';
import { BarChart3, Search, Table2 } from 'lucide-react';
import { companyStats } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

export function ChapterArchitecture() {
  const [view, setView] = useState<'Bar chart' | 'Table'>('Bar chart');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companyStats.chapter03.services;
    return companyStats.chapter03.services.filter(
      (s) => s.name.toLowerCase().includes(q) || s.domain.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="vits" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">03</span>
            <span>VITs &amp; Vulns</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter03.title}</h2>
          <p className="yir-lede">{companyStats.chapter03.lede}</p>
        </div>

        {/* Headline KPI Strip */}
        <div
          id="vit-summary"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 20,
            marginBottom: 42,
          }}
        >
          {companyStats.chapter03.headlineStats.map((item) => (
            <div key={item.label} className="yir-card">
              <div className="mono" style={{ fontSize: 34, color: 'var(--mk-fg-strong)', marginBottom: 6 }}>
                {item.value}
              </div>
              <div style={{ fontSize: 13, color: 'var(--www-text-2)' }}>{item.label}</div>
            </div>
          ))}
        </div>

        {/* VIT Remediation Breakdown */}
        <div id="vit-categories" className="yir-rule-top">
          <SectionToolbar
            title="VITs remediated by category"
            methodology="Closed Vulnerable Items (VITs) tracked in ServiceNow Vulnerability Response across OS, containers, network, and endpoints."
            rightSlot={
              <div className="yir-seg">
                {(['Bar chart', 'Table'] as const).map((mode) => {
                  const Icon = mode === 'Bar chart' ? BarChart3 : Table2;
                  return (
                    <button
                      key={mode}
                      type="button"
                      className={`yir-seg__btn ${view === mode ? 'is-active' : ''}`}
                      onClick={() => setView(mode)}
                    >
                      <Icon size={13} />
                      <span>{mode}</span>
                    </button>
                  );
                })}
              </div>
            }
          />
          <p className="yir-sec-intro">
            Our Vulnerability Management team closed 18,420 Vulnerable Items (VITs) in 2026 while cutting the overdue Critical backlog by 62%. Explore closures by platform category, SLA rate, and median age below.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '14px 0 18px' }}>
            <div className="yir-search-input">
              <Search size={14} color="var(--www-text-3)" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter VIT category..."
              />
            </div>
          </div>

          {view === 'Bar chart' ? (
            <div className="yir-card" style={{ display: 'grid', gap: 16 }}>
              {filtered.map((item) => (
                <div key={item.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13, gap: 12, flexWrap: 'wrap' }}>
                    <span>
                      <strong style={{ color: 'var(--mk-fg-strong)' }}>{item.name}</strong>{' '}
                      <span style={{ color: 'var(--www-text-3)' }}>· {item.domain}</span>
                    </span>
                    <span className="mono" style={{ color: 'var(--mk-accent)' }}>
                      {item.vitsClosed} · {item.slaPct} · {item.medianAgeDays}d avg age
                    </span>
                  </div>
                  <div style={{ height: 10, borderRadius: 999, background: 'var(--mk-surface)', overflow: 'hidden' }}>
                    <div
                      className="yir-hbar-fill"
                      style={{
                        width: `${(item.sharePct / 34) * 100}%`,
                        background: 'linear-gradient(90deg, #ff5e1f, #ffa04d)',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="yir-lb yir-lb--single" style={{ gridTemplateRows: 'none', gridAutoFlow: 'row', gridTemplateColumns: '1fr' }}>
              {filtered.map((item, idx) => (
                <div key={item.id} className="yir-lb__row" style={{ borderBottom: idx === filtered.length - 1 ? 0 : undefined }}>
                  <span className="yir-lb__rank">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="yir-lb__date">{item.vitsClosed}</span>
                  <div>
                    <div className="yir-lb__title">{item.name}</div>
                    <span className="yir-lb__sub">{item.domain} · {item.slaPct} · {item.medianAgeDays}d median age</span>
                  </div>
                  <span className="yir-lb__delta">{item.changePct} YoY</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
