import { ArrowDown } from 'lucide-react';
import { companyStats } from '../data/companyStats';

const DIGIT_GRIDS: Record<string, string[]> = {
  '2': [
    '.11111.',
    '11...11',
    '.....11',
    '....11.',
    '..111..',
    '.11....',
    '11.....',
    '1111111',
  ],
  '0': [
    '.11111.',
    '11...11',
    '11..111',
    '11.1.11',
    '111..11',
    '11...11',
    '11...11',
    '.11111.',
  ],
  '6': [
    '.11111.',
    '11...11',
    '11.....',
    '111111.',
    '11...11',
    '11...11',
    '11...11',
    '.11111.',
  ],
};

function PrecisionMatrix2026() {
  const digits = String(companyStats.company.year).split('');
  const cols = 7;
  const rows = 8;
  const cell = 18;
  const gap = 5;
  const digitW = cols * (cell + gap) - gap;
  const digitGap = 38;
  const totalW = digits.length * digitW + (digits.length - 1) * digitGap;
  const totalH = rows * (cell + gap) - gap;
  const padX = 56;
  const padY = 34;

  const rowColors = [
    '#ffffff',
    '#fff1e8',
    '#ffe0cf',
    '#ffc7a8',
    '#ffa87a',
    '#ff884d',
    '#ff6b2b',
    '#ff5e1f',
  ];

  return (
    <div className="yir-hero__artwork" aria-label={String(companyStats.company.year)}>
      <svg
        viewBox={`0 0 ${totalW + padX * 2} ${totalH + padY * 2}`}
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="heroHorizonGlow" cx="50%" cy="62%" r="55%">
            <stop offset="0%" stopColor="rgba(255, 94, 31, 0.22)" />
            <stop offset="65%" stopColor="rgba(255, 94, 31, 0.05)" />
            <stop offset="100%" stopColor="rgba(255, 94, 31, 0)" />
          </radialGradient>
        </defs>

        {/* Subtle architectural blueprint frame & corner ticks */}
        <rect
          x="12"
          y="10"
          width={totalW + padX * 2 - 24}
          height={totalH + padY * 2 - 20}
          rx="12"
          fill="url(#heroHorizonGlow)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1"
        />

        {/* Corner micro-crosshairs */}
        {[
          [24, 22],
          [totalW + padX * 2 - 24, 22],
          [24, totalH + padY * 2 - 22],
          [totalW + padX * 2 - 24, totalH + padY * 2 - 22],
        ].map(([cx, cy], idx) => (
          <g key={idx} stroke="rgba(255, 94, 31, 0.55)" strokeWidth="1.2">
            <line x1={cx - 5} y1={cy} x2={cx + 5} y2={cy} />
            <line x1={cx} y1={cy - 5} x2={cx} y2={cy + 5} />
          </g>
        ))}

        {/* Micro telemetry corner labels */}
        <text
          x="38"
          y="25"
          fill="rgba(255,255,255,0.38)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          JAN 01 — NOV 30
        </text>
        <text
          x={totalW + padX * 2 - 38}
          y="25"
          textAnchor="end"
          fill="rgba(255, 94, 31, 0.78)"
          fontSize="9.5"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="1.4"
        >
          26 SPRINTS · ANNUAL REPORT
        </text>

        {/* Precision capsule matrix digits */}
        {digits.map((digit, dIdx) => {
          const grid = DIGIT_GRIDS[digit] ?? DIGIT_GRIDS['0'];
          const ox = padX + dIdx * (digitW + digitGap);
          const oy = padY;

          return (
            <g key={`${digit}-${dIdx}`}>
              {grid.map((rowStr, r) =>
                rowStr.split('').map((ch, c) => {
                  const x = ox + c * (cell + gap);
                  const y = oy + r * (cell + gap);
                  const isOn = ch === '1';

                  if (!isOn) {
                    return (
                      <rect
                        key={`${r}-${c}`}
                        x={x + 6}
                        y={y + 6}
                        width={cell - 12}
                        height={cell - 12}
                        rx="2"
                        fill="rgba(255, 255, 255, 0.045)"
                      />
                    );
                  }

                  return (
                    <g key={`${r}-${c}`}>
                      <rect
                        x={x}
                        y={y}
                        width={cell}
                        height={cell}
                        rx="4.5"
                        fill={rowColors[r] ?? '#ff5e1f'}
                        fillOpacity={0.94}
                      />
                      <rect
                        x={x + 0.5}
                        y={y + 0.5}
                        width={cell - 1}
                        height={cell - 1}
                        rx="4"
                        stroke="rgba(255,255,255,0.22)"
                        strokeWidth="1"
                      />
                    </g>
                  );
                })
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const KPI_SUBLABELS = [
  '26 sprints completed',
  '1,412 Prod · 2,430 Non-Prod',
  '99.2% Non-Prod · 97.9% Prod',
  '97.4% SLA compliance',
];

export function HeroEditorial() {
  return (
    <section className="yir-hero" id="top">
      <div className="yir-hero__inner">
        <h1 className="yir-hero__title">{companyStats.company.heroTitle}</h1>

        <PrecisionMatrix2026 />

        <p className="yir-hero__subtitle">{companyStats.company.heroSubtitle}</p>

        <div className="yir-hero__meta">
          {companyStats.company.heroHighlights.map((stat, idx) => (
            <div key={stat.label} className="yir-hero__stat">
              <div className="yir-hero__stat-lbl">{stat.label}</div>
              <div className="yir-hero__stat-val">{stat.value}</div>
              <div className="yir-hero__stat-sub">{KPI_SUBLABELS[idx] ?? ''}</div>
            </div>
          ))}
        </div>

        <a href="#overview" className="yir-hero__scroll">
          <span>SCROLL</span>
          <ArrowDown size={15} />
        </a>
      </div>
    </section>
  );
}
