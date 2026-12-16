import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Mascot from '../components/Mascot';
import { Button, SpeechBubble } from '../components/Bits';
import { CloseIcon } from '../components/Icons';
import { worlds } from '../data/worlds';
import { raceFrames } from '../algorithms/race';
import { randomArray } from '../lib/random';
import { sfx } from '../lib/sound';

const SIZES = [8, 12, 16];
const SPEED = { 8: 90, 12: 55, 16: 35 };

function Lane({ world, frame, max, finishedAt, place }) {
  return (
    <div className="rounded-[24px] bg-white border-2 border-[#E6E0F5] p-3">
      <div className="flex items-center justify-between">
        <p className="font-display font-bold text-lg" style={{ color: world.dark }}>
          {world.algo}
        </p>
        <AnimatePresence>
          {finishedAt !== null && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className={`rounded-full px-3 py-0.5 font-display font-bold text-sm ${place === 1 ? 'bg-sun text-ink' : 'bg-[#ECE7F7] text-ink-soft'}`}>
              {place === 1 ? '1º lugar' : '2º lugar'}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
      <div className="mt-2 h-28 flex items-end gap-[3px]">
        {frame.array.map((v, i) => {
          const active = frame.pair.includes(i);
          return (
            <div
              key={i}
              className="flex-1 rounded-t-md transition-[height] duration-75"
              style={{
                height: `${(v / max) * 100}%`,
                background: finishedAt !== null ? '#2FCB7A' : active ? '#FFC93C' : world.color,
              }}
            />
          );
        })}
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl bg-[#F4F0FF] py-1.5">
          <p className="text-xs font-bold text-ink-soft">Comparações</p>
          <p className="font-display font-bold text-2xl tabular-nums">{frame.comparisons}</p>
        </div>
        <div className="rounded-xl bg-[#F4F0FF] py-1.5">
          <p className="text-xs font-bold text-ink-soft">Trocas</p>
          <p className="font-display font-bold text-2xl tabular-nums">{frame.swaps}</p>
        </div>
      </div>
    </div>
  );
}

function explain(n, a, b) {
  const quad = (n * (n - 1)) / 2;
  const nlogn = Math.round(n * Math.log2(n));
  const winner = a.comparisons === b.comparisons ? null : a.comparisons < b.comparisons ? a : b;
  const head = winner ? `${winner.world.algo} venceu com ${winner.comparisons} comparações!` : 'Empate!';
  return `${head} Com n = ${n}, um algoritmo O(n²) como o Bubble faz n(n−1)/2 = ${quad} comparações, enquanto n·log₂n ≈ ${nlogn}. Quanto maior o n, maior a diferença.`;
}

export default function Race({ onExit, onDone }) {
  const [pick, setPick] = useState(['bubble', 'quick']);
  const [size, setSize] = useState(12);
  const [race, setRace] = useState(null);
  const [tick, setTick] = useState(0);
  const timer = useRef(null);

  const start = () => {
    const arr = randomArray(size, 1, 40);
    const lanes = pick.map((id) => {
      const world = worlds.find((w) => w.id === id);
      return { world, ...raceFrames(id, arr) };
    });
    setRace({ lanes, max: Math.max(...arr), n: size });
    setTick(0);
  };

  useEffect(() => {
    if (!race) return;
    const longest = Math.max(...race.lanes.map((l) => l.frames.length));
    if (tick >= longest - 1) {
      sfx.win();
      onDone?.();
      return;
    }
    timer.current = setTimeout(() => setTick((t) => t + 1), SPEED[race.n]);
    return () => clearTimeout(timer.current);
  }, [race, tick]);

  const finishedTick = (lane) => lane.frames.length - 1;
  const over = race && tick >= Math.max(...race.lanes.map((l) => l.frames.length)) - 1;

  const toggle = (id) => {
    setPick((p) => {
      if (p.includes(id)) return p;
      return [p[1], id];
    });
  };

  return (
    <div className="min-h-dvh flex flex-col max-w-xl mx-auto px-4 pt-4 pb-4">
      <header className="flex items-center gap-3">
        <button onClick={onExit} className="p-1 -ml-1" aria-label="Voltar ao mapa">
          <CloseIcon />
        </button>
        <h1 className="font-display font-bold text-2xl">Corrida dos Algoritmos</h1>
      </header>

      {!race ? (
        <>
          <div className="mt-5 flex gap-3 items-start">
            <Mascot mood="happy" size={64} className="shrink-0" />
            <div className="flex-1 pt-1">
              <SpeechBubble>Escolha dois algoritmos. Eles vão ordenar exatamente o mesmo array. Quem você acha que ganha?</SpeechBubble>
            </div>
          </div>
          <p className="mt-6 font-display font-semibold text-ink-soft">Competidores (escolha 2)</p>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {worlds.map((w) => {
              const on = pick.includes(w.id);
              return (
                <button
                  key={w.id}
                  onClick={() => toggle(w.id)}
                  className="btn3d rounded-2xl border-2 px-3 py-3 text-left"
                  style={on ? { background: w.color, borderColor: w.dark, color: '#fff' } : { background: '#fff', borderColor: '#E1DAF2' }}
                >
                  <p className="font-display font-bold text-lg">{w.algo}</p>
                  <p className={`text-sm font-bold ${on ? 'opacity-90' : 'text-ink-soft'}`}>Médio: {w.complexity.avg}</p>
                </button>
              );
            })}
          </div>
          <p className="mt-6 font-display font-semibold text-ink-soft">Tamanho do array</p>
          <div className="mt-2 grid grid-cols-3 gap-3">
            {SIZES.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`btn3d rounded-2xl border-2 py-3 font-display font-bold text-xl ${size === s ? 'bg-grape border-grape-dark text-white' : 'bg-white border-[#E1DAF2]'}`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex-1" />
          <Button tone="sun" className="w-full mt-6" onClick={start}>
            Largar!
          </Button>
        </>
      ) : (
        <>
          <div className="mt-4 grid gap-3">
            {race.lanes.map((lane, i) => {
              const frame = lane.frames[Math.min(tick, lane.frames.length - 1)];
              const doneAt = tick >= finishedTick(lane) ? finishedTick(lane) : null;
              const other = race.lanes[1 - i];
              const place = finishedTick(lane) <= finishedTick(other) ? 1 : 2;
              return <Lane key={lane.world.id} world={lane.world} frame={frame} max={race.max} finishedAt={doneAt} place={place} />;
            })}
          </div>
          <AnimatePresence>
            {over && (
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-4 flex gap-3 items-start">
                <Mascot mood="party" size={64} className="shrink-0" />
                <div className="flex-1 pt-1">
                  <SpeechBubble tone="ok">{explain(race.n, race.lanes[0], race.lanes[1])}</SpeechBubble>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <div className="flex-1" />
          <div className="mt-4 grid grid-cols-2 gap-3">
            <Button tone="white" onClick={() => setRace(null)}>
              Trocar
            </Button>
            <Button tone="sun" onClick={start} disabled={!over}>
              De novo
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
