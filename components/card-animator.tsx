'use client';

import { useEffect, useRef, useState } from 'react';
import CardRenderer from './card-renderer';
import { CardData } from '@/lib/types';

interface CardAnimatorProps {
  data: CardData;
}

export default function CardAnimator({ data }: CardAnimatorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  // Trigger flip after short delay
  useEffect(() => {
    const t = setTimeout(() => setRevealed(true), 600);
    return () => clearTimeout(t);
  }, []);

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

    // Mobile gyroscope tilt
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
      style={{
        perspective: '800px',
        width: '316px',
        height: '436px',
      }}
    >
      {/* Card back (visible initially) */}
      <div
        ref={innerRef}
        className="card-flip-inner"
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
          transform: revealed
            ? `perspective(800px) rotateY(0deg) rotateX(var(--rotate-x, 0deg)) rotateY(calc(var(--rotate-y, 0deg)))`
            : 'rotateY(180deg)',
        }}
      >
        {/* Back face */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
            transform: 'rotateY(180deg)',
          }}
        >
          <CardBack />
        </div>

        {/* Front face */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <CardRenderer data={data} animateIn={revealed} />
        </div>
      </div>
    </div>
  );
}

function CardBack() {
  return (
    <div
      className="w-full h-full rounded-2xl overflow-hidden relative flex flex-col items-center justify-center shadow-2xl"
      style={{
        background: 'linear-gradient(135deg, #8B1A1A 0%, #5C0A0A 50%, #8B1A1A 100%)',
        border: '8px solid #C0392B',
      }}
    >
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />
      {/* Emblem */}
      <div
        className="relative z-10 w-20 h-20 rounded-full flex items-center justify-center"
        style={{
          border: '4px solid rgba(255,255,255,0.6)',
          background: 'rgba(255,255,255,0.1)',
        }}
      >
        <span className="text-4xl font-black text-white" style={{ fontFamily: 'Georgia, serif' }}>
          R
        </span>
      </div>
      <div
        className="relative z-10 mt-4 font-black tracking-[0.3em] text-sm"
        style={{ color: 'rgba(255,255,255,0.8)' }}
      >
        RESUMON
      </div>
    </div>
  );
}
