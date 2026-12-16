import { motion } from 'motion/react';
import Person from '../components/Person';

function Kid({ value, ratio, team, captain, active, dim }) {
  const shirt = team === 'blue' ? '#2BA8F0' : team === 'orange' ? '#FF9F1C' : team === 'done' ? '#2FCB7A' : '#B7AFCC';
  return (
    <div className={`relative w-full h-full flex flex-col items-center justify-end transition-opacity ${dim ? 'opacity-35' : ''}`}>
      <div className="w-full flex-1 min-h-0">
        <Person value={value} ratio={ratio} shirt={shirt} glow={active} crown={captain} />
      </div>
      <span className={`mt-1 rounded-lg px-1.5 min-w-[28px] text-center font-display font-bold text-[15px] sm:text-[18px] ${captain ? 'bg-sun text-ink' : 'bg-white text-ink'} ${active ? 'ring-2 ring-sun' : ''}`}>
        {value}
      </span>
    </div>
  );
}

export default function QuickScene({ view }) {
  const { array, focus = [], sorted = [], meta } = view;
  const max = Math.max(...array);

  const teamOf = (idx) => {
    if (sorted.includes(idx)) return 'done';
    if (!meta) return 'none';
    const { lo, hi, i, j } = meta;
    if (idx < lo || idx > hi) return 'out';
    if (idx === hi && meta.placed === undefined) return 'captain';
    if (idx <= i) return 'blue';
    if (idx > i && idx < j) return 'orange';
    return 'none';
  };

  return (
    <div className="relative rounded-[28px] overflow-hidden h-64 sm:h-72 border-4 border-[#B45309]/30" style={{ background: 'linear-gradient(180deg,#FFE7C2 0%,#FFD49A 100%)' }}>
      <div className="absolute inset-x-0 bottom-0 h-16 bg-[#E9A15B]" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-16 h-1.5 bg-white/80" aria-hidden="true" />

      <div className="absolute left-3 top-3 flex gap-2">
        <span className="rounded-full bg-[#2BA8F0] text-white px-3 py-1 font-display font-semibold text-[13px]">Menores</span>
        <span className="rounded-full bg-[#FF9F1C] text-white px-3 py-1 font-display font-semibold text-[13px]">Maiores</span>
      </div>

      <div className="absolute inset-x-2 sm:inset-x-4 top-12 bottom-4 flex items-end justify-center gap-1 sm:gap-2">
        {array.map((value, idx) => {
          const team = teamOf(idx);
          const captain = team === 'captain' || (meta && meta.placed === idx);
          const active = focus.includes(idx) && team !== 'captain';
          return (
            <motion.div
              key={value}
              layout
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              animate={{ y: active ? -10 : 0 }}
              className="flex-1 min-w-0 max-w-[58px] h-full"
            >
              <Kid
                value={value}
                ratio={0.5 + 0.5 * (value / max)}
                team={team === 'captain' ? 'none' : team}
                captain={captain}
                active={active}
                dim={team === 'out'}
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
