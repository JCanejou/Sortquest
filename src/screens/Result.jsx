import { motion } from 'motion/react';
import Mascot from '../components/Mascot';
import Confetti from '../components/Confetti';
import { Button } from '../components/Bits';
import { StarIcon, GemIcon, FlameIcon } from '../components/Icons';

const TITLES = {
  watch: 'Você assistiu tudo!',
  practice: 'Prática concluída!',
  quiz: 'Quiz concluído!',
  challenge: 'Desafio vencido!',
};

export default function Result({ world, result, onContinue }) {
  const { stars, xp, mistakes, correct, total, time, streak } = result;
  const accuracy = correct + mistakes > 0 ? Math.round((correct / (correct + mistakes)) * 100) : 100;

  return (
    <div className="min-h-dvh flex flex-col max-w-xl mx-auto px-4 py-6">
      <Confetti />
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
        <motion.div initial={{ scale: 0.6, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 200 }}>
          <Mascot mood="party" size={130} />
        </motion.div>
        <h1 className="font-display font-bold text-[32px] leading-tight">{TITLES[result.mode]}</h1>
        <p className="font-bold text-ink-soft -mt-2">
          {world.name} · {world.algo}
        </p>
        <div className="flex gap-2">
          {[1, 2, 3].map((n) => (
            <motion.div key={n} initial={{ scale: 0, rotate: -40 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.25 + n * 0.18, type: 'spring', stiffness: 260 }}>
              <StarIcon filled={n <= stars} size={52} />
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 w-full mt-2">
          <div className="rounded-2xl border-2 border-sun bg-[#FFF6D6] overflow-hidden">
            <p className="bg-sun text-ink font-display font-semibold text-sm py-1">XP</p>
            <p className="py-3 font-display font-bold text-2xl flex items-center justify-center gap-1">
              <GemIcon size={22} /> {xp}
            </p>
          </div>
          <div className="rounded-2xl border-2 border-mint bg-[#E4FBEF] overflow-hidden">
            <p className="bg-mint text-white font-display font-semibold text-sm py-1">Precisão</p>
            <p className="py-3 font-display font-bold text-2xl">{accuracy}%</p>
          </div>
          <div className="rounded-2xl border-2 border-[#2BA8F0] bg-[#E3F4FF] overflow-hidden">
            <p className="bg-[#2BA8F0] text-white font-display font-semibold text-sm py-1">Tempo</p>
            <p className="py-3 font-display font-bold text-2xl tabular-nums">{time}s</p>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-[#FFF0DC] px-4 py-2 font-bold text-[#B45309]">
          <FlameIcon size={22} /> Sequência: {streak} {streak === 1 ? 'dia' : 'dias'}
        </div>
        {mistakes > 0 && <p className="text-ink-soft font-bold">Erros: {mistakes}. Cada erro é uma pista do que revisar!</p>}
      </div>
      <Button tone="grape" className="w-full" onClick={onContinue}>
        Continuar
      </Button>
    </div>
  );
}
