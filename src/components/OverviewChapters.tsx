import { companyStats } from '../data/companyStats';

function ChapterIllustration({ num }: { num: string }) {
  switch (num) {
    case '01':
      return (
        <svg viewBox="0 0 120 96" width="120" height="96" fill="none">
          <rect x="34" y="8" width="52" height="80" rx="8" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="42" y="20" width="36" height="14" rx="3" stroke="currentColor" strokeOpacity="0.22" />
          <circle cx="71" cy="27" r="4" fill="#ff5e1f" />
          <rect x="42" y="40" width="36" height="14" rx="3" stroke="currentColor" strokeOpacity="0.22" />
          <rect x="42" y="60" width="36" height="14" rx="3" stroke="currentColor" strokeOpacity="0.22" />
          <line x1="48" y1="27" x2="62" y2="27" stroke="currentColor" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="47" x2="69" y2="47" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <line x1="48" y1="67" x2="64" y2="67" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case '02':
      return (
        <svg viewBox="0 0 120 96" width="120" height="96" fill="none">
          <rect x="10" y="26" width="42" height="40" rx="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="68" y="26" width="42" height="40" rx="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          <rect x="16" y="33" width="12" height="10" rx="3" fill="#ff5e1f" />
          <rect x="86" y="33" width="12" height="10" rx="3" fill="#ff5e1f" fillOpacity="0.35" />
          <line x1="16" y1="51" x2="42" y2="51" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <line x1="16" y1="57" x2="34" y2="57" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
          <line x1="74" y1="51" x2="100" y2="51" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" strokeLinecap="round" />
          <line x1="74" y1="57" x2="92" y2="57" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" strokeLinecap="round" />
          <circle cx="60" cy="46" r="1.5" fill="currentColor" fillOpacity="0.45" />
        </svg>
      );
    case '03':
      return (
        <svg viewBox="0 0 120 96" width="120" height="96" fill="none">
          <path d="M26 30 L56 18 L88 26 L68 48 L36 68 L74 74 L94 64" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.3" strokeDasharray="3 3" />
          <path d="M56 18 L68 48 L94 64" stroke="#ff5e1f" strokeOpacity="0.8" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="20" y="24" width="12" height="12" rx="2" fill="#181818" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="50" y="12" width="12" height="12" rx="2" fill="#181818" stroke="#ff5e1f" />
          <rect x="82" y="20" width="12" height="12" rx="2" fill="#181818" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="62" y="42" width="12" height="12" rx="2" fill="#181818" stroke="#ff5e1f" />
          <rect x="30" y="62" width="12" height="12" rx="2" fill="#181818" stroke="currentColor" strokeOpacity="0.3" />
          <rect x="86" y="56" width="16" height="16" rx="3" fill="#ff5e1f" />
          <circle cx="94" cy="64" r="4" stroke="#fff" strokeWidth="1.2" />
        </svg>
      );
    case '04':
      return (
        <svg viewBox="0 0 120 96" width="120" height="96" fill="none">
          <rect x="14" y="16" width="92" height="62" rx="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="1.5" />
          <circle cx="93" cy="28" r="8" fill="#ff5e1f" />
          <line x1="93" y1="24" x2="93" y2="29" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="93" cy="32" r="1" fill="#fff" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const heights = [18, 26, 20, 30, 12, 16, 22, 26];
            const isDip = i === 4 || i === 5 || i === 6;
            return (
              <rect
                key={i}
                x={22 + i * 10}
                y={70 - heights[i]}
                width="6"
                height={heights[i]}
                rx="1.5"
                fill={isDip ? '#ff5e1f' : 'currentColor'}
                fillOpacity={isDip ? 0.65 : 0.22}
              />
            );
          })}
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 96" width="120" height="96" fill="none">
          <path
            d="M60 16 L84 26 V48 C84 64 73 76 60 82 C47 76 36 64 36 48 V26 L60 16 Z"
            stroke="currentColor"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          <path
            d="M60 28 L74 34 V47 C74 57 67.5 64.5 60 68 C52.5 64.5 46 57 46 47 V34 L60 28 Z"
            fill="#ff5e1f"
          />
          <path d="M54 48 L58.5 52.5 L67 43" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {[-1, 1].map((dir) =>
            [36, 44, 52, 60].map((y) => (
              <line
                key={`${dir}-${y}`}
                x1={dir === -1 ? 12 : 94}
                y1={y}
                x2={dir === -1 ? 26 : 108}
                y2={y}
                stroke="currentColor"
                strokeOpacity="0.28"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
            ))
          )}
        </svg>
      );
  }
}

export function OverviewChapters() {
  return (
    <section className="yir-cc" id="overview">
      <div className="yir-cc__header">
        <h2 className="yir-cc__title">{companyStats.overview.title}</h2>
        <p className="yir-cc__lede">{companyStats.overview.lede}</p>
      </div>

      <div className="yir-cc__grid">
        {companyStats.overview.chapters.map((ch) => (
          <a key={ch.id} href={`#${ch.id}`} className="yir-cc__item">
            <div className="yir-cc__icon">
              <ChapterIllustration num={ch.num} />
            </div>
            <div className="yir-cc__chap">
              <span className="yir-cc__num">{ch.num}</span>
              <span className="yir-cc__name">{ch.title}</span>
            </div>
            <p className="yir-cc__sub">{ch.subtitle}</p>
            <p className="yir-cc__desc">{ch.description}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
