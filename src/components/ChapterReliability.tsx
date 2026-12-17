import { useMemo, useState } from 'react';
import { BarChart3, List } from 'lucide-react';
import { companyStats, type IncidentCause } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

const CAUSE_COLORS: Record<IncidentCause, string> = {
  'Prod Change': '#ff5e1f',
  'Non-Prod Promotion': '#60a5fa',
  'Carrier / Upstream': '#2563eb',
  'IAM / Policy Drift': '#d97706',
  'Patch Window': '#0ea5e9',
  Tooling: '#8b5cf6',
};

export function ChapterReliability() {
  const [view, setView] = useState<'Summary' | 'List'>('Summary');
  const [envFilter, setEnvFilter] = useState<'All' | 'Prod' | 'Non-Prod'>('All');
  const [causeFilter, setCauseFilter] = useState<IncidentCause | 'All'>('All');

  const incidents = useMemo(() => {
    return companyStats.chapter04.incidents.filter((item) => {
      const envMatch = envFilter === 'All' || item.environment === envFilter;
      const causeMatch = causeFilter === 'All' || item.cause === causeFilter;
      return envMatch && causeMatch;
    });
  }, [envFilter, causeFilter]);

  const causeBreakdown = useMemo(() => {
    const counts = new Map<IncidentCause, number>();
    for (const key of Object.keys(CAUSE_COLORS) as IncidentCause[]) {
      counts.set(key, 0);
    }
    for (const inc of incidents) {
      counts.set(inc.cause, (counts.get(inc.cause) ?? 0) + 1);
    }
    return Array.from(counts.entries()).filter(([, c]) => c > 0);
  }, [incidents]);

  return (
    <section id="reliability" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">04</span>
            <span>Incidents</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter04.title}</h2>
          <p className="yir-lede">{companyStats.chapter04.lede}</p>
        </div>

        <div id="incidents-map" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 48 }}>
          <SectionToolbar
            title="Change impact, incidents &amp; MTTR"
            methodology="Derived from ServiceNow P1–P3 incident records and post-incident Jira hardening stories closed across Prod and Non-Prod in 2026."
            rightSlot={
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <div className="yir-seg">
                  {(['All', 'Prod', 'Non-Prod'] as const).map((env) => (
                    <button
                      key={env}
                      type="button"
                      className={`yir-seg__btn ${envFilter === env ? 'is-active' : ''}`}
                      onClick={() => setEnvFilter(env)}
                    >
                      {env}
                    </button>
                  ))}
                </div>
                <div className="yir-seg">
                  {(['List', 'Summary'] as const).map((tab) => {
                    const Icon = tab === 'List' ? List : BarChart3;
                    return (
                      <button
                        key={tab}
                        type="button"
                        className={`yir-seg__btn ${view === tab ? 'is-active' : ''}`}
                        onClick={() => setView(tab)}
                      >
                        <Icon size={13} />
                        <span>{tab}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            }
          />
          <p className="yir-sec-intro">
            Across 3,842 Prod and Non-Prod changes, only 18 incidents occurred — with zero P1 SLA breaches and a 21-minute median MTTR. Filter by environment or root cause below.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '0 0 18px' }}>
            <div className="mono" style={{ fontSize: 13 }}>
              <strong style={{ color: 'var(--mk-fg-strong)' }}>{companyStats.chapter04.summaryCount}</strong>{' '}
              <span style={{ color: 'var(--www-text-3)' }}>· {companyStats.chapter04.summaryDetail}</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {(['All', ...Object.keys(CAUSE_COLORS)] as (IncidentCause | 'All')[]).map((cause) => (
                <button
                  key={cause}
                  type="button"
                  className="yir-pill-select"
                  onClick={() => setCauseFilter(cause)}
                  style={
                    causeFilter === cause
                      ? { borderColor: 'var(--mk-accent)', background: 'rgba(255,94,31,0.16)', color: 'var(--mk-fg-strong)' }
                      : undefined
                  }
                >
                  {cause !== 'All' && (
                    <span style={{ width: 8, height: 8, borderRadius: '50%', background: CAUSE_COLORS[cause] }} />
                  )}
                  <span>{cause}</span>
                </button>
              ))}
            </div>
          </div>

          {view === 'Summary' ? (
            <div className="yir-card" style={{ display: 'grid', gap: 16 }}>
              {causeBreakdown.map(([cause, count]) => {
                const maxCount = Math.max(...causeBreakdown.map(([, c]) => c), 1);
                return (
                  <div key={cause}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 8, height: 8, borderRadius: '50%', background: CAUSE_COLORS[cause] }} />
                        <strong style={{ color: 'var(--mk-fg-strong)' }}>{cause}</strong>
                      </span>
                      <span className="mono" style={{ color: 'var(--www-text-2)' }}>
                        {count} {count === 1 ? 'incident' : 'incidents'}
                      </span>
                    </div>
                    <div style={{ height: 10, borderRadius: 999, background: 'var(--mk-surface)', overflow: 'hidden' }}>
                      <div
                        className="yir-hbar-fill"
                        style={{
                          width: `${(count / maxCount) * 100}%`,
                          background: CAUSE_COLORS[cause],
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="yir-lb yir-lb--single" style={{ gridTemplateRows: 'none', gridAutoFlow: 'row', gridTemplateColumns: '1fr' }}>
              {incidents.map((inc, idx) => (
                <div key={inc.id} className="yir-lb__row" style={{ borderBottom: idx === incidents.length - 1 ? 0 : undefined }}>
                  <span className="yir-lb__rank">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="yir-lb__date">{inc.date} · {inc.environment}</span>
                  <div>
                    <div className="yir-lb__title">{inc.title}</div>
                    <span className="yir-lb__sub">
                      {inc.squad} · {inc.cause} · {inc.durationMin}m MTTR
                    </span>
                  </div>
                  <span className="mono" style={{ fontSize: 12, color: CAUSE_COLORS[inc.cause] }}>
                    {inc.severity} · {inc.storyPointsToFix} pts
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
