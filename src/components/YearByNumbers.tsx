import { ArrowUpRight } from 'lucide-react';
import { companyStats } from '../data/companyStats';

export function YearByNumbers() {
  const { wrapped } = companyStats;

  return (
    <section className="yir-wrapped" id="by-the-numbers">
      <div className="yir-container">
        <h2 className="yir-wrapped__heading">{wrapped.heading}</h2>
        <p className="yir-wrapped__intro">{wrapped.intro}</p>
        <h3 className="yir-wrapped__sub">{wrapped.subheading}</h3>

        {/* 2-Panel Wrapped Bento Card */}
        <div className="yir-wrapped__board">
          {/* Left Blue Poster Panel */}
          <div className="yir-wrapped__poster">
            <div>
              <div className="yir-wrapped__kicker mono">{wrapped.posterKicker}</div>
              <div className="yir-wrapped__poster-title">
                {wrapped.posterTitleLines.map((line, idx) => (
                  <span
                    key={line}
                    style={{
                      display: 'block',
                      color: idx === 2 ? '#4ade80' : idx === 3 ? '#ff8a4c' : '#ffffff',
                    }}
                  >
                    {line}
                  </span>
                ))}
              </div>
              <p className="yir-wrapped__poster-tag">{wrapped.posterTagline}</p>
            </div>

            <div className="yir-wrapped__disc-row">
              <svg viewBox="0 0 110 110" width="96" height="96" aria-hidden="true">
                <circle cx="55" cy="55" r="52" fill="#07152c" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
                <circle cx="55" cy="55" r="42" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                <circle cx="55" cy="55" r="32" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                <circle cx="55" cy="55" r="20" fill="#22c55e" fillOpacity="0.88" />
                <circle cx="55" cy="55" r="6" fill="#07152c" />
              </svg>
              <div className="mono yir-wrapped__side-note">{wrapped.posterSideNote}</div>
            </div>

            <div className="yir-wrapped__poster-foot mono">{wrapped.posterFooter}</div>
          </div>

          {/* Right 3x3 Metrics Grid */}
          <div className="yir-wrapped__right">
            <div className="yir-wrapped__right-head">
              <h4 className="yir-wrapped__panel-title">{wrapped.panelTitle}</h4>
              <a href="#overview" className="yir-wrapped__badge mono">
                <span>{wrapped.panelBadge}</span>
                <ArrowUpRight size={12} />
              </a>
            </div>

            <div className="yir-wrapped__grid">
              {wrapped.tracks.map((tr) => (
                <div key={tr.code} className="yir-wrapped__cell">
                  <div className="yir-wrapped__cell-code mono">{tr.code}</div>
                  <div className="yir-wrapped__cell-val">{tr.value}</div>
                  <div className="yir-wrapped__cell-lbl">{tr.title}</div>
                  <div className="yir-wrapped__cell-sub">{tr.sub}</div>
                </div>
              ))}
            </div>

            <div className="yir-wrapped__banner">{wrapped.bottomBanner}</div>
          </div>
        </div>

        {/* Highlights Bullet List */}
        <div className="yir-wrapped__bullets-wrap">
          <p className="yir-wrapped__bullets-title">{wrapped.bulletsHeading}</p>
          <ul className="yir-wrapped__bullets">
            {wrapped.bullets.map((b) => (
              <li key={b.strong}>
                <strong>{b.strong}</strong> {b.rest}
              </li>
            ))}
          </ul>
          <p className="yir-wrapped__closing">{wrapped.closingNote}</p>
        </div>
      </div>
    </section>
  );
}
