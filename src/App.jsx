import { useEffect, useState } from 'react';
import Home from './screens/Home';
import Lesson from './screens/Lesson';
import Quiz from './screens/Quiz';
import Result from './screens/Result';
import Race from './screens/Race';
import { nodes } from './data/worlds';
import { loadProgress, saveProgress, bumpStreak } from './lib/storage';
import { setSoundEnabled } from './lib/sound';

function starsFor(result) {
  if (result.mode === 'watch') return 3;
  if (result.mode === 'quiz') return result.mistakes === 0 ? 3 : result.mistakes === 1 ? 2 : 1;
  if (result.mode === 'challenge') {
    if (result.mistakes === 0 && result.time <= result.total * 4) return 3;
    return result.mistakes <= 1 ? 2 : 1;
  }
  return result.mistakes === 0 ? 3 : result.mistakes <= 2 ? 2 : 1;
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [screen, setScreen] = useState({ name: 'home' });

  useEffect(() => {
    saveProgress(progress);
    setSoundEnabled(progress.sound);
  }, [progress]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen.name]);

  const open = (world, node) => setScreen({ name: node.id === 'quiz' ? 'quiz' : 'lesson', world, node });
  const home = () => setScreen({ name: 'home' });

  const finish = (result) => {
    const { world, node } = screen;
    const stars = starsFor(result);
    const key = `${world.id}:${node.id}`;
    const xp = nodes.find((n) => n.id === node.id).xp + (stars - 1) * 5;
    const streak = bumpStreak(progress.streak);
    setProgress((p) => ({
      ...p,
      xp: p.xp + xp,
      streak,
      done: { ...p.done, [key]: Math.max(stars, p.done[key] ?? 0) },
    }));
    setScreen({ name: 'result', world, node, result: { ...result, stars, xp, streak: streak.count } });
  };

  if (screen.name === 'lesson') {
    return <Lesson key={`${screen.world.id}-${screen.node.id}`} world={screen.world} mode={screen.node.id} onExit={home} onFinish={finish} />;
  }
  if (screen.name === 'quiz') {
    return <Quiz world={screen.world} onExit={home} onFinish={finish} />;
  }
  if (screen.name === 'result') {
    return <Result world={screen.world} result={screen.result} onContinue={home} />;
  }
  if (screen.name === 'race') {
    return <Race onExit={home} onDone={() => setProgress((p) => ({ ...p, races: p.races + 1 }))} />;
  }
  return (
    <Home
      progress={progress}
      onOpen={open}
      onRace={() => setScreen({ name: 'race' })}
      onToggleSound={() => setProgress((p) => ({ ...p, sound: !p.sound }))}
    />
  );
}
