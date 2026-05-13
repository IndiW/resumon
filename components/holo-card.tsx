'use client';

import React from 'react';

const W = 340;
const H = 470;
const BORDER = 16;

const HOLO = `linear-gradient(135deg,
  #c8f0e0 0%, #b9e4ee 18%, #d8c4f0 36%, #fbd7e8 54%,
  #ffe9c2 72%, #c8e7d6 88%, #b9d8ee 100%)`;

export type HoloPalette = {
  sky: string;
  ground: string;
  accent: string;
  tag?: string;
};

export type HoloMotif = 'compiler' | 'wizard' | 'git' | 'nullptr' | 'baron' | 'regex';

export type HCardData = {
  setCode?: string;
  name: string;
  subtitle: string;
  motif: HoloMotif;
  palette: HoloPalette;
  cardNo?: string;
  ability?: string;
};

function Halftone({ opacity = 0.18 }: { opacity?: number }) {
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      background: 'radial-gradient(rgba(0,0,0,0.55) 0.7px, transparent 1.2px) 0 0 / 5px 5px',
      opacity, mixBlendMode: 'multiply',
    }} />
  );
}

function Stripes() {
  return (
    <div style={{
      position: 'absolute', inset: 0, pointerEvents: 'none',
      backgroundImage: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0 2px, transparent 2px 26px)',
      mixBlendMode: 'screen',
    }} />
  );
}

function Motif({ type, palette }: { type: HoloMotif; palette: HoloPalette }) {
  const s: React.CSSProperties = { position: 'absolute', inset: 0 };
  if (type === 'nullptr') return (
    <svg viewBox="0 0 340 360" style={s}>
      <circle cx="170" cy="170" r="110" fill="#000" />
      <circle cx="170" cy="170" r="90" fill={palette.accent} />
      <rect x="160" y="120" width="20" height="80" fill="#000" />
      <circle cx="170" cy="220" r="11" fill="#000" />
      <circle cx="60" cy="280" r="22" fill="#f4d680" stroke="#000" strokeWidth="3" />
      <circle cx="280" cy="280" r="22" fill="#f4d680" stroke="#000" strokeWidth="3" />
    </svg>
  );
  if (type === 'compiler') return (
    <svg viewBox="0 0 340 360" style={s}>
      <g stroke="#000" strokeWidth="3">
        <circle cx="120" cy="160" r="70" fill={palette.accent} />
        <circle cx="120" cy="160" r="22" fill="#fff" />
        {Array.from({ length: 8 }).map((_, i) => {
          const a = i * Math.PI / 4;
          return <rect key={i} x={120 + Math.cos(a) * 80 - 10} y={160 + Math.sin(a) * 80 - 10} width="20" height="20" fill={palette.accent} transform={`rotate(${i * 45} ${120 + Math.cos(a) * 80} ${160 + Math.sin(a) * 80})`} />;
        })}
        <circle cx="240" cy="240" r="50" fill="#f4d680" />
        <circle cx="240" cy="240" r="14" fill="#fff" />
        {Array.from({ length: 6 }).map((_, i) => {
          const a = i * Math.PI / 3;
          return <rect key={i} x={240 + Math.cos(a) * 58 - 7} y={240 + Math.sin(a) * 58 - 7} width="14" height="14" fill="#f4d680" transform={`rotate(${i * 60} ${240 + Math.cos(a) * 58} ${240 + Math.sin(a) * 58})`} />;
        })}
      </g>
    </svg>
  );
  if (type === 'git') return (
    <svg viewBox="0 0 340 360" style={s}>
      <g stroke="#000" strokeWidth="3" fill="none">
        <path d="M50 320 L50 80" />
        <path d="M50 200 C 50 160, 170 180, 170 140 L 170 80" />
        <path d="M170 240 C 170 200, 290 220, 290 180 L 290 80" />
      </g>
      {([[50,80],[50,200],[50,320],[170,80],[170,140],[170,240],[290,80],[290,180]] as [number,number][]).map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="14" fill={i % 3 === 0 ? palette.accent : '#f4d680'} stroke="#000" strokeWidth="3" />
      ))}
    </svg>
  );
  if (type === 'wizard') return (
    <svg viewBox="0 0 340 360" style={s}>
      <g stroke="#000" strokeWidth="3">
        <rect x="155" y="120" width="12" height="200" fill="#7a4a2a" />
        <path d="M161 80 L191 120 L161 100 L131 120 Z" fill={palette.accent} />
        <circle cx="161" cy="110" r="34" fill={palette.accent} />
        <path d="M161 80 L172 105 L198 108 L178 124 L184 150 L161 137 L138 150 L144 124 L124 108 L150 105 Z" fill="#f4d680" />
      </g>
      {([[80,90],[250,100],[60,180],[280,200],[100,260],[260,290]] as [number,number][]).map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="6" fill="#fff" stroke="#000" strokeWidth="2" />
      ))}
    </svg>
  );
  if (type === 'baron') return (
    <svg viewBox="0 0 340 360" style={s}>
      <g stroke="#000" strokeWidth="3">
        <rect x="80" y="60" width="180" height="290" fill={palette.accent} />
        {Array.from({ length: 9 }).map((_, i) => (
          <g key={i}>
            <rect x="95" y={75 + i * 30} width="150" height="22" fill="#fff" />
            <circle cx="108" cy={86 + i * 30} r="4" fill="#77cc22" />
            <circle cx="122" cy={86 + i * 30} r="4" fill="#f4d680" />
            <rect x="140" y={82 + i * 30} width="90" height="8" fill="#000" opacity="0.2" />
          </g>
        ))}
        <path d="M80 60 L80 30 L260 30 L260 60" fill="#000" />
      </g>
    </svg>
  );
  if (type === 'regex') return (
    <svg viewBox="0 0 340 360" style={s}>
      <g stroke="#000" strokeWidth="4" fill="none">
        <path d="M40 320 C 80 200, 240 280, 280 160 C 300 100, 200 60, 140 120 C 100 160, 200 240, 240 200" />
        <path d="M150 130 C 130 200, 200 220, 230 180" stroke={palette.accent} strokeWidth="6" />
      </g>
      <circle cx="40" cy="320" r="10" fill="#000" />
      <circle cx="240" cy="200" r="10" fill={palette.accent} stroke="#000" strokeWidth="3" />
    </svg>
  );
  return null;
}

export default function HoloCard({
  setCode = 'TYSO', name, subtitle, motif, palette,
  cardNo = '001/050', ability,
}: HCardData) {
  const tag = palette.tag ?? '#e8612e';
  return (
    <div style={{
      width: W, height: H, borderRadius: 18, position: 'relative',
      background: HOLO, padding: BORDER, overflow: 'hidden',
      boxShadow: '0 30px 60px -20px rgba(0,0,0,0.55), 0 0 0 1px rgba(0,0,0,0.4)',
      fontFamily: 'var(--font-dm-sans), "DM Sans", system-ui, sans-serif',
      flexShrink: 0,
    }}>
      <Stripes />
      <Halftone opacity={0.08} />
      <div style={{ position: 'absolute', inset: BORDER, background: '#0a0a0a', borderRadius: 6, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.08)' }} />
      <div style={{ position: 'absolute', left: BORDER + 8, right: BORDER + 8, top: BORDER + 8, bottom: BORDER + 8, overflow: 'hidden', borderRadius: 2 }}>
        {/* Art */}
        <div style={{ position: 'absolute', inset: 0, background: palette.sky, overflow: 'hidden' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '45%', background: palette.ground }} />
          <Motif type={motif} palette={palette} />
          <Halftone opacity={0.12} />
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            backgroundImage: 'repeating-linear-gradient(115deg, rgba(0,0,0,0.08) 0 1px, transparent 1px 18px)',
          }} />
          <div style={{
            position: 'absolute', left: 14, bottom: 70,
            fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
            fontSize: 9, letterSpacing: '0.18em', color: 'rgba(0,0,0,0.45)',
            textTransform: 'uppercase', transform: 'rotate(-90deg)', transformOrigin: 'left bottom',
          }}>{subtitle}</div>
        </div>
        {/* Set tag */}
        <div style={{
          position: 'absolute', right: 0, top: 0, width: 140, height: 44,
          background: tag,
          clipPath: 'polygon(28% 0, 100% 0, 100% 100%, 0 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 14,
          fontFamily: 'var(--font-oswald), "Oswald", sans-serif',
          fontWeight: 500, fontSize: 16, letterSpacing: '0.16em', color: '#fff',
        }}>{setCode}</div>
        {/* Name plate */}
        <div style={{
          position: 'absolute', left: -2, bottom: ability ? 22 : -8,
          fontFamily: 'var(--font-bowlby), "Bowlby One SC", sans-serif',
          fontSize: 44, lineHeight: 0.95, textTransform: 'uppercase',
          color: '#f7d33b', WebkitTextStroke: '1px #000',
          textShadow: '4px 4px 0 #c0312a, 4px 4px 0 1px #000',
          padding: '0 10px', maxWidth: '82%',
        }}>{name}</div>
        {/* Card number */}
        <div style={{
          position: 'absolute', right: 8, bottom: ability ? 28 : 8,
          fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
          fontSize: 9, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.85)',
          background: 'rgba(0,0,0,0.55)', padding: '3px 6px', borderRadius: 2,
        }}>{cardNo}</div>
        {/* Ability strip */}
        {ability && (
          <div style={{
            position: 'absolute', left: 0, right: 0, bottom: 0,
            background: '#0a0a0a', color: '#fff',
            fontFamily: 'var(--font-jetbrains-mono), "JetBrains Mono", monospace',
            fontSize: 9, letterSpacing: '0.06em', padding: '5px 10px',
            borderTop: `2px solid ${tag}`,
            display: 'flex', gap: 12,
          }}>
            <span style={{ color: tag, fontWeight: 500, flexShrink: 0 }}>ABILITY</span>
            <span style={{ flex: 1, color: 'rgba(255,255,255,0.85)' }}>{ability}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export const HCARDS: Record<string, HCardData> = {
  nullptr: {
    setCode: 'NULL', name: 'Null Pointer', subtitle: 'Class · Bug',
    motif: 'nullptr', cardNo: '017/050',
    palette: { sky: '#f4d680', ground: '#d8946e', accent: '#d63a3a', tag: '#e8612e' },
    ability: 'Dereferences any target. Crashes self on hit.',
  },
  compiler: {
    setCode: 'TYSO', name: 'The Compiler', subtitle: 'Class · Daemon',
    motif: 'compiler', cardNo: '001/050',
    palette: { sky: '#c9e2ec', ground: '#7b8c97', accent: '#e8612e', tag: '#1f8fbf' },
    ability: 'Refuses to act until every other card is in order.',
  },
  gitblamer: {
    setCode: 'GIT/', name: 'Git Blamer', subtitle: 'Class · Detective',
    motif: 'git', cardNo: '023/050',
    palette: { sky: '#e8e2d6', ground: '#5b4634', accent: '#3a8a3a', tag: '#c0312a' },
    ability: 'Reveals one move from every opponent\'s history.',
  },
  wizard: {
    setCode: 'FRNT', name: 'FE Wizard', subtitle: 'Class · Mage',
    motif: 'wizard', cardNo: '008/050',
    palette: { sky: '#dcd0ec', ground: '#5b4078', accent: '#b34cd6', tag: '#f08a2a' },
    ability: 'Repaints any card. The new paint costs one frame.',
  },
  baron: {
    setCode: 'OPS!', name: 'DevOps Baron', subtitle: 'Class · Warlord',
    motif: 'baron', cardNo: '041/050',
    palette: { sky: '#252b32', ground: '#0d1116', accent: '#3aa67a', tag: '#e8612e' },
    ability: 'Summons three minions. They reboot at random intervals.',
  },
  regex: {
    setCode: 'RGX/', name: 'Regex Slinger', subtitle: 'Class · Outlaw',
    motif: 'regex', cardNo: '035/050',
    palette: { sky: '#f1c97a', ground: '#7a4828', accent: '#1f8fbf', tag: '#c0312a' },
    ability: 'Hits any character. Reads back nothing she just did.',
  },
};
