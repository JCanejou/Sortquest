import { motion, AnimatePresence } from 'motion/react';
import { HeartIcon } from './Icons';

export function ProgressBar({ value, color = '#2FCB7A' }) {
  return (
    <div className="h-4 flex-1 rounded-full bg-[#ECE7F7] overflow-hidden" role="progressbar" aria-valuenow={Math.round(value * 100)} aria-valuemin={0} aria-valuemax={100}>
      <motion.div
        className="h-full rounded-full relative"
        style={{ background: color }}
        animate={{ width: `${Math.max(4, value * 100)}%` }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
      >
        <div className="absolute left-2 right-2 top-1 h-1 rounded-full bg-white/40" />
      </motion.div>
    </div>
  );
}

export function Hearts({ count, max = 3 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} de ${max} corações`}>
      {Array.from({ length: max }, (_, i) => (
        <motion.div key={i} animate={{ scale: i < count ? 1 : 0.8 }} transition={{ type: 'spring', stiffness: 300 }}>
          <HeartIcon filled={i < count} size={24} />
        </motion.div>
      ))}
    </div>
  );
}

export function SpeechBubble({ children, tone = 'default' }) {
  const styles = {
    default: 'bg-white border-[#E6E0F5] text-ink',
    ok: 'bg-[#E4FBEF] border-[#A9EDC8] text-[#156B3F]',
    bad: 'bg-[#FFECEE] border-[#FFC2C8] text-[#A3202E]',
  };
  return (
    <div className={`relative rounded-2xl border-2 px-4 py-3 font-bold text-[17px] leading-snug ${styles[tone]}`}>
      <span
        className={`absolute -left-[9px] top-6 w-4 h-4 rotate-45 border-l-2 border-b-2 ${styles[tone]}`}
        aria-hidden="true"
      />
      <AnimatePresence mode="wait">
        <motion.span
          key={typeof children === 'string' ? children : 'node'}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="relative block"
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

const TONES = {
  grape: 'bg-grape border-grape-dark text-white',
  mint: 'bg-mint border-mint-dark text-white',
  sun: 'bg-sun border-sun-dark text-ink',
  coral: 'bg-coral border-coral-dark text-white',
  blue: 'bg-[#2BA8F0] border-[#1479C2] text-white',
  orange: 'bg-[#FF9F1C] border-[#D9790A] text-white',
  white: 'bg-white border-[#E1DAF2] text-ink',
  ghost: 'bg-transparent border-transparent text-ink-soft',
};

export function Button({ tone = 'grape', className = '', children, ...props }) {
  return (
    <button
      className={`btn3d rounded-2xl border-2 font-display font-semibold text-lg tracking-wide px-5 py-3 min-h-[52px] disabled:opacity-40 ${TONES[tone]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
