import { ArrowRight, ArrowUpRight, Globe, Shield, Terminal, X } from 'lucide-react';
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
            <h2 className="yir-closer__title">Same energy into 2027</h2>
            <p style={{ margin: 0, maxWidth: 480, color: 'var(--www-text-2)', fontSize: 16, lineHeight: '24px' }}>
              What a year it has been. Thank you to every squad across SecOps, Vulnerability Management, and our client partners for the ownership and resilience shown all year — let&apos;s bring the exact same energy into 2027.
            </p>
            <button type="button" className="yir-cta-pill" onClick={onOpenAppendix}>
              <span>View 2026 Metrics Appendix</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <div className="yir-closer__right">
            <div className="yir-closer__card">
              <h3 className="yir-h3" style={{ fontSize: 22, marginBottom: 10 }}>
                Appendix &amp; Data File
              </h3>
              <p style={{ margin: '0 0 14px', color: 'var(--www-text-2)', fontSize: 14 }}>
                Update exact story points, Prod/Non-Prod change counts, and VIT numbers in{' '}
                <code className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)' }}>
                  src/data/companyStats.ts
                </code>.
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
                <span>Open summary schema</span>
                <ArrowRight size={14} />
              </button>
            </div>

            <div className="yir-closer__card">
              <h3 className="yir-h3" style={{ fontSize: 22, marginBottom: 10 }}>
                Looking ahead to 2027
              </h3>
              <p style={{ margin: '0 0 14px', color: 'var(--www-text-2)', fontSize: 14 }}>
                Faster Critical VIT closure, zero-impact Prod releases, and continued operational excellence across every sprint.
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
            <a href="#top" className="yir-social-btn" aria-label="SecOps Portal">
              <Shield size={15} />
            </a>
            <a href="#top" className="yir-social-btn" aria-label="Telemetry CLI">
              <Terminal size={15} />
            </a>
            <a href="#top" className="yir-social-btn" aria-label="Overview">
              <Globe size={15} />
            </a>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 18px', alignItems: 'center' }}>
            <span>{companyStats.company.copyright}</span>
            <a href="#delivery">Story Points</a>
            <a href="#ai-automation">Changes</a>
            <a href="#architecture">VITs &amp; Vulns</a>
            <a href="#reliability">Incidents</a>
            <a href="#security">Patching &amp; CVEs</a>
          </div>
        </footer>
      </div>

      {/* Appendix Modal */}
      {appendixOpen && (
        <div className="yir-modal-backdrop" onClick={onCloseAppendix}>
          <div className="yir-modal" style={{ maxWidth: 680, maxHeight: '85vh', overflowY: 'auto' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <span className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)' }}>
                APPENDIX · WIPRO × nbn AUSTRALIA SECOPS
              </span>
              <button type="button" onClick={onCloseAppendix} aria-label="Close appendix">
                <X size={18} />
              </button>
            </div>
            <h3 className="yir-h3" style={{ marginBottom: 12 }}>
              2026 Appendix &amp; Data Mapping
            </h3>
            <p style={{ color: 'var(--www-text-2)', marginBottom: 16 }}>
              Replace the placeholder telemetry in{' '}
              <code className="mono" style={{ color: 'var(--mk-accent)' }}>src/data/companyStats.ts</code>{' '}
              with your Jira sprint exports, ServiceNow Prod/Non-Prod change counts, SOAR metrics, and vulnerability totals.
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
companyStats.company.heroHighlights   // Story points, Prod/Non-Prod changes, Success rate, VITs
companyStats.chapter01.milestones       // Monthly deliveries with story points & Prod/Non-Prod tags
companyStats.chapter01.leaderboardTabs  // Top Sprints, Epics & Squads
companyStats.chapter02.flow / readin..  // Non-Prod -> Prod CRQs, success rates & CAB KPIs
companyStats.chapter03.services         // VIT closures by category, SLA % & median age
companyStats.chapter04.incidents        // Prod & Non-Prod incidents by root cause
companyStats.chapter05.yearlyVulns      // Annual VIT/CVE closures & top remediated families`}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
