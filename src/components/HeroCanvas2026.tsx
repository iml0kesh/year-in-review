import { useEffect, useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { companyStats } from '../data/companyStats';

// 13 rows x 10 cols per digit for crisp silhouettes with zero text overlap
const DIGIT_BITMAPS: Record<string, string[]> = {
  '2': [
    '0011111100',
    '0111111110',
    '1110000111',
    '1100000111',
    '0000001110',
    '0000011100',
    '0000111000',
    '0001110000',
    '0011100000',
    '0111000000',
    '1110000000',
    '1111111111',
    '1111111111',
  ],
  '0': [
    '0011111100',
    '0111111110',
    '1110000111',
    '1110000111',
    '1110001111',
    '1110011111',
    '1110110111',
    '1111100111',
    '1111000111',
    '1110000111',
    '1110000111',
    '0111111110',
    '0011111100',
  ],
  '6': [
    '0011111100',
    '0111111110',
    '1110000110',
    '1110000000',
    '1110000000',
    '1111111100',
    '1111111110',
    '1110000111',
    '1110000111',
    '1110000111',
    '1110000111',
    '0111111110',
    '0011111100',
  ],
};

interface MatrixSpan {
  x: number;
  y: number;
  maxW: number;
  text: string;
  phase: number;
  rowRatio: number;
}

export function HeroCanvas2026() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const tokens = companyStats.company.matrixTokens;
    const yearStr = String(companyStats.company.year);

    let spans: MatrixSpan[] = [];

    const buildSpans = (width: number, height: number) => {
      spans = [];
      const digits = yearStr.split('');
      const colsPerDigit = 10;
      const rows = 13;
      const gapCols = 2.2;
      const totalCols = digits.length * colsPerDigit + (digits.length - 1) * gapCols;
      const cellW = width / totalCols;
      const cellH = height / rows;
      const fontSize = Math.max(8, Math.min(11, width / 84));
      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

      let tokenIndex = 0;
      digits.forEach((digit, dIdx) => {
        const bitmap = DIGIT_BITMAPS[digit] ?? DIGIT_BITMAPS['0'];
        const colOffset = dIdx * (colsPerDigit + gapCols);

        for (let r = 0; r < rows; r++) {
          const rowStr = bitmap[r];
          let c = 0;
          while (c < colsPerDigit) {
            if (rowStr[c] !== '1') {
              c++;
              continue;
            }
            const start = c;
            while (c < colsPerDigit && rowStr[c] === '1') {
              c++;
            }
            const runLen = c - start;
            // Split wide runs (e.g. top/bottom bars) into 2 balanced segments for dense Cloudflare Radar texture
            const subSpans: [number, number][] =
              runLen >= 7
                ? [
                    [start, start + Math.floor(runLen / 2)],
                    [start + Math.floor(runLen / 2), c],
                  ]
                : [[start, c]];

            for (const [s0, s1] of subSpans) {
              const spanW = (s1 - s0) * cellW - 4;
              const centerX = (colOffset + (s0 + s1) / 2) * cellW;
              const centerY = (r + 0.5) * cellH;
              const rawToken = tokens[tokenIndex % tokens.length];
              tokenIndex++;

              // Trim token cleanly if narrower than spanW
              let text = rawToken;
              while (text.length > 2 && ctx.measureText(text).width > Math.max(18, spanW)) {
                text = text.slice(0, -1);
              }

              spans.push({
                x: centerX,
                y: centerY,
                maxW: Math.max(18, spanW),
                text,
                phase: (dIdx * 1.3 + r * 0.3 + s0 * 0.4) % (Math.PI * 2),
                rowRatio: r / (rows - 1),
              });
            }
          }
        }
      });
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSpans(rect.width, rect.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time: number) => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      ctx.clearRect(0, 0, w, h);

      const fontSize = Math.max(8, Math.min(11, w / 84));
      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const t = time * 0.0016;
      const ptr = pointerRef.current;

      for (let i = 0; i < spans.length; i++) {
        const span = spans[i];
        const pulse = 0.5 + 0.5 * Math.sin(t + span.phase);

        let boost = 0;
        if (ptr.active) {
          const dist = Math.hypot(ptr.x - span.x, ptr.y - span.y);
          if (dist < 110) {
            boost = (1 - dist / 110) * 0.55;
          }
        }

        const alpha = Math.min(1, 0.5 + pulse * 0.4 + boost);
        const r = 255;
        const g = Math.round(98 + (1 - span.rowRatio) * 84 + boost * 55);
        const b = Math.round(31 + pulse * 28 + boost * 65);

        ctx.fillStyle = `rgba(${r}, ${Math.min(255, g)}, ${Math.min(255, b)}, ${alpha})`;
        ctx.fillText(span.text, span.x, span.y, span.maxW);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section className="yir-hero" id="top">
      <div className="yir-hero__inner">
        <h1 className="yir-hero__title">{companyStats.company.heroTitle}</h1>

        <div
          className="yir-hero__canvas-wrap"
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              active: true,
            };
          }}
          onMouseLeave={() => {
            pointerRef.current.active = false;
          }}
        >
          <canvas
            ref={canvasRef}
            className="yir-hero__canvas"
            aria-label={`${companyStats.company.year} Engineering Year in Review`}
          />
        </div>

        <p className="yir-hero__subtitle">{companyStats.company.heroSubtitle}</p>

        <div className="yir-hero__meta">
          {companyStats.company.heroHighlights.map((stat) => (
            <span key={stat.label}>
              <strong>{stat.value}</strong> {stat.label}
            </span>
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
