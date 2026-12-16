import { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Mascot from '../components/Mascot';
import { ProgressBar, SpeechBubble, Button } from '../components/Bits';
import { CloseIcon } from '../components/Icons';
import { sfx } from '../lib/sound';

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Quiz({ world, onExit, onFinish }) {
  const questions = useMemo(
    () =>
      world.quiz.map((item) => ({
        ...item,
        order: shuffle(item.options.map((_, i) => i)),
      })),
    [world]
  );
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [checked, setChecked] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const startRef = useRef(Date.now());

  const item = questions[index];
  const correct = picked === item.answer;

  const check = () => {
    if (picked === null) return;
    setChecked(true);
    if (picked === item.answer) sfx.correct();
    else {
      sfx.wrong();
      setMistakes((m) => m + 1);
    }
  };

  const next = () => {
    if (index === questions.length - 1) {
      sfx.win();
      onFinish({
        mode: 'quiz',
        mistakes,
        correct: questions.length - mistakes,
        total: questions.length,
        time: Math.round((Date.now() - startRef.current) / 1000),
      });
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    setChecked(false);
  };

  return (
    <div className="min-h-dvh flex flex-col max-w-xl mx-auto px-4 pt-4 pb-4">
      <header className="flex items-center gap-3">
        <button onClick={onExit} className="p-1 -ml-1" aria-label="Sair do quiz">
          <CloseIcon />
        </button>
        <ProgressBar value={(index + (checked ? 1 : 0)) / questions.length} color={world.color} />
        <span className="font-display font-semibold text-ink-soft text-sm tabular-nums">
          {index + 1}/{questions.length}
        </span>
      </header>

      <p className="mt-5 font-display font-semibold text-sm" style={{ color: world.dark }}>
        Quiz · {world.algo}
      </p>
      <div className="mt-2 flex gap-3 items-start">
        <Mascot mood={checked ? (correct ? 'party' : 'sad') : 'think'} size={64} className="shrink-0" />
        <div className="flex-1 pt-1">
          <SpeechBubble>{item.q}</SpeechBubble>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          className="mt-6 grid gap-3"
        >
          {item.order.map((optIndex) => {
            const isPicked = picked === optIndex;
            const isAnswer = optIndex === item.answer;
            let style = 'bg-white border-[#E1DAF2] text-ink';
            if (!checked && isPicked) style = 'bg-[#EFEAFF] border-grape text-grape-dark';
            if (checked && isAnswer) style = 'bg-[#E4FBEF] border-mint text-[#156B3F]';
            if (checked && isPicked && !isAnswer) style = 'bg-[#FFECEE] border-coral text-[#A3202E]';
            return (
              <button
                key={optIndex}
                disabled={checked}
                onClick={() => setPicked(optIndex)}
                className={`btn3d w-full text-left rounded-2xl border-2 px-4 py-3.5 font-bold text-[17px] min-h-[56px] ${style}`}
              >
                {item.options[optIndex]}
              </button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      <div className="flex-1" />

      {!checked && (
        <Button tone="mint" className="w-full mt-6" disabled={picked === null} onClick={check}>
          Verificar
        </Button>
      )}

      <AnimatePresence>
        {checked && (
          <motion.div
            initial={{ y: 160 }}
            animate={{ y: 0 }}
            exit={{ y: 160 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={`fixed inset-x-0 bottom-0 z-30 ${correct ? 'bg-[#D7F7E5]' : 'bg-[#FFE1E4]'}`}
          >
            <div className="max-w-xl mx-auto px-4 pt-4 pb-5">
              <p className={`font-display font-bold text-2xl ${correct ? 'text-mint-dark' : 'text-coral-dark'}`}>
                {correct ? 'Correto!' : `Resposta: ${item.options[item.answer]}`}
              </p>
              <p className={`mt-1 font-bold text-[17px] ${correct ? 'text-[#156B3F]' : 'text-[#A3202E]'}`}>{item.why}</p>
              <Button tone={correct ? 'mint' : 'coral'} className="w-full mt-3" onClick={next}>
                Continuar
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
