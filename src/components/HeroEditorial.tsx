import { ArrowDown } from 'lucide-react';
import { companyStats } from '../data/companyStats';

function Doodle2026() {
  return (
    <div className="yir-hero__doodle-wrap" aria-label={String(companyStats.company.year)}>
      <svg
        viewBox="0 0 760 220"
        width="100%"
        height="100%"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="doodleOrange" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#ffd4bd" />
            <stop offset="100%" stopColor="#ff5e1f" />
          </linearGradient>
        </defs>

        {/* Subtle doodle grid accents & hand-drawn sparkles */}
        <path
          d="M44 52 C52 44, 62 44, 70 52"
          stroke="#ff5e1f"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="4 6"
          opacity="0.7"
        />
        <path
          d="M74 156 L82 140 L90 156 L106 164 L90 172 L82 188 L74 172 L58 164 Z"
          stroke="#ff5e1f"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="rgba(255, 94, 31, 0.16)"
        />
        <circle cx="696" cy="46" r="14" stroke="#60a5fa" strokeWidth="2" strokeDasharray="4 4" opacity="0.75" />
        <path
          d="M664 166 Q692 184 722 158"
          stroke="#ff5e1f"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.75"
        />
        {/* Small hand-drawn shield doodle top-left */}
        <path
          d="M116 34 L132 40 V54 C132 64 125 71 116 75 C107 71 100 64 100 54 V40 L116 34 Z"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="2"
          strokeLinejoin="round"
          fill="rgba(255,255,255,0.04)"
        />
        <path d="M110 54 L114.5 58.5 L123 49" stroke="#22c55e" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Small ticket/tag doodle bottom-center */}
        <rect
          x="356"
          y="184"
          width="48"
          height="20"
          rx="10"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="1.6"
          strokeDasharray="3 3"
        />
        <circle cx="368" cy="194" r="2.5" fill="#ff5e1f" />
        <line x1="376" y1="194" x2="394" y2="194" stroke="rgba(255,255,255,0.5)" strokeWidth="1.8" strokeLinecap="round" />

        {/* Digit "2" (first) — layered sketch shadow + bold doodle stroke */}
        <g transform="translate(128, 32)">
          <path
            d="M14 42 C14 14, 42 4, 66 6 C94 8, 108 26, 104 48 C100 72, 68 88, 36 112 L14 132 H108"
            stroke="rgba(255, 94, 31, 0.35)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(5, 6)"
          />
          <path
            d="M14 42 C14 14, 42 4, 66 6 C94 8, 108 26, 104 48 C100 72, 68 88, 36 112 L14 132 H108"
            stroke="url(#doodleOrange)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 38 C22 18, 44 12, 64 13"
            stroke="rgba(255,255,255,0.6)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="6 6"
          />
        </g>

        {/* Digit "0" — double-ring doodle with diagonal hash */}
        <g transform="translate(268, 32)">
          <ellipse
            cx="58"
            cy="70"
            rx="46"
            ry="64"
            stroke="rgba(96, 165, 250, 0.32)"
            strokeWidth="14"
            transform="translate(5, 6)"
          />
          <ellipse
            cx="58"
            cy="70"
            rx="46"
            ry="64"
            stroke="url(#doodleOrange)"
            strokeWidth="12"
          />
          <path
            d="M36 96 L80 44"
            stroke="#ff5e1f"
            strokeWidth="4"
            strokeLinecap="round"
            strokeDasharray="5 7"
            opacity="0.8"
          />
        </g>

        {/* Digit "2" (second) */}
        <g transform="translate(404, 32)">
          <path
            d="M14 42 C14 14, 42 4, 66 6 C94 8, 108 26, 104 48 C100 72, 68 88, 36 112 L14 132 H108"
            stroke="rgba(255, 94, 31, 0.35)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(5, 6)"
          />
          <path
            d="M14 42 C14 14, 42 4, 66 6 C94 8, 108 26, 104 48 C100 72, 68 88, 36 112 L14 132 H108"
            stroke="url(#doodleOrange)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="98" cy="18" r="5" fill="#22c55e" />
        </g>

        {/* Digit "6" — curved loop doodle */}
        <g transform="translate(540, 32)">
          <path
            d="M92 16 C76 2, 40 4, 24 28 C8 52, 8 102, 26 122 C44 140, 88 136, 98 108 C106 84, 86 64, 56 66 C32 68, 16 84, 16 102"
            stroke="rgba(255, 94, 31, 0.35)"
            strokeWidth="14"
            strokeLinecap="round"
            strokeLinejoin="round"
            transform="translate(5, 6)"
          />
          <path
            d="M92 16 C76 2, 40 4, 24 28 C8 52, 8 102, 26 122 C44 140, 88 136, 98 108 C106 84, 86 64, 56 66 C32 68, 16 84, 16 102"
            stroke="url(#doodleOrange)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>

        {/* Hand-drawn underline swoosh */}
        <path
          d="M168 182 Q380 202 608 180"
          stroke="rgba(255, 94, 31, 0.55)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="8 8"
        />
      </svg>
    </div>
  );
}

export function HeroEditorial() {
  return (
    <section className="yir-hero" id="top">
      <div className="yir-hero__inner">
        <h1 className="yir-hero__title">{companyStats.company.heroTitle}</h1>

        <Doodle2026 />

        <p className="yir-hero__subtitle">{companyStats.company.heroSubtitle}</p>

        <div className="yir-hero__meta">
          {companyStats.company.heroHighlights.map((stat) => (
            <div key={stat.label}>
              <div className="yir-hero__stat-val">{stat.value}</div>
              <div className="yir-hero__stat-lbl">{stat.label}</div>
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
