import { useMemo, useState } from 'react';
import { BarChart3, Map as MapIcon, Plus, Minus, RotateCcw, Search } from 'lucide-react';
import { companyStats, type ServiceTrafficShare } from '../data/companyStats';
import { SectionToolbar } from './SectionToolbar';

function projectLngLat(lng: number, lat: number, width = 800, height = 380) {
  const x = ((lng + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return { x, y };
}

export function ChapterArchitecture() {
  const [view, setView] = useState<'Map' | 'Bar chart'>('Map');
  const [query, setQuery] = useState('');
  const [zoom, setZoom] = useState(1);
  const [selectedService, setSelectedService] = useState<ServiceTrafficShare>(
    companyStats.chapter03.services[0]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return companyStats.chapter03.services;
    return companyStats.chapter03.services.filter(
      (s) => s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section id="architecture" className="yir-chapter-wrap">
      <div className="yir-container">
        <div className="yir-chapter-header">
          <div className="yir-chapter-kicker">
            <span className="mono">03</span>
            <span>Architecture</span>
          </div>
          <h2 className="yir-h2">{companyStats.chapter03.title}</h2>
          <p className="yir-lede">{companyStats.chapter03.lede}</p>
        </div>

        {/* Headline KPI Strip */}
        <div
          id="service-concentration"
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

        {/* Cluster Traffic Map / Bar Chart Toggle */}
        <div id="regional-map" className="yir-rule-top">
          <SectionToolbar
            title="Cluster traffic & service workload"
            anchorId="regional-map"
            methodology="Daily production request volume and p99 response latency aggregated from edge gateway logs across all cloud regions."
            rightSlot={
              <div className="yir-seg">
                {(['Map', 'Bar chart'] as const).map((mode) => {
                  const Icon = mode === 'Map' ? MapIcon : BarChart3;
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

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, margin: '14px 0 18px' }}>
            <div className="yir-search-input">
              <Search size={14} color="var(--www-text-3)" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search service or cloud region..."
              />
            </div>
            {view === 'Map' && (
              <div style={{ display: 'inline-flex', gap: 6 }}>
                <button type="button" className="yir-theme-btn" onClick={() => setZoom((z) => Math.min(1.6, z + 0.15))} aria-label="Zoom in">
                  <Plus size={14} />
                </button>
                <button type="button" className="yir-theme-btn" onClick={() => setZoom((z) => Math.max(0.85, z - 0.15))} aria-label="Zoom out">
                  <Minus size={14} />
                </button>
                <button type="button" className="yir-theme-btn" onClick={() => setZoom(1)} aria-label="Reset zoom">
                  <RotateCcw size={13} />
                </button>
              </div>
            )}
          </div>

          {view === 'Map' ? (
            <div className="yir-deepdive__sunset-bg" style={{ overflow: 'hidden' }}>
              <svg
                viewBox="0 0 800 380"
                width="100%"
                height="360"
                style={{ transform: `scale(${zoom})`, transition: 'transform 0.25s ease' }}
              >
                {/* Simplified Stylized World Continents Silhouette */}
                <g fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.14)" strokeWidth="0.8">
                  <path d="M90,75 L235,68 L252,125 L195,165 L145,172 L108,132 Z" />
                  <path d="M205,195 L268,195 L285,265 L245,335 L212,285 Z" />
                  <path d="M365,68 L455,62 L462,125 L370,132 Z" />
                  <path d="M372,145 L468,145 L482,250 L422,300 L376,228 Z" />
                  <path d="M465,65 L690,72 L702,178 L585,212 L485,158 Z" />
                  <path d="M625,245 L715,242 L725,305 L645,310 Z" />
                </g>

                {filtered.map((svc) => {
                  const { x, y } = projectLngLat(svc.lng, svc.lat);
                  const r = 6 + svc.sharePct * 0.7;
                  const active = selectedService.id === svc.id;
                  return (
                    <g
                      key={svc.id}
                      onClick={() => setSelectedService(svc)}
                      style={{ cursor: 'pointer' }}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={r + 6}
                        fill="#ff5e1f"
                        fillOpacity={active ? 0.35 : 0.14}
                      />
                      <circle
                        cx={x}
                        cy={y}
                        r={r}
                        fill={active ? '#ffa04d' : '#ff5e1f'}
                        stroke="#ffffff"
                        strokeWidth={active ? 2 : 1}
                      />
                      <text
                        x={x}
                        y={y - r - 6}
                        textAnchor="middle"
                        fontSize="10"
                        fontFamily="JetBrains Mono, monospace"
                        fill="#ffffff"
                      >
                        {svc.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div
                style={{
                  marginTop: 14,
                  padding: '12px 16px',
                  borderRadius: 8,
                  background: 'rgba(0,0,0,0.42)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <div>
                  <span className="mono" style={{ fontSize: 12, color: '#ffa04d' }}>{selectedService.region}</span>
                  <div style={{ fontSize: 16, fontWeight: 500, color: '#fff' }}>{selectedService.name}</div>
                </div>
                <div className="mono" style={{ display: 'flex', gap: 22, alignItems: 'center', fontSize: 13, color: '#fff' }}>
                  <span>{selectedService.sharePct}% share</span>
                  <span>{selectedService.requestsPerDay}</span>
                  <span>p99 {selectedService.p99Ms}ms</span>
                  <span style={{ color: '#22c55e' }}>{selectedService.changePct} YoY</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="yir-card" style={{ display: 'grid', gap: 14 }}>
              {filtered.map((svc) => (
                <div key={svc.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                    <span>
                      <strong style={{ color: 'var(--mk-fg-strong)' }}>{svc.name}</strong>{' '}
                      <span style={{ color: 'var(--www-text-3)' }}>({svc.region})</span>
                    </span>
                    <span className="mono" style={{ color: 'var(--mk-accent)' }}>
                      {svc.sharePct}% · {svc.requestsPerDay}
                    </span>
                  </div>
                  <div style={{ height: 9, borderRadius: 999, background: 'var(--mk-surface)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${(svc.sharePct / 22) * 100}%`,
                        height: '100%',
                        background: 'var(--mk-accent)',
                        borderRadius: 999,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
