import { CardData } from '@/lib/types';
import { getTypeTheme } from '@/lib/card-type';

function initials(company: string): string {
  const words = company.trim().split(/\s+/);
  if (words.length >= 2) return words.map(w => w[0]).join('').slice(0, 4).toUpperCase();
  return company.slice(0, 4).toUpperCase();
}

export default function CardRenderer({ data }: { data: CardData }) {
  const { name, jobTitle, hp, artworkDataUrl } = data;
  const theme = getTypeTheme(jobTitle);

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

          {/* Art — full bleed */}
          {artworkDataUrl ? (
            <img src={artworkDataUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: `linear-gradient(160deg, ${theme.cardBgFrom} 0%, ${theme.cardBgTo} 100%)` }}
            />
          )}

          {/* Gradient overlay for text legibility */}
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to bottom, rgba(0,0,0,0.48) 0%, transparent 22%, transparent 52%, rgba(0,0,0,0.88) 100%)',
            }}
          />

          {/* Holo effects on artwork */}
          <div className="holo-overlay absolute inset-0 z-10 pointer-events-none" />
          <div className="holo-foil absolute inset-0 z-10 pointer-events-none" />
          <div className="holo-shine absolute inset-0 z-10 pointer-events-none" />

          {/* Top row: RMN + HP */}
          <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center px-3 pt-3">
            <span className="text-[10px] font-black tracking-[0.25em] uppercase text-white/90">RMN</span>
            <span className="flex items-baseline gap-0.5">
              <span className="text-[8px] font-bold text-white/55">HP</span>
              <span className="text-[20px] font-black text-white leading-none">{hp}</span>
            </span>
          </div>

          {/* Bottom: type badge + name */}
          <div className="absolute bottom-0 left-0 right-0 z-20 px-3.5 pb-4">
            <span
              className="inline-block px-2 py-0.5 rounded-full text-[7px] font-black uppercase tracking-widest mb-2"
              style={{ backgroundColor: theme.color, color: theme.textOnColor }}
            >
              {jobTitle}
            </span>
            <div
              className="text-[30px] leading-none uppercase"
              style={{
                color: 'rgb(247,211,59)',
                fontFamily: 'var(--font-bungee), "Impact", condensed, sans-serif',
                letterSpacing: '0.02em',
              }}
            >
              {name}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
