import { useState } from 'react';
import { Info, Share2, Maximize2, MoreHorizontal, Check, X } from 'lucide-react';

interface SectionToolbarProps {
  title: string;
  methodology: string;
  anchorId: string;
  rightSlot?: React.ReactNode;
}

export function SectionToolbar({ title, methodology, anchorId, rightSlot }: SectionToolbarProps) {
  const [showInfo, setShowInfo] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    const url = `${window.location.origin}${window.location.pathname}#${anchorId}`;
    navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <div className="yir-sec-head">
        <div className="yir-sec-title-group">
          <h3 className="yir-h3">{title}</h3>
          <div className="yir-actions">
            <button
              type="button"
              className="yir-icon-btn"
              title="Methodology & data source"
              onClick={() => setShowInfo(true)}
            >
              <Info size={15} />
            </button>
            <button
              type="button"
              className="yir-icon-btn"
              title="Copy section link"
              onClick={handleShare}
            >
              {copied ? <Check size={15} color="#22c55e" /> : <Share2 size={15} />}
            </button>
            <button
              type="button"
              className="yir-icon-btn"
              title="View section details"
              onClick={() => setShowInfo(true)}
            >
              <Maximize2 size={14} />
            </button>
            <button
              type="button"
              className="yir-icon-btn"
              title="More options"
              onClick={() => setShowInfo(true)}
            >
              <MoreHorizontal size={15} />
            </button>
          </div>
        </div>

        {rightSlot && <div>{rightSlot}</div>}
      </div>

      {showInfo && (
        <div className="yir-modal-backdrop" onClick={() => setShowInfo(false)}>
          <div className="yir-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)', textTransform: 'uppercase' }}>
                Methodology · {title}
              </span>
              <button type="button" onClick={() => setShowInfo(false)} aria-label="Close">
                <X size={18} />
              </button>
            </div>
            <p style={{ margin: '0 0 16px', color: 'var(--www-text-2)', lineHeight: '22px' }}>
              {methodology}
            </p>
            <div
              style={{
                padding: '10px 14px',
                borderRadius: 6,
                background: 'var(--mk-surface)',
                border: '1px solid var(--mk-line)',
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color: 'var(--mk-fg)',
              }}
            >
              Edit data source in: <span style={{ color: 'var(--mk-accent)' }}>src/data/companyStats.ts</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
