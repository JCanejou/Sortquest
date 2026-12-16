import { useMemo } from 'react';
import { motion } from 'motion/react';

const COLORS = ['#7C5CFF', '#FFC93C', '#2FCB7A', '#FF5D6C', '#2BA8F0', '#FF9F1C'];

export default function Confetti({ count = 40 }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.4,
        duration: 1.6 + Math.random() * 1.2,
        rotate: Math.random() * 720 - 360,
        color: COLORS[i % COLORS.length],
        w: 8 + Math.random() * 8,
        h: 10 + Math.random() * 10,
        drift: Math.random() * 80 - 40,
      })),
    [count]
  );

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50" aria-hidden="true">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -40, x: 0, rotate: 0, opacity: 1 }}
          animate={{ y: '110vh', x: p.drift, rotate: p.rotate, opacity: [1, 1, 0.8] }}
          transition={{ duration: p.duration, delay: p.delay, ease: 'easeIn' }}
          style={{
            position: 'absolute',
            left: `${p.x}%`,
            width: p.w,
            height: p.h,
            background: p.color,
            borderRadius: 3,
          }}
        />
      ))}
    </div>
  );
}
