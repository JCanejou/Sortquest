import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Mascot from '../components/Mascot';
import CodePanel from '../components/CodePanel';
import { ProgressBar, Hearts, SpeechBubble, Button } from '../components/Bits';
import { CloseIcon, BulbIcon, CodeIcon, PlayIcon, PauseIcon, WorldIcon } from '../components/Icons';
import BubbleScene from '../scenes/BubbleScene';
import SelectionScene from '../scenes/SelectionScene';
import InsertionScene from '../scenes/InsertionScene';
import QuickScene from '../scenes/QuickScene';
import { randomArray } from '../lib/random';
import { sizes } from '../data/worlds';
import { sfx } from '../lib/sound';

const SCENES = {
  bubble: BubbleScene,
  selection: SelectionScene,
  insertion: InsertionScene,
  quick: QuickScene,
};

const TAP_HELP = {
  selection: 'Toque no jogador mais baixo de quem ainda não está na fila.',
  insertion: 'Toque no + onde a carta deve entrar.',
};

const MODE_TITLE = { watch: 'Assista', practice: 'Pratique', challenge: 'Desafio' };

function buildView(step, phase) {
  if (step.kind === 'decide') {
    const answered = phase === 'answer';
    return {
      array: answered ? step.after : step.before,
      focus: step.focus,
      sorted: (answered ? step.sortedAfter : step.sorted) ?? [],
      prefix: answered ? step.prefixAfter : step.prefix,
      meta: answered ? step.metaAfter : step.meta,
      mark: undefined,
    };
  }
  return {
    array: step.array,
    focus: step.focus,
    sorted: step.sorted ?? [],
    prefix: step.prefix,
    meta: step.meta,
    mark: step.mark,
  };
}

function Intro({ world, onStart, onExit }) {
  return (
    <div className="min-h-dvh flex flex-col max-w-xl mx-auto px-4 py-5">
      <button onClick={onExit} className="self-start p-2 -ml-2" aria-label="Fechar">
        <CloseIcon />
      </button>
      <div className="flex-1 flex flex-col gap-5 justify-center">
        <div className="rounded-[28px] p-5 text-white flex items-center gap-4" style={{ background: world.color }}>
          <div className="shrink-0 rounded-2xl p-2" style={{ background: world.dark }}>
            <WorldIcon world={world.id} size={56} />
          </div>
          <div>
            <p className="font-display text-[15px] opacity-90">{world.algo}</p>
            <h1 className="font-display font-bold text-[28px] leading-tight">{world.name}</h1>
          </div>
        </div>
        <div className="flex gap-3 items-start">
          <Mascot mood="happy" size={72} className="shrink-0 bob" />
          <SpeechBubble>{world.metaphor}</SpeechBubble>
        </div>
        <div className="rounded-2xl border-2 border-[#E6E0F5] bg-white p-4">
          <p className="font-display font-semibold text-ink-soft text-sm">A regra</p>
          <p className="font-bold text-lg">{world.rule}</p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {[
              ['Melhor', world.complexity.best],
              ['Médio', world.complexity.avg],
              ['Pior', world.complexity.worst],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-[#F4F0FF] py-2">
                <p className="text-xs font-bold text-ink-soft">{label} caso</p>
                <p className="font-display font-bold text-grape">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Button tone="grape" className="w-full mt-5" onClick={onStart}>
        Começar
      </Button>
    </div>
  );
}

export default function Lesson({ world, mode, onExit, onFinish }) {
  const [seed, setSeed] = useState(0);
  const steps = useMemo(() => {
    const arr = randomArray(sizes[mode]);
    const all = world.steps(arr);
    return mode === 'watch' ? all : all.filter((s) => !s.watchOnly);
  }, [world, mode, seed]);

  const totalDecides = useMemo(() => steps.filter((s) => s.kind === 'decide').length, [steps]);

  const [started, setStarted] = useState(mode !== 'watch');
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState('ask');
  const [hearts, setHearts] = useState(3);
  const [mistakes, setMistakes] = useState(0);
  const [decided, setDecided] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [wrong, setWrong] = useState(null);
  const [hint, setHint] = useState(false);
  const [showCode, setShowCode] = useState(mode === 'watch');
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const startRef = useRef(Date.now());
  const timer = useRef(null);
  const actionTimer = useRef(null);
  const finished = useRef(false);

  const step = steps[idx];
  const view = buildView(step, phase);
  const Scene = SCENES[world.id];
  const line = step.kind === 'decide' && phase === 'answer' ? step.lineAfter : step.line;
  const outOfHearts = hearts <= 0;

  useEffect(() => {
    setIdx(0);
    setPhase('ask');
    setHearts(3);
    setMistakes(0);
    setDecided(0);
    setFeedback(null);
    setHint(false);
    finished.current = false;
    startRef.current = Date.now();
    setElapsed(0);
  }, [steps]);

  useEffect(() => {
    if (mode !== 'challenge' || !started) return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startRef.current) / 1000)), 500);
    return () => clearInterval(t);
  }, [mode, started, steps]);

  useEffect(() => () => {
    clearTimeout(timer.current);
    clearTimeout(actionTimer.current);
  }, []);

  const goNext = () => {
    clearTimeout(timer.current);
    clearTimeout(actionTimer.current);
    setFeedback(null);
    setHint(false);
    setWrong(null);
    setPhase('ask');
    setIdx((i) => Math.min(i + 1, steps.length - 1));
  };

  const advanceWatch = () => {
    if (step.kind === 'decide' && phase === 'ask') {
      setPhase('answer');
      sfx.pop();
      return;
    }
    if (step.kind === 'done') return;
    goNext();
  };

  useEffect(() => {
    if (!started) return;
    clearTimeout(timer.current);

    if (step.kind === 'done') {
      if (finished.current) return;
      finished.current = true;
      sfx.win();
      setPlaying(false);
      timer.current = setTimeout(() => {
        onFinish({
          mode,
          mistakes,
          correct: decided,
          total: totalDecides,
          time: Math.round((Date.now() - startRef.current) / 1000),
        });
      }, 1400);
      return;
    }

    if (mode === 'watch') {
      if (playing) {
        const delay = step.kind === 'decide' && phase === 'ask' ? 1500 : 1700;
        timer.current = setTimeout(advanceWatch, delay);
      }
      return;
    }

    if (step.kind === 'info') {
      timer.current = setTimeout(goNext, mode === 'practice' ? 1500 : 1000);
    }
  }, [idx, phase, playing, started, step]);

  const choose = (choice) => {
    if (mode === 'watch' || step.kind !== 'decide' || phase !== 'ask' || feedback || outOfHearts) return;
    if (choice === step.expected) {
      sfx.correct();
      setPhase('answer');
      setDecided((d) => d + 1);
      setFeedback({ tone: 'ok', text: step.ok, id: Date.now() });
      actionTimer.current = setTimeout(goNext, mode === 'practice' ? 1400 : 900);
    } else {
      sfx.wrong();
      setWrong(choice);
      setMistakes((m) => m + 1);
      setHearts((h) => h - 1);
      setFeedback({ tone: 'bad', text: typeof step.bad === 'function' ? step.bad(choice) : step.bad, id: Date.now() });
    }
  };

  const dismissBad = () => {
    setFeedback(null);
    setWrong(null);
  };

  if (!started) {
    return <Intro world={world} onExit={onExit} onStart={() => { setStarted(true); setPlaying(true); startRef.current = Date.now(); }} />;
  }

  const progress = mode === 'watch' ? idx / (steps.length - 1) : decided / totalDecides;
  const bubbleText = step.kind === 'decide' ? (phase === 'answer' ? step.ok : hint ? step.hint : step.say) : step.say;
  const bubbleTone = step.kind === 'decide' && phase === 'answer' ? 'ok' : step.kind === 'done' ? 'ok' : 'default';
  const mood = step.kind === 'done' ? 'party' : feedback?.tone === 'bad' ? 'sad' : step.kind === 'decide' && phase === 'ask' ? 'think' : 'happy';
  const askingNow = step.kind === 'decide' && phase === 'ask';
  const reveal = mode === 'watch' && askingNow && step.input !== 'buttons' ? step.expected : undefined;

  return (
    <div className="min-h-dvh flex flex-col max-w-xl mx-auto px-4 pt-4 pb-3">
      <header className="flex items-center gap-3">
        <button onClick={onExit} className="p-1 -ml-1" aria-label="Sair da lição">
          <CloseIcon />
        </button>
        <ProgressBar value={progress} color={world.color} />
        {mode === 'watch' ? (
          <span className="font-display font-semibold text-ink-soft text-sm">{MODE_TITLE[mode]}</span>
        ) : (
          <div className="flex items-center gap-2">
            {mode === 'challenge' && <span className="font-display font-semibold text-ink-soft tabular-nums">{elapsed}s</span>}
            <Hearts count={hearts} />
          </div>
        )}
      </header>

      <div className="mt-4 flex gap-3 items-start min-h-[92px]">
        <Mascot mood={mood} size={68} className="shrink-0" />
        <div className="flex-1 pt-1">
          <SpeechBubble tone={bubbleTone}>{bubbleText}</SpeechBubble>
        </div>
      </div>

      <div className="mt-3">
        <Scene view={view} interactive={mode !== 'watch' && askingNow && !feedback && step.input !== 'buttons'} onPick={choose} reveal={reveal} wrong={wrong} />
      </div>

      <div className="mt-3 flex items-center gap-2 flex-wrap">
        <span className="rounded-full px-3 py-1 text-sm font-bold" style={{ background: world.soft, color: world.dark }}>
          Regra: {world.rule}
        </span>
        <button
          onClick={() => setShowCode((s) => !s)}
          className={`ml-auto rounded-full px-3 py-1 text-sm font-bold flex items-center gap-1.5 border-2 ${showCode ? 'bg-ink text-white border-ink' : 'bg-white text-ink-soft border-[#E6E0F5]'}`}
        >
          <CodeIcon size={16} /> Código
        </button>
      </div>

      <AnimatePresence initial={false}>
        {showCode && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mt-2">
            <CodePanel code={world.code} line={line} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1" />

      <div className="sticky bottom-0 pt-3 pb-1 bg-paper">
        {mode === 'watch' ? (
          <div className="flex gap-3">
            <Button tone="white" className="w-16 flex items-center justify-center" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pausar' : 'Reproduzir'} disabled={step.kind === 'done'}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </Button>
            <Button tone="grape" className="flex-1" onClick={() => { setPlaying(false); advanceWatch(); }} disabled={step.kind === 'done'}>
              {step.kind === 'done' ? 'Concluído!' : 'Próximo passo'}
            </Button>
          </div>
        ) : step.input === 'buttons' && askingNow ? (
          <div className="flex gap-3">
            {step.options.map((opt) => (
              <Button
                key={opt}
                tone={world.actions[opt].tone}
                className="flex-1 text-xl"
                onClick={() => choose(opt)}
                disabled={!!feedback || outOfHearts}
              >
                {world.actions[opt].label}
              </Button>
            ))}
          </div>
        ) : (
          <div className="min-h-[52px] flex items-center justify-center text-center font-bold text-ink-soft">
            {askingNow ? TAP_HELP[world.id] : step.kind === 'done' ? 'Muito bem!' : 'Observe...'}
          </div>
        )}
        {mode === 'practice' && askingNow && !feedback && (
          <button onClick={() => setHint(true)} className="mt-2 w-full flex items-center justify-center gap-1.5 text-[15px] font-bold text-grape py-1">
            <BulbIcon size={18} /> Pedir dica
          </button>
        )}
      </div>

      <AnimatePresence>
        {feedback && (
          <motion.div
            key={feedback.id}
            initial={{ y: 140 }}
            animate={{ y: 0 }}
            exit={{ y: 160 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className={`fixed inset-x-0 bottom-0 z-30 ${feedback.tone === 'ok' ? 'bg-[#D7F7E5]' : 'bg-[#FFE1E4]'}`}
          >
            <div className="max-w-xl mx-auto px-4 pt-4 pb-5">
              <p className={`font-display font-bold text-2xl ${feedback.tone === 'ok' ? 'text-mint-dark' : 'text-coral-dark'}`}>
                {feedback.tone === 'ok' ? ['Boa!', 'Isso aí!', 'Mandou bem!', 'Perfeito!'][decided % 4] : 'Quase!'}
              </p>
              <p className={`mt-1 font-bold text-[17px] ${feedback.tone === 'ok' ? 'text-[#156B3F]' : 'text-[#A3202E]'}`}>{feedback.text}</p>
              {feedback.tone === 'bad' && !outOfHearts && (
                <Button tone="coral" className="w-full mt-3" onClick={dismissBad}>
                  Entendi
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {outOfHearts && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="fixed inset-0 z-40 bg-ink/50 flex items-end sm:items-center justify-center p-4">
            <motion.div initial={{ y: 40 }} animate={{ y: 0 }} className="w-full max-w-sm rounded-[28px] bg-white p-6 text-center">
              <Mascot mood="sad" size={90} className="mx-auto" />
              <h2 className="font-display font-bold text-2xl mt-2">Acabaram os corações</h2>
              <p className="mt-1 text-ink-soft font-bold">Errar faz parte! Tente de novo com um array novo.</p>
              <Button tone="grape" className="w-full mt-5" onClick={() => setSeed((s) => s + 1)}>
                Tentar de novo
              </Button>
              <Button tone="ghost" className="w-full mt-1" onClick={onExit}>
                Voltar ao mapa
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
