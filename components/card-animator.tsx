'use client';

import { useEffect, useRef, useState } from 'react';
import CardRenderer from './card-renderer';
import { CardData } from '@/lib/types';
import { getTypeTheme, RARITY } from '@/lib/card-type';

interface CardAnimatorProps {
  data: CardData;
}

export default function CardAnimator({ data }: CardAnimatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [showBack, setShowBack] = useState(false);

  // Holo cursor tracking
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      container.style.setProperty('--holo-x', `${x}%`);
      container.style.setProperty('--holo-y', `${y}%`);
      container.style.setProperty('--holo-angle', `${(x / 100) * 360 + 45}deg`);
      container.style.setProperty('--rotate-x', `${(y / 100 - 0.5) * 18}deg`);
      container.style.setProperty('--rotate-y', `${(x / 100 - 0.5) * -18}deg`);
    };

    const handleMouseLeave = () => {
      container.style.setProperty('--rotate-x', '0deg');
      container.style.setProperty('--rotate-y', '0deg');
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta === null || e.gamma === null) return;
      const rx = Math.max(-18, Math.min(18, (e.beta - 30) * 0.5));
      const ry = Math.max(-18, Math.min(18, e.gamma * 0.5));
      container.style.setProperty('--rotate-x', `${rx}deg`);
      container.style.setProperty('--rotate-y', `${ry}deg`);
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('deviceorientation', handleOrientation);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="card-perspective"
      style={{ perspective: '800px', width: '316px', height: '436px', cursor: 'pointer' }}
      onClick={() => {
        const next = !flipped;
        setFlipped(next);
        setTimeout(() => setShowBack(next), 450);
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transition: 'transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: flipped
            ? `perspective(800px) rotateY(180deg) rotateX(var(--rotate-x, 0deg))`
            : `perspective(800px) rotateX(var(--rotate-x, 0deg)) rotateY(calc(var(--rotate-y, 0deg)))`,
        }}
      >
        {/* Single face — content swaps at the flip midpoint; scaleX(-1) un-mirrors the back */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            transform: showBack ? 'scaleX(-1)' : undefined,
          }}
        >
          {showBack ? <CardBack data={data} /> : <CardRenderer data={data} />}
        </div>
      </div>
    </div>
  );
}

function CardBack({ data }: { data: CardData }) {
  const { name, jobTitle, skills, currentCompany, yearsExperience, bio, seniorityLevel, hp } = data;
  const theme = getTypeTheme(jobTitle);
  const rarity = RARITY[seniorityLevel] ?? '●';
  const code = currentCompany.trim().split(/\s+/).length >= 2
    ? currentCompany.trim().split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase()
    : currentCompany.slice(0, 4).toUpperCase();

  return (
    <div
      className="holo-card-border relative w-[300px] h-[420px] rounded-[18px] overflow-hidden select-none"
      style={{
        boxShadow: 'rgba(0,0,0,0.55) 0px 30px 60px -20px, rgba(0,0,0,0.4) 0px 0px 0px 1px',
      }}
    >
      {/* White scan lines on border */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'repeating-linear-gradient(115deg, rgba(255,255,255,0.55) 0px, rgba(255,255,255,0.55) 2px, transparent 2px, transparent 26px)',
          mixBlendMode: 'screen',
        }}
      />

      {/* Dot grain on border */}
      <div
        className="absolute inset-0 pointer-events-none z-[1] opacity-[0.08]"
        style={{
          background: 'radial-gradient(rgba(0,0,0,0.55) 0.7px, transparent 1.2px)',
          backgroundSize: '5px 5px',
          mixBlendMode: 'multiply',
        }}
      />

      {/* Inner dark card */}
      <div
        className="absolute rounded-[6px] z-[2]"
        style={{
          inset: '13px',
          background: '#0a0a0a',
          boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.08)',
        }}
      >
        {/* Content area */}
        <div className="absolute overflow-hidden rounded-[4px]" style={{ inset: '6px' }}>

          {/* Upper decorative section (~45%) */}
          <div
            className="absolute top-0 left-0 right-0"
            style={{
              height: '45%',
              background: `linear-gradient(160deg, ${theme.cardBgFrom} 0%, ${theme.cardBgTo} 100%)`,
            }}
          >
            {/* Subtle inner scan lines */}
            <div
              className="absolute inset-0"
              style={{
                background: 'repeating-linear-gradient(115deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 1px, transparent 1px, transparent 26px)',
              }}
            />
            {/* Dot grain on art area */}
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                background: 'radial-gradient(rgba(0,0,0,0.55) 0.7px, transparent 1.2px)',
                backgroundSize: '5px 5px',
              }}
            />
            {/* Class label — rotated 90° on the left */}
            <div
              className="absolute text-[7.5px] uppercase tracking-[1.5px] whitespace-nowrap"
              style={{
                color: 'rgba(0,0,0,0.4)',
                transform: 'rotate(-90deg)',
                transformOrigin: 'left center',
                bottom: '32px',
                left: '18px',
                fontFamily: 'var(--font-geist-mono), monospace',
              }}
            >
              Class · {jobTitle}
            </div>
          </div>

          {/* Lower info panel (~55%) */}
          <div
            className="absolute left-0 right-0 bottom-0"
            style={{ top: '45%', background: '#111114' }}
          >
            {/* Inner scan lines on lower panel */}
            <div
              className="absolute inset-0"
              style={{
                background: 'repeating-linear-gradient(115deg, rgba(0,0,0,0.08) 0px, rgba(0,0,0,0.08) 1px, transparent 1px, transparent 26px)',
              }}
            />

            {/* Type color tab — top right */}
            <div
              className="absolute top-0 right-0 flex items-center justify-end"
              style={{
                left: '38%',
                height: '36px',
                backgroundColor: theme.color,
                paddingRight: '12px',
              }}
            >
              <span
                className="text-[12px] font-bold tracking-[0.2em] uppercase"
                style={{
                  color: theme.textOnColor,
                  fontFamily: 'var(--font-geist-mono), monospace',
                }}
              >
                {code}
              </span>
            </div>

            {/* HP display — top left */}
            <div
              className="absolute top-0 left-0 flex items-baseline gap-0.5 pl-3"
              style={{ height: '36px', alignItems: 'center' }}
            >
              <span
                className="text-[7px] font-bold uppercase tracking-widest"
                style={{ color: 'rgba(0,0,0,0.35)' }}
              >
                HP
              </span>
              <span
                className="text-[16px] font-black leading-none"
                style={{ color: 'rgba(0,0,0,0.5)' }}
              >
                {hp}
              </span>
            </div>

            {/* Name in gold — large */}
            <div
              className="absolute left-2 right-2 uppercase leading-none"
              style={{
                top: '38px',
                color: 'rgb(247,211,59)',
                fontFamily: 'var(--font-bungee), "Impact", condensed, sans-serif',
                fontSize: '30px',
                letterSpacing: '0.02em',
                lineHeight: 0.9,
              }}
            >
              {name}
            </div>

            {/* Skills — ability list */}
            <div
              className="absolute left-2 right-2 flex flex-col gap-1.5"
              style={{ top: '102px' }}
            >
              <span
                className="text-[7px] font-black uppercase tracking-[0.15em] text-white/30 mb-0.5"
                style={{ fontFamily: 'var(--font-geist-mono), monospace' }}
              >
                SKILLS
              </span>
              {skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ backgroundColor: theme.color, boxShadow: `0 0 5px ${theme.color}` }}
                  />
                  <span
                    className="text-[12px] font-bold text-white/85 leading-tight tracking-wide"
                    style={{ fontFamily: 'var(--font-geist-sans), sans-serif' }}
                  >
                    {skill}
                  </span>
                </div>
              ))}
            </div>

            {/* Bio / ability flavor text */}
            <div
              className="absolute left-2 right-2 bottom-5"
              style={{ borderTop: `1px solid rgba(255,255,255,0.08)`, paddingTop: '6px' }}
            >
              <p className="text-[7px] italic text-white/30 leading-snug line-clamp-2">{bio}</p>
              <div className="flex justify-between items-center mt-1">
                <span
                  className="text-[7px] text-white/20 tracking-widest uppercase"
                  style={{ fontFamily: 'var(--font-geist-mono), monospace' }}
                >
                  {String(yearsExperience).padStart(3, '0')}/YRS · {seniorityLevel}
                </span>
                <span className="text-[11px] font-black" style={{ color: theme.color }}>
                  {rarity}
                </span>
              </div>
            </div>

            {/* Holo effects */}
            <div className="holo-overlay absolute inset-0 z-20 pointer-events-none" />
            <div className="holo-foil absolute inset-0 z-20 pointer-events-none" />
            <div className="holo-shine absolute inset-0 z-20 pointer-events-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

