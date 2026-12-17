import { ArrowDown } from 'lucide-react';
import { companyStats } from '../data/companyStats';

export function HeroEditorial() {
  return (
    <section className="yir-hero" id="top">
      <div className="yir-hero__inner">
        <div className="yir-hero__eyebrow">
          <svg width="18" height="12" viewBox="0 0 24 16" fill="none" aria-hidden="true">
            <path
              d="M19.5 13.5H5.2C2.9 13.5 1 11.7 1 9.4C1 7.4 2.5 5.7 4.4 5.4C5.2 2.8 7.6 1 10.5 1C13.6 1 16.2 3.2 16.8 6.1C17.2 6 17.7 5.9 18.2 5.9C20.8 5.9 23 8 23 10.6C23 12.2 21.4 13.5 19.5 13.5Z"
              fill="#ff5e1f"
            />
          </svg>
          <span>{companyStats.company.eyebrow}</span>
        </div>

        <h1 className="yir-hero__title">{companyStats.company.heroTitle}</h1>

        <div className="yir-hero__year-editorial" aria-label={String(companyStats.company.year)}>
          {companyStats.company.year}
        </div>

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
