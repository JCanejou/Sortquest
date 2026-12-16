import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Mascot from '../components/Mascot';
import { Button, SpeechBubble } from '../components/Bits';
import { FlameIcon, GemIcon, SoundIcon, StarIcon, LockIcon, NodeIcon, WorldIcon } from '../components/Icons';
import { worlds, nodes } from '../data/worlds';

const OFFSETS = [0, 46, 0, -46];

function nodeKey(worldId, nodeId) {
  return `${worldId}:${nodeId}`;
}

function nextNode(done) {
  for (const w of worlds) {
    for (const n of nodes) {
      if (!done[nodeKey(w.id, n.id)]) return nodeKey(w.id, n.id);
    }
  }
  return null;
}

function greeting(progress) {
  const total = worlds.length * nodes.length;
  const count = Object.keys(progress.done).length;
  if (count === 0) return 'Oi! Eu sou o Ordi. Vamos aprender a ordenar coisas? Comece pelo Aquário!';
  if (count === total) return 'Você completou todos os mundos! Que tal uma Corrida dos Algoritmos?';
  return `Você já fez ${count} de ${total} lições. Bora continuar!`;
}

export default function Home({ progress, onOpen, onRace, onToggleSound }) {
  const [pending, setPending] = useState(null);
  const recommended = nextNode(progress.done);
  const totalStars = Object.values(progress.done).reduce((s, v) => s + v, 0);

  const open = (world, node, locked) => {
    if (locked) setPending({ world, node });
    else onOpen(world, node);
  };

  return (
    <div className="min-h-dvh dots-bg">
      <header className="sticky top-0 z-20 bg-paper/95 backdrop-blur border-b-2 border-[#EFE9FA]">
        <div className="max-w-xl mx-auto px-4 h-16 flex items-center gap-3">
          <h1 className="font-display font-bold text-[26px] text-grape tracking-tight">SortQuest</h1>
          <div className="ml-auto flex items-center gap-3 font-display font-bold">
            <span className="flex items-center gap-1 text-[#D9790A]" title="Sequência de dias">
              <FlameIcon active={progress.streak.count > 0} size={24} /> {progress.streak.count}
            </span>
            <span className="flex items-center gap-1 text-grape" title="XP">
              <GemIcon size={22} /> {progress.xp}
            </span>
            <span className="flex items-center gap-1 text-sun-dark" title="Estrelas">
              <StarIcon size={22} /> {totalStars}
            </span>
            <button onClick={onToggleSound} className="p-1" aria-label={progress.sound ? 'Desligar som' : 'Ligar som'}>
              <SoundIcon on={progress.sound} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 pb-16">
        <div className="mt-5 flex gap-3 items-start">
          <Mascot mood="happy" size={76} className="shrink-0 bob" />
          <div className="flex-1 pt-2">
            <SpeechBubble>{greeting(progress)}</SpeechBubble>
          </div>
        </div>

        {worlds.map((world, wi) => {
          const doneCount = nodes.filter((n) => progress.done[nodeKey(world.id, n.id)]).length;
          return (
            <section key={world.id} className="mt-8">
              <div className="rounded-[24px] p-4 text-white flex items-center gap-3 border-b-[6px]" style={{ background: world.color, borderColor: world.dark }}>
                <div className="shrink-0 rounded-2xl p-1.5" style={{ background: world.dark }}>
                  <WorldIcon world={world.id} size={44} />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm opacity-90">
                    Mundo {wi + 1} · {world.algo}
                  </p>
                  <h2 className="font-display font-bold text-[22px] leading-tight">{world.name}</h2>
                </div>
                <div className="ml-auto text-right shrink-0">
                  <p className="font-display font-bold text-lg">
                    {doneCount}/{nodes.length}
                  </p>
                  <p className="text-xs font-bold opacity-90">lições</p>
                </div>
              </div>

              <div className="relative flex flex-col items-center gap-5 py-6">
                {nodes.map((node, ni) => {
                  const key = nodeKey(world.id, node.id);
                  const stars = progress.done[key];
                  const prevDone = ni === 0 || progress.done[nodeKey(world.id, nodes[ni - 1].id)];
                  const locked = !stars && !prevDone;
                  const isNext = recommended === key;
                  return (
                    <div key={node.id} className="relative flex flex-col items-center" style={{ transform: `translateX(${OFFSETS[ni]}px)` }}>
                      {isNext && (
                        <motion.div
                          className="absolute -top-9 z-10 rounded-xl bg-white border-2 border-[#E1DAF2] px-3 py-1 font-display font-bold text-sm whitespace-nowrap"
                          style={{ color: world.dark }}
                          animate={{ y: [0, -5, 0] }}
                          transition={{ repeat: Infinity, duration: 1.4 }}
                        >
                          COMEÇAR
                        </motion.div>
                      )}
                      <button
                        onClick={() => open(world, node, locked)}
                        className={`btn3d w-[76px] h-[70px] rounded-[50%] border-2 flex items-center justify-center ${isNext ? 'pulse-ring' : ''}`}
                        style={
                          locked
                            ? { background: '#E5E0F0', borderColor: '#CFC8E0', color: '#B7AFCC' }
                            : stars
                              ? { background: '#FFC93C', borderColor: '#E0A400', color: '#E0A400' }
                              : { background: world.color, borderColor: world.dark, color: world.dark }
                        }
                        aria-label={`${node.label} — ${world.name}${locked ? ' (bloqueada)' : ''}`}
                      >
                        {locked ? <LockIcon size={30} /> : <NodeIcon type={node.id} size={34} color="#fff" />}
                      </button>
                      <span className="mt-1.5 font-display font-semibold text-[15px]">{node.label}</span>
                      {stars ? (
                        <span className="flex">
                          {[1, 2, 3].map((n) => (
                            <StarIcon key={n} size={16} filled={n <= stars} />
                          ))}
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-ink-soft">+{node.xp} XP</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}

        <section className="mt-6 rounded-[24px] bg-ink text-white p-5">
          <p className="font-display text-sm text-sun">Complexidade na prática</p>
          <h2 className="font-display font-bold text-2xl">Corrida dos Algoritmos</h2>
          <p className="mt-1 font-bold text-[#CFC7EE]">Dois algoritmos ordenam o mesmo array. Quem faz menos comparações vence!</p>
          <Button tone="sun" className="w-full mt-4" onClick={onRace}>
            Abrir a corrida
          </Button>
        </section>
      </main>

      <AnimatePresence>
        {pending && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-ink/50 flex items-end sm:items-center justify-center p-4" onClick={() => setPending(null)}>
            <motion.div initial={{ y: 40 }} animate={{ y: 0 }} className="w-full max-w-sm rounded-[28px] bg-white p-6 text-center" onClick={(e) => e.stopPropagation()}>
              <Mascot mood="think" size={80} className="mx-auto" />
              <h2 className="font-display font-bold text-xl mt-2">Essa lição ainda está trancada</h2>
              <p className="mt-1 font-bold text-ink-soft">O ideal é fazer a lição anterior primeiro. Quer jogar mesmo assim?</p>
              <Button tone="grape" className="w-full mt-5" onClick={() => { onOpen(pending.world, pending.node); setPending(null); }}>
                Jogar mesmo assim
              </Button>
              <Button tone="ghost" className="w-full mt-1" onClick={() => setPending(null)}>
                Voltar
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
