import { CardData } from '@/lib/types';
import { getTypeTheme, RARITY } from '@/lib/card-type';

const MOVE_DAMAGE = [30, 40, 50, 60] as const;

interface CardRendererProps {
  data: CardData;
  animateIn?: boolean;
}

export default function CardRenderer({ data, animateIn = false }: CardRendererProps) {
  const { name, jobTitle, yearsExperience, skills, currentCompany, seniorityLevel, bio, hp, artworkDataUrl } = data;
  const theme = getTypeTheme(jobTitle);
  const rarity = RARITY[seniorityLevel] ?? '●';

  const animClass = animateIn ? 'card-stat-in' : '';

  return (
    <div
      className="card-front relative w-[300px] h-[420px] rounded-2xl overflow-hidden shadow-2xl select-none"
      style={{
        border: `8px solid ${theme.color}`,
        background: `linear-gradient(160deg, ${theme.cardBgFrom}, ${theme.cardBgTo})`,
        fontFamily: '"Segoe UI", system-ui, sans-serif',
      }}
    >
      {/* Holo prismatic overlay */}
      <div className="holo-overlay absolute inset-0 z-20 pointer-events-none rounded-xl" />

      {/* Shine spot overlay */}
      <div className="holo-shine absolute inset-0 z-20 pointer-events-none rounded-xl" />

      {/* Card content */}
      <div className="relative z-10 flex flex-col h-full px-2.5 pt-2 pb-2">

        {/* Header: Name + HP */}
        <div className={`flex justify-between items-baseline mb-0.5 ${animClass}`}
             style={{ '--stat-delay': '0ms' } as React.CSSProperties}>
          <span className="font-black text-[13px] text-gray-900 truncate max-w-[160px] leading-tight">
            {name}
          </span>
          <span className="flex items-baseline gap-0.5 ml-1 flex-shrink-0">
            <span className="text-[9px] font-bold text-gray-600">HP</span>
            <span className="text-[18px] font-black leading-none" style={{ color: theme.color }}>
              {hp}
            </span>
          </span>
        </div>

        {/* Type badge */}
        <div className={`mb-1.5 ${animClass}`} style={{ '--stat-delay': '60ms' } as React.CSSProperties}>
          <span
            className="inline-block px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest"
            style={{ backgroundColor: theme.color, color: theme.textOnColor }}
          >
            {jobTitle}
          </span>
        </div>

        {/* Artwork area */}
        <div className="relative rounded-lg overflow-hidden flex-shrink-0 mb-1.5"
             style={{ height: '158px', border: `3px solid ${theme.color}33`, backgroundColor: '#fff' }}>
          {artworkDataUrl ? (
            <img
              src={artworkDataUrl}
              alt={`${name} card artwork`}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <span className="text-4xl opacity-20">?</span>
            </div>
          )}

          {/* Level badge */}
          <div className={`absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded-full text-[8px] font-black text-white ${animClass}`}
               style={{ backgroundColor: 'rgba(0,0,0,0.65)', '--stat-delay': '120ms' } as React.CSSProperties}>
            Lv.{yearsExperience}
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-black/15 mx-0.5 mb-1" />

        {/* Moves */}
        <div className="flex flex-col gap-[3px] mb-1">
          {skills.map((skill, i) => (
            <div
              key={i}
              className={`flex items-center gap-1.5 px-1 ${animClass}`}
              style={{ '--stat-delay': `${180 + i * 60}ms` } as React.CSSProperties}
            >
              <div
                className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: theme.color }}
              />
              <span className="flex-1 text-[10px] font-semibold text-gray-800 truncate leading-tight">
                {skill}
              </span>
              <span className="text-[10px] font-black text-gray-700 flex-shrink-0">
                {MOVE_DAMAGE[i]}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-black/15 mx-0.5 mb-1" />

        {/* Flavor text */}
        <p className={`text-[8px] italic text-gray-500 leading-snug px-0.5 mb-auto line-clamp-2 ${animClass}`}
           style={{ '--stat-delay': '420ms' } as React.CSSProperties}>
          {bio}
        </p>

        {/* Bottom bar */}
        <div className={`flex justify-between items-center px-0.5 mt-1 ${animClass}`}
             style={{ '--stat-delay': '480ms' } as React.CSSProperties}>
          <span className="text-[7px] text-gray-400 truncate max-w-[180px]">
            Illus. {currentCompany}
          </span>
          <span
            className="text-[11px] font-black flex-shrink-0"
            style={{ color: theme.color }}
          >
            {rarity}
          </span>
        </div>
      </div>
    </div>
  );
}
