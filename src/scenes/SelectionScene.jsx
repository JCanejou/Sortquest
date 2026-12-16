import { motion } from 'motion/react';
import Person from '../components/Person';

const SHIRTS = ['#FF5D6C', '#2BA8F0', '#FF9F1C', '#7C5CFF', '#E85FB0', '#14B8A6', '#F59E0B', '#6366F1'];

export default function SelectionScene({ view, interactive, onPick, reveal, wrong }) {
  const { array, focus = [], sorted = [], mark } = view;
  const max = Math.max(...array);

  return (
    <div className="relative rounded-[28px] overflow-hidden h-64 sm:h-72 border-4 border-[#1C9A58]/30" style={{ background: 'linear-gradient(180deg,#BEEBFF 0%,#BEEBFF 30%,#5DD58F 30%,#2FCB7A 100%)' }}>
      <div className="absolute inset-x-0 top-[30%] h-1 bg-white/70" aria-hidden="true" />
      <div className="absolute left-1/2 top-[30%] bottom-0 w-1 bg-white/40" aria-hidden="true" />
      <div className="absolute left-4 top-3 rounded-full bg-white/80 px-3 py-1 font-display font-semibold text-[13px] text-[#1C6B40]">Fila →</div>

      <div className="absolute inset-x-2 sm:inset-x-4 top-10 bottom-3 flex items-end justify-center gap-1 sm:gap-2">
        {array.map((value, idx) => {
          const isSorted = sorted.includes(idx);
          const candidate = interactive && focus.includes(idx);
          const scanning = !interactive && focus.includes(idx) && !isSorted && focus.length === 1;
          const isMark = mark === idx;
          const isReveal = reveal === idx;
          const color = SHIRTS[value % SHIRTS.length];
          return (
            <motion.button
              key={value}
              layout
              type="button"
              disabled={!candidate}
              onClick={() => onPick?.(idx)}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              className={`relative flex-1 min-w-0 max-w-[60px] h-full flex flex-col items-center justify-end rounded-2xl ${candidate ? 'hover:bg-white/25 active:bg-white/40' : ''} ${wrong === idx ? 'shake' : ''}`}
              aria-label={`Jogador ${value}${isSorted ? ', já na fila' : ''}`}
            >
              {(isMark || isReveal) && (
                <motion.div initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="absolute -top-1 text-sun drop-shadow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 22L3 8h18z" fill="#FFC93C" stroke="#E0A400" strokeWidth="1.5" /></svg>
                </motion.div>
              )}
              <div className="w-full flex-1 min-h-0">
                <Person value={value} ratio={0.42 + 0.58 * (value / max)} shirt={isSorted ? '#2FCB7A' : color} glow={scanning} />
              </div>
              <span
                className={`mt-1 rounded-lg px-1.5 min-w-[28px] text-center font-display font-bold text-[15px] sm:text-[17px] ${
                  isSorted ? 'bg-white text-[#1C9A58]' : isReveal || isMark ? 'bg-sun text-ink' : 'bg-white/90 text-ink'
                } ${candidate ? 'ring-2 ring-white' : ''}`}
              >
                {value}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
