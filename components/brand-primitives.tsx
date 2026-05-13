import type { CSSProperties } from 'react';

export function Starburst({
  size = 220, color = '#e8612e', count = 24, opacity = 1, style,
}: {
  size?: number; color?: string; count?: number; opacity?: number; style?: CSSProperties;
}) {
  const r = size / 2;
  return (
    <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} style={style} aria-hidden>
      <g opacity={opacity}>
        {Array.from({ length: count }).map((_, i) => {
          const a = (i / count) * Math.PI * 2;
          return (
            <line key={i}
              x1={r + Math.cos(a) * r * 0.42} y1={r + Math.sin(a) * r * 0.42}
              x2={r + Math.cos(a) * r * 0.98} y2={r + Math.sin(a) * r * 0.98}
              stroke={color} strokeWidth={3} strokeLinecap="round"
            />
          );
        })}
        <circle cx={r} cy={r} r={r * 0.35} fill={color} />
      </g>
    </svg>
  );
}

export function Halftone({
  opacity = 0.18, color = '0,0,0', size = 4, style,
}: {
  opacity?: number; color?: string; size?: number; style?: CSSProperties;
}) {
  return (
    <div aria-hidden style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      background: `radial-gradient(rgba(${color},0.55) 0.6px, transparent 1.1px) 0 0 / ${size}px ${size}px`,
      opacity, mixBlendMode: 'multiply', ...style,
    }} />
  );
}

export function HoloBar({ height = 6 }: { height?: number }) {
  return (
    <div style={{
      height,
      background: 'linear-gradient(90deg, #c8f0e0, #b9e4ee, #d8c4f0, #fbd7e8, #ffe9c2, #c8e7d6, #b9d8ee)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 2px, transparent 2px 10px)',
        mixBlendMode: 'screen',
      }} />
    </div>
  );
}

export function Burst({
  text, color = '#e8612e', textColor = '#0d1116', size = 160, rotation = -8, style,
}: {
  text: string; color?: string; textColor?: string; size?: number; rotation?: number; style?: CSSProperties;
}) {
  const pts = Array.from({ length: 24 }).map((_, i) => {
    const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 96 : 70;
    return `${100 + Math.cos(a) * r},${100 + Math.sin(a) * r}`;
  }).join(' ');
  return (
    <div aria-hidden style={{ position: 'absolute', width: size, height: size, transform: `rotate(${rotation}deg)`, ...style }}>
      <svg viewBox="0 0 200 200" width={size} height={size} style={{ position: 'absolute', inset: 0 }}>
        <polygon points={pts} fill={color} stroke="#0d1116" strokeWidth="3" strokeLinejoin="miter" />
      </svg>
      <div style={{
        position: 'absolute', inset: 0, display: 'grid', placeItems: 'center',
        fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
        fontSize: size * 0.22, color: textColor, textShadow: '2px 2px 0 rgba(0,0,0,0.2)',
        letterSpacing: '0.03em', textAlign: 'center', padding: 20, lineHeight: 0.95,
      }}>{text}</div>
    </div>
  );
}

export function Bubble({ text, style }: { text: string; style?: CSSProperties }) {
  return (
    <div style={{
      position: 'absolute', background: '#fef4d8', color: '#0d1116',
      padding: '14px 18px', border: '3px solid #0d1116',
      fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
      fontSize: 14, boxShadow: '4px 4px 0 #0d1116', maxWidth: 260, lineHeight: 1.15,
      ...style,
    }}>
      {text}
      <div style={{
        position: 'absolute', left: 24, bottom: -16, width: 0, height: 0,
        borderLeft: '12px solid transparent', borderRight: '12px solid transparent',
        borderTop: '16px solid #fef4d8', filter: 'drop-shadow(0 3px 0 #0d1116)',
      }} />
    </div>
  );
}

export function SiteNav() {
  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 50, background: '#0d1116', borderBottom: '1px solid #2a3340' }}>
      <HoloBar height={4} />
      <div style={{
        maxWidth: 1320, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '16px 36px', color: '#fef4d8',
      }}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 14, textDecoration: 'none', color: 'inherit' }}>
          <div style={{
            width: 38, height: 38, background: '#e8612e',
            clipPath: 'polygon(50% 0,100% 30%,80% 100%,20% 100%,0 30%)',
            display: 'grid', placeItems: 'center', color: '#0d1116',
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 18,
          }}>R</div>
          <div>
            <div style={{ fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif', fontSize: 22, letterSpacing: '0.04em', lineHeight: 1 }}>
              ROSTER<span style={{ color: '#e8612e' }}>.</span>EXE
            </div>
            <div style={{ fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace', fontSize: 9, letterSpacing: '0.32em', color: '#6e7d8c', marginTop: 2 }}>
              CAREERS, BUT FUN
            </div>
          </div>
        </a>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 24, fontFamily: 'var(--font-oswald), "Oswald", sans-serif', fontSize: 13, letterSpacing: '0.22em', textTransform: 'uppercase' }}>
          <a href="/#how" style={{ color: '#fef4d8', textDecoration: 'none' }}>How it works</a>
          <a href="/#roster" style={{ color: '#fef4d8', textDecoration: 'none' }}>Roster</a>
          <a href="/#pack" style={{ color: '#fef4d8', textDecoration: 'none' }}>Packs</a>
          <a href="/forge" style={{
            background: '#e8612e', color: '#0d1116',
            border: '2px solid #0d1116',
            boxShadow: '3px 3px 0 #fef4d8, 3px 3px 0 1px #0d1116',
            padding: '8px 18px',
            fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
            fontSize: 13, letterSpacing: '0.1em', textDecoration: 'none',
          }}>MINT MINE →</a>
        </nav>
      </div>
    </header>
  );
}
