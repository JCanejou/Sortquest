import { motion, LayoutGroup } from 'motion/react';

function Card({ value, size = 'md', state = 'idle' }) {
  const red = value % 2 === 0;
  const dims = size === 'lg' ? 'w-[58px] h-[80px] text-[26px]' : size === 'sm' ? 'w-[30px] h-[42px] text-[14px]' : 'w-full aspect-[5/7] text-[clamp(14px,4.4vw,22px)]';
  return (
    <div
      className={`relative ${dims} rounded-lg bg-white flex items-center justify-center font-display font-bold shadow-[0_3px_0_rgba(0,0,0,0.18)] ${
        state === 'key' ? 'ring-4 ring-sun' : state === 'mark' ? 'ring-4 ring-[#2BA8F0]' : state === 'done' ? 'ring-2 ring-mint' : 'ring-1 ring-black/10'
      }`}
      style={{ color: red ? '#E23B4E' : '#2B2347' }}
    >
      <span className="absolute top-0.5 left-1 text-[10px] leading-none opacity-80">{value}</span>
      <span>{value}</span>
      <svg viewBox="0 0 10 10" className="absolute bottom-1 right-1 w-[22%] h-auto" aria-hidden="true">
        {red ? <path d="M5 9L1 4.5a2.2 2.2 0 0 1 4-1.8 2.2 2.2 0 0 1 4 1.8z" fill="currentColor" /> : <path d="M5 1l4 4-4 4-4-4z" fill="currentColor" />}
      </svg>
    </div>
  );
}

function Slot({ index, onPick, highlight, wrong }) {
  return (
    <button
      type="button"
      onClick={() => onPick(index)}
      className={`shrink-0 w-[18px] sm:w-[22px] self-stretch rounded-full border-2 border-dashed flex items-center justify-center transition-colors ${
        highlight ? 'border-sun bg-sun/50 pulse-ring' : 'border-white/70 bg-white/15 hover:bg-white/40 active:bg-white/60'
      } ${wrong ? 'shake bg-coral/60 border-coral' : ''}`}
      aria-label={`Colocar na posição ${index + 1}`}
    >
      <span className="text-white font-bold text-sm leading-none">+</span>
    </button>
  );
}

export default function InsertionScene({ view, interactive, onPick, reveal, wrong }) {
  const { array, prefix = 0, mark, focus = [] } = view;
  const hasKey = prefix < array.length && focus.includes(prefix);
  const hand = array.slice(0, prefix);
  const key = hasKey ? array[prefix] : null;
  const deck = array.slice(hasKey ? prefix + 1 : prefix);
  const allDone = prefix >= array.length;

  return (
    <LayoutGroup>
      <div className="relative rounded-[28px] overflow-hidden h-64 sm:h-72 border-4 border-[#7A2E36]/30 p-3 flex flex-col gap-2" style={{ background: 'radial-gradient(ellipse at 50% 40%,#2FA36B 0%,#1E7A4E 70%,#175E3C 100%)' }}>
        <div className="flex items-center justify-between h-[86px]">
          <div className="flex flex-col gap-1">
            <span className="font-display font-semibold text-[13px] text-white/85">Próxima carta</span>
            <div className="h-[80px] flex items-end">
              {key !== null && (
                <motion.div layoutId={`card-${key}`} transition={{ type: 'spring', stiffness: 240, damping: 24 }} animate={{ rotate: -6, y: -4 }}>
                  <Card value={key} size="lg" state="key" />
                </motion.div>
              )}
              {allDone && <span className="font-display font-semibold text-white text-lg">Acabou o baralho!</span>}
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="font-display font-semibold text-[13px] text-white/85">Baralho ({deck.length})</span>
            <div className="flex gap-1 flex-wrap justify-end max-w-[160px]">
              {deck.map((v) => (
                <motion.div key={v} layoutId={`card-${v}`} transition={{ type: 'spring', stiffness: 240, damping: 24 }}>
                  <Card value={v} size="sm" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-auto rounded-2xl bg-[#7A4A2A] border-b-4 border-[#5A3318] px-2 pt-1.5 pb-2">
          <span className="font-display font-semibold text-[13px] text-[#FFE2C2]">Mão organizada</span>
          <div className="mt-1 flex items-stretch gap-1 min-h-[64px]">
            {interactive && <Slot index={0} onPick={onPick} highlight={reveal === 0} wrong={wrong === 0} />}
            {!interactive && reveal === 0 && <Slot index={0} onPick={() => {}} highlight />}
            {hand.map((v, i) => (
              <div key={v} className="contents">
                <motion.div layoutId={`card-${v}`} transition={{ type: "spring", stiffness: 240, damping: 24 }} className="flex-1 min-w-0 max-w-[54px]" data-hand={v}>
                  <Card value={v} state={mark === i ? 'mark' : allDone ? 'done' : 'idle'} />
                </motion.div>
                {interactive && <Slot index={i + 1} onPick={onPick} highlight={reveal === i + 1} wrong={wrong === i + 1} />}
                {!interactive && reveal === i + 1 && <Slot index={i + 1} onPick={() => {}} highlight />}
              </div>
            ))}
            {hand.length === 0 && !interactive && <span className="text-[#FFE2C2]/70 text-sm self-center">vazia</span>}
          </div>
        </div>
      </div>
    </LayoutGroup>
  );
}
