import { ArrowRight, ArrowUpRight, Github, Globe, Linkedin, Terminal, X } from 'lucide-react';
import { companyStats } from '../data/companyStats';

interface CloserFooterProps {
  appendixOpen: boolean;
  onOpenAppendix: () => void;
  onCloseAppendix: () => void;
}

export function CloserFooter({
  appendixOpen,
  onOpenAppendix,
  onCloseAppendix,
}: CloserFooterProps) {
  return (
    <div className="yir-chapter-wrap">
      <div className="yir-container">
        {/* Asymmetric Closer */}
        <section className="yir-closer" id="appendix">
          <div className="yir-closer__left">
            <h2 className="yir-closer__title">See what&apos;s happening now</h2>
            <p style={{ margin: 0, maxWidth: 440, color: 'var(--www-text-2)', fontSize: 16, lineHeight: '24px' }}>
              The year is over, but our deploys never stop. Plug in your live Jira, Linear, and GitHub metrics in{' '}
              <code className="mono" style={{ fontSize: 13, color: 'var(--mk-accent)' }}>
                src/data/companyStats.ts
              </code>
              .
            </p>
            <button type="button" className="yir-cta-pill" onClick={onOpenAppendix}>
              <span>Inspect Data Schema</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="yir-closer__right">
            <div className="yir-closer__card">
              <h3 className="yir-h3" style={{ fontSize: 22, marginBottom: 10 }}>
                Appendix
              </h3>
              <p style={{ margin: '0 0 14px', color: 'var(--www-text-2)', fontSize: 14 }}>
                Raw sprint counts, story point totals, and methodology notes across all five chapters.
              </p>
              <button
                type="button"
                onClick={onOpenAppendix}
                style={{
                  color: 'var(--mk-accent)',
                  fontSize: 14,
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>Read the appendix</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="yir-closer__card">
              <h3 className="yir-h3" style={{ fontSize: 22, marginBottom: 10 }}>
                On the engineering blog
              </h3>
              <p style={{ margin: '0 0 14px', color: 'var(--www-text-2)', fontSize: 14 }}>
                Customize this section to link to your company&apos;s annual engineering retrospective post.
              </p>
              <a
                href="#top"
                style={{
                  color: 'var(--mk-accent)',
                  fontSize: 14,
                  fontWeight: 500,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>Back to top</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </section>

        {/* Bottom Footer */}
        <footer className="yir-footer">
          <div className="yir-footer__socials">
            <a href="#top" className="yir-social-btn" aria-label="GitHub">
              <Github size={15} />
            </a>
            <a href="#top" className="yir-social-btn" aria-label="Engineering Portal">
              <Terminal size={15} />
            </a>
            <a href="#top" className="yir-social-btn" aria-label="LinkedIn">
              <Linkedin size={15} />
            </a>
            <a href="#top" className="yir-social-btn" aria-label="Website">
              <Globe size={15} />
            </a>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', alignItems: 'center' }}>
            <span>{companyStats.company.copyright}</span>
            <a href="#delivery">Delivery</a>
            <a href="#ai-automation">AI &amp; Bots</a>
            <a href="#architecture">Architecture</a>
            <a href="#reliability">Reliability</a>
            <a href="#security">Security</a>
          </div>
        </footer>
      </div>

      {/* Appendix & Data Schema Modal */}
      {appendixOpen && (
        <div className="yir-modal-backdrop" onClick={onCloseAppendix}>
          <div className="yir-modal" style={{ maxWidth: 680, maxHeight: '85vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)' }}>
                APPENDIX · COMPANY TELEMETRY SUMMARY
              </span>
              <button type="button" onClick={onCloseAppendix} aria-label="Close appendix">
                <X size={18} />
              </button>
            </div>
            <h3 className="yir-h3" style={{ marginBottom: 12 }}>
              2026 Appendix &amp; Data Mapping
            </h3>
            <p style={{ color: 'var(--www-text-2)', marginBottom: 16 }}>
              All charts, leaderboards, and deep dives are driven by a single typed data object in{' '}
              <code className="mono" style={{ color: 'var(--mk-accent)' }}>src/data/companyStats.ts</code>. Update those arrays with exports from Jira, Linear, GitHub, PagerDuty, and Dependabot/Snyk.
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10, marginBottom: 16 }}>
              {companyStats.company.heroHighlights.map((h) => (
                <div
                  key={h.label}
                  style={{
                    padding: '12px 14px',
                    borderRadius: 8,
                    background: 'var(--mk-surface)',
                    border: '1px solid var(--mk-line)',
                  }}
                >
                  <div className="mono" style={{ fontSize: 20, color: 'var(--mk-fg-strong)' }}>{h.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--www-text-3)' }}>{h.label}</div>
                </div>
              ))}
            </div>
            <pre
              className="mono"
              style={{
                margin: 0,
                padding: 14,
                borderRadius: 8,
                background: 'var(--mk-surface)',
                border: '1px solid var(--mk-line)',
                fontSize: 11,
                lineHeight: '17px',
                overflowX: 'auto',
                color: 'var(--www-text-2)',
              }}
            >
{`// src/data/companyStats.ts
companyStats.company.heroHighlights   // Top KPI strip (Story points, PRs, Deploys, SLA)
companyStats.chapter01.milestones       // Mosaic tiles (Jan–Nov epics & ticket IDs)
companyStats.chapter01.leaderboardTabs  // Top 10 Epics, Sprints & Releases
companyStats.chapter02.flow / aiTabs    // AI vs Human commits & top LLM models
companyStats.chapter03.services         // Production services map & p99 latency
companyStats.chapter04.incidents        // Incident map, causes & MTTR
companyStats.chapter05.yearlyVulns      // CVE severity breakdown & patch heatmap`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
