import { useMemo, useState } from 'react';
import { List, Map as MapIcon } from 'lucide-react';
import { companyStats, type IncidentCause, type IncidentMarker } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

const CAUSE_COLORS: Record<IncidentCause, string> = {
  'Deploy Regression': '#ff5e1f',
  'Cloud Provider': '#2563eb',
  'Database Lock': '#7c3aed',
  'Traffic Spike': '#0ea5e9',
  'Config Drift': '#d97706',
  'Third-Party API': '#0d9488',
  Other: '#a3a3a3',
};

function projectLngLat(lng: number, lat: number, width = 800, height = 360) {
  return {
    x: ((lng + 180) / 360) * width,
    y: ((90 - lat) / 180) * height,
  };
}

export function ChapterReliability() {
  const [view, setView] = useState<'Map' | 'List'>('Map');
  const [causeFilter, setCauseFilter] = useState<IncidentCause | 'All'>('All');
  const [selectedIncident, setSelectedIncident] = useState<IncidentMarker>(
    companyStats.chapter04.incidents[0]
  );

  const incidents = useMemo(() => {
    if (causeFilter === 'All') return companyStats.chapter04.incidents;
    return companyStats.chapter04.incidents.filter((i) => i.cause === causeFilter);
  }, [causeFilter]);

  return (
    <section id="reliability" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">04</span>
            <span>Reliability</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter04.title}</h2>
          <p className="yir-lede">{companyStats.chapter04.lede}</p>
        </div>

        <div id="incidents-map" className="yir-rule-top" style={{ marginTop: 0, paddingTop: 48 }}>
          <SectionToolbar
            title="What caused incidents"
            anchorId="incidents-map"
            methodology="Derived from PagerDuty incident timelines and Jira postmortem remediation epics closed between Jan 1 and Nov 30, 2026."
            rightSlot={
              <div className="yir-seg">
                {(['Map', 'List'] as const).map((tab) => {
                  const Icon = tab === 'Map' ? MapIcon : List;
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
            }
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '12px 0 18px' }}>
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

          {view === 'Map' ? (
            <div className="yir-card" style={{ padding: 20 }}>
              <svg viewBox="0 0 800 360" width="100%" height="340">
                <g fill="var(--mk-surface)" stroke="var(--mk-line)" strokeWidth="0.9">
                  <path d="M90,70 L235,62 L252,120 L195,160 L145,166 L108,125 Z" />
                  <path d="M205,190 L268,190 L285,260 L245,328 L212,280 Z" />
                  <path d="M365,62 L455,58 L462,120 L370,128 Z" />
                  <path d="M372,140 L468,140 L482,245 L422,292 L376,222 Z" />
                  <path d="M465,60 L690,68 L702,172 L585,205 L485,152 Z" />
                  <path d="M625,240 L715,238 L725,300 L645,304 Z" />
                </g>

                {incidents.map((inc) => {
                  const { x, y } = projectLngLat(inc.lng, inc.lat);
                  const color = CAUSE_COLORS[inc.cause];
                  const r = inc.severity === 'SEV-1' ? 12 : inc.severity === 'SEV-2' ? 9 : 7;
                  const active = selectedIncident.id === inc.id;
                  return (
                    <g key={inc.id} onClick={() => setSelectedIncident(inc)} style={{ cursor: 'pointer' }}>
                      <circle cx={x} cy={y} r={r + 5} fill={color} fillOpacity={active ? 0.35 : 0.16} />
                      <circle cx={x} cy={y} r={r} fill={color} stroke="#ffffff" strokeWidth={active ? 2 : 1} />
                    </g>
                  );
                })}
              </svg>

              <div
                style={{
                  marginTop: 14,
                  padding: '12px 16px',
                  borderRadius: 8,
                  background: 'var(--mk-surface)',
                  border: '1px solid var(--mk-line)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <span className="mono" style={{ fontSize: 12, color: CAUSE_COLORS[selectedIncident.cause] }}>
                    {selectedIncident.severity} · {selectedIncident.cause} · {selectedIncident.region}
                  </span>
                  <div style={{ fontSize: 15, fontWeight: 500, color: 'var(--mk-fg-strong)' }}>
                    {selectedIncident.title}
                  </div>
                </div>
                <div className="mono" style={{ display: 'flex', gap: 18, alignItems: 'center', fontSize: 12, color: 'var(--www-text-2)' }}>
                  <span>{selectedIncident.date}</span>
                  <span>{selectedIncident.durationMin}m duration</span>
                  <span style={{ color: 'var(--mk-accent)' }}>{selectedIncident.storyPointsToFix} pts to harden</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="yir-lb" style={{ gridTemplateRows: 'none', gridAutoFlow: 'row', gridTemplateColumns: '1fr' }}>
              {incidents.map((inc, idx) => (
                <div key={inc.id} className="yir-lb__row" style={{ borderBottom: idx === incidents.length - 1 ? 0 : undefined }}>
                  <span className="yir-lb__rank">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="yir-lb__date">{inc.date}</span>
                  <div>
                    <div className="yir-lb__title">{inc.title}</div>
                    <span className="yir-lb__sub">
                      {inc.region} · {inc.cause} · {inc.durationMin}m MTTR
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
