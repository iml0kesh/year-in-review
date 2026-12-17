import { useState } from 'react';
import { Info, X } from 'lucide-react';

interface SectionToolbarProps {
  title: string;
  methodology?: string;
  rightSlot?: React.ReactNode;
}

export function SectionToolbar({ title, methodology, rightSlot }: SectionToolbarProps) {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <>
      <div className="yir-sec-head">
        <div className="yir-sec-title-group">
          <h3 className="yir-h3">{title}</h3>
          {methodology && (
            <button
              type="button"
              className="yir-icon-btn"
              title="Data note"
              onClick={() => setShowInfo(true)}
              aria-label={`Methodology for ${title}`}
            >
              <Info size={15} />
            </button>
          )}
        </div>

        {rightSlot && <div>{rightSlot}</div>}
      </div>

      {showInfo && methodology && (
        <div className="yir-modal-backdrop" onClick={() => setShowInfo(false)}>
          <div className="yir-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span className="mono" style={{ fontSize: 12, color: 'var(--mk-accent)', textTransform: 'uppercase' }}>
                Data Note · {title}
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
              Editable in: <span style={{ color: 'var(--mk-accent)' }}>src/data/companyStats.ts</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
