import { motion } from 'motion/react';

const FLOATERS = [
  { left: '8%', size: 8, dur: 6, delay: 0 },
  { left: '22%', size: 5, dur: 5, delay: 2 },
  { left: '47%', size: 7, dur: 7, delay: 1 },
  { left: '68%', size: 4, dur: 4.5, delay: 3 },
  { left: '86%', size: 9, dur: 6.5, delay: 0.5 },
];

export default function BubbleScene({ view }) {
  const { array, focus = [], sorted = [] } = view;
  const max = Math.max(...array);

  return (
    <div className="relative rounded-[28px] overflow-hidden h-64 sm:h-72 border-4 border-[#1479C2]/30" style={{ background: 'linear-gradient(180deg,#7FD3FF 0%,#2BA8F0 55%,#1479C2 100%)' }}>
      {FLOATERS.map((f, i) => (
        <span
          key={i}
          className="rise absolute bottom-0 rounded-full border-2 border-white/60"
          style={{ left: f.left, width: f.size, height: f.size, animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}
          aria-hidden="true"
        />
      ))}
      <svg className="absolute bottom-0 left-0 w-full h-16" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 Q40 30 80 48 T160 44 T240 50 T320 40 T400 50 V60 Z" fill="#F6D58E" />
        <path d="M30 60 C26 40 40 30 32 10 M44 60 C48 44 36 34 46 18" stroke="#2FCB7A" strokeWidth="6" fill="none" strokeLinecap="round" />
        <path d="M352 60 C356 42 342 32 352 14 M366 60 C362 46 374 36 366 22" stroke="#1FA35F" strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>

      <div className="absolute inset-x-3 top-6 bottom-12 flex items-center justify-center gap-1.5 sm:gap-2">
        {array.map((value, idx) => {
          const isFocus = focus.includes(idx);
          const isSorted = sorted.includes(idx);
          const scale = 0.5 + 0.5 * (value / max);
          return (
            <motion.div
              key={value}
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className="flex-1 min-w-0 max-w-[64px] flex flex-col items-center"
              animate={{ y: isFocus ? -14 : 0 }}
            >
              <div className="w-full aspect-square flex items-center justify-center">
                <div
                  className={`relative rounded-full flex items-center justify-center font-display font-bold text-white ${isFocus ? 'pulse-ring' : ''}`}
                  style={{
                    width: `${scale * 100}%`,
                    height: `${scale * 100}%`,
                    background: isSorted
                      ? 'radial-gradient(circle at 30% 30%,#B8F5D3,#2FCB7A 70%)'
                      : 'radial-gradient(circle at 30% 30%,#FFFFFF,#BFE7FF 45%,#58BDF5 100%)',
                    border: isFocus ? '3px solid #FFC93C' : '2px solid rgba(255,255,255,0.85)',
                    boxShadow: '0 4px 10px rgba(20,40,90,0.25)',
                    fontSize: `clamp(13px, ${scale * 5}vw, 24px)`,
                    color: isSorted ? '#0E5A33' : '#0B4F80',
                  }}
                >
                  <span className="absolute top-[14%] left-[20%] w-[26%] h-[16%] rounded-full bg-white/80 rotate-[-30deg]" aria-hidden="true" />
                  <span className="relative">{value}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
