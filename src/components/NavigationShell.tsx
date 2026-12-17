import { useEffect, useState } from 'react';
import { ArrowUp, Globe, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { companyStats } from '../data/companyStats';

export interface TocSection {
  id: string;
  num: string;
  title: string;
  subs: { id: string; label: string }[];
}

export const TOC_SECTIONS: TocSection[] = [
  {
    id: 'delivery',
    num: '01',
    title: 'Delivery & Changes',
    subs: [
      { id: 'milestones', label: 'Key SecOps deliveries' },
      { id: 'velocity-leaders', label: 'Changes, sprints & epics' },
      { id: 'deep-dives', label: 'Change deep dives' },
    ],
  },
  {
    id: 'ai-automation',
    num: '02',
    title: 'SOAR & AI',
    subs: [
      { id: 'agents-engineers', label: 'Playbooks and analysts' },
      { id: 'repo-readiness', label: 'Automation readiness' },
      { id: 'ai-models', label: 'Top workflows & tools' },
    ],
  },
  {
    id: 'architecture',
    num: '03',
    title: 'Coverage',
    subs: [
      { id: 'service-concentration', label: 'Scope summary' },
      { id: 'regional-map', label: 'Protected platforms' },
    ],
  },
  {
    id: 'reliability',
    num: '04',
    title: 'Incidents',
    subs: [{ id: 'incidents-map', label: 'Change impact & MTTR' }],
  },
  {
    id: 'security',
    num: '05',
    title: 'Defenses',
    subs: [
      { id: 'passkey-adoption', label: 'Zero-trust MFA & PAM' },
      { id: 'cve-yearly', label: 'Vulnerabilities patched' },
      { id: 'cve-mitigations', label: 'Mitigated exposures' },
    ],
  },
];

interface NavigationShellProps {
  mode: 'dark' | 'light';
  onToggleMode: () => void;
  onOpenAppendix: () => void;
}

export function NavigationShell({ mode, onToggleMode, onOpenAppendix }: NavigationShellProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tocVisible, setTocVisible] = useState(false);
  const [activeId, setActiveId] = useState<string>('delivery');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const allIds = TOC_SECTIONS.flatMap((c) => [c.id, ...c.subs.map((s) => s.id)]);

    const onScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0);
      setTocVisible(scrollY > window.innerHeight * 0.72);

      let current = TOC_SECTIONS[0].id;
      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.36) {
            current = id;
          }
        }
      }
      setActiveId(current);

      const pitchEl = document.getElementById('scene-pitch');
      const eclipseEl = document.getElementById('scene-eclipse');
      const sunsetEl = document.getElementById('scene-sunset');
      const mid = window.innerHeight * 0.45;

      const inView = (el: HTMLElement | null) => {
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= mid && r.bottom >= mid;
      };

      if (inView(pitchEl)) {
        document.body.setAttribute('data-scene', 'pitch');
      } else if (inView(eclipseEl)) {
        document.body.setAttribute('data-scene', 'eclipse');
      } else if (inView(sunsetEl)) {
        document.body.setAttribute('data-scene', 'sunset');
      } else {
        document.body.removeAttribute('data-scene');
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeChapterIdx = TOC_SECTIONS.findIndex(
    (c) => c.id === activeId || c.subs.some((s) => s.id === activeId)
  );
  const railTopPct = activeChapterIdx >= 0 ? (activeChapterIdx / TOC_SECTIONS.length) * 100 : 0;
  const railHeightPct = 100 / TOC_SECTIONS.length;

  const ringRadius = 18;
  const ringCirc = 2 * Math.PI * ringRadius;
  const ringOffset = ringCirc * (1 - scrollProgress);

  return (
    <>
      {/* Mobile-Only Sticky Bar (Hidden on Desktop >= 1200px) */}
      <header className="yir-mobile-bar">
        <button
          type="button"
          className="yir-mobile-bar__menu-btn"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open Contents"
        >
          <Menu size={18} />
          <span style={{ fontSize: 13 }}>Contents</span>
        </button>

        <a href="#top" className="yir-mobile-bar__brand">
          <span>
            {companyStats.company.brandName}{' '}
            <span className="yir-otp__brand-sub">· {companyStats.company.productLabel}</span>
          </span>
        </a>

        <button
          type="button"
          className="yir-theme-btn"
          onClick={onToggleMode}
          aria-label="Toggle color theme"
        >
          {mode === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
        </button>
      </header>

      {/* Desktop Left Sticky TOC (Appears after Hero, includes brand lockup — no top navbar) */}
      <aside className={`yir-otp ${tocVisible ? 'is-visible' : ''}`} aria-label="Table of contents">
        <a href="#top" className="yir-otp__brand">
          <svg width="20" height="14" viewBox="0 0 24 16" fill="none" aria-hidden="true">
            <path
              d="M19.5 13.5H5.2C2.9 13.5 1 11.7 1 9.4C1 7.4 2.5 5.7 4.4 5.4C5.2 2.8 7.6 1 10.5 1C13.6 1 16.2 3.2 16.8 6.1C17.2 6 17.7 5.9 18.2 5.9C20.8 5.9 23 8 23 10.6C23 12.2 21.4 13.5 19.5 13.5Z"
              fill="#ff5e1f"
            />
          </svg>
          <span>
            {companyStats.company.brandName}{' '}
            <span className="yir-otp__brand-sub">{companyStats.company.productLabel}</span>
          </span>
        </a>

        <div className="yir-otp__label">CONTENTS</div>
        <nav className="yir-otp__nav">
          <div className="yir-otp__rail">
            <div
              className="yir-otp__rail-fill"
              style={{ top: `${railTopPct}%`, height: `${railHeightPct}%` }}
            />
          </div>

          {TOC_SECTIONS.map((ch) => {
            const isChActive =
              ch.id === activeId || ch.subs.some((sub) => sub.id === activeId);
            return (
              <div key={ch.id} style={{ marginBottom: 8 }}>
                <a
                  href={`#${ch.id}`}
                  className={`yir-otp__chapter ${isChActive ? 'is-active' : ''}`}
                >
                  <span className="yir-otp__num">{ch.num}</span>
                  {ch.title}
                </a>
                {ch.subs.map((sub) => (
                  <a
                    key={sub.id}
                    href={`#${sub.id}`}
                    className={`yir-otp__sub ${activeId === sub.id ? 'is-active' : ''}`}
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            );
          })}

          <button
            type="button"
            onClick={onOpenAppendix}
            className="yir-otp__chapter"
            style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 4 }}
          >
            Appendix <ArrowUpRight size={13} />
          </button>
        </nav>

        <div className="yir-otp__controls">
          <span className="yir-pill-select">
            <Globe size={13} />
            <span>{companyStats.company.year} Report</span>
          </span>
          <button
            type="button"
            className="yir-theme-btn"
            onClick={onToggleMode}
            title={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}
          >
            {mode === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="yir-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <div className="yir-drawer" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <span className="yir-otp__label" style={{ marginBottom: 0 }}>CONTENTS</span>
              <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu">
                <X size={18} />
              </button>
            </div>
            {TOC_SECTIONS.map((ch) => (
              <div key={ch.id} style={{ marginBottom: 12 }}>
                <a
                  href={`#${ch.id}`}
                  className="yir-otp__chapter"
                  onClick={() => setDrawerOpen(false)}
                >
                  <span className="yir-otp__num">{ch.num}</span>
                  {ch.title}
                </a>
                {ch.subs.map((sub) => (
                  <a
                    key={sub.id}
                    href={`#${sub.id}`}
                    className="yir-otp__sub"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {sub.label}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Floating Back-to-Top Button */}
      {scrollProgress > 0.06 && (
        <button
          type="button"
          className="yir-backtotop"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            style={{ position: 'absolute', inset: 0, transform: 'rotate(-90deg)' }}
          >
            <circle
              cx="22"
              cy="22"
              r={ringRadius}
              fill="none"
              stroke="var(--mk-line)"
              strokeWidth="2"
            />
            <circle
              cx="22"
              cy="22"
              r={ringRadius}
              fill="none"
              stroke="var(--mk-accent)"
              strokeWidth="2.2"
              strokeDasharray={ringCirc}
              strokeDashoffset={ringOffset}
              strokeLinecap="round"
            />
          </svg>
          <ArrowUp size={16} />
        </button>
      )}
    </>
  );
}
