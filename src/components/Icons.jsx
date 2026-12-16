export function HeartIcon({ filled = true, size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 5.3 3 1.7-1.9 3.2-3 5.3-3 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"
        fill={filled ? '#FF5D6C' : '#E5E0F0'}
      />
      {filled && <ellipse cx="7.5" cy="8.5" rx="2" ry="1.3" fill="#fff" opacity="0.6" transform="rotate(-30 7.5 8.5)" />}
    </svg>
  );
}

export function FlameIcon({ active = true, size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill={active ? '#FF9F1C' : '#D9D3E6'} />
      <path d="M12 12c.6 2 3 3 3 5.5a3 3 0 0 1-6 0c0-1.5 1-2.5 1.6-3 .2 1 .7 1.5 1.2 1.5 0-1.7-.4-2.8.2-4z" fill={active ? '#FFD23F' : '#ECE8F4'} />
    </svg>
  );
}

export function GemIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M6 3h12l4 6-10 12L2 9z" fill="#7C5CFF" />
      <path d="M6 3l3 6h6l3-6M2 9h20M9 9l3 12 3-12" stroke="#B9A8FF" strokeWidth="1.2" fill="none" />
    </svg>
  );
}

export function StarIcon({ filled = true, size = 32 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"
        fill={filled ? '#FFC93C' : '#E5E0F0'}
        stroke={filled ? '#E0A400' : '#D2CBE3'}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LockIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="5" y="10" width="14" height="11" rx="3" fill="#B7AFCC" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#B7AFCC" strokeWidth="2.6" fill="none" />
    </svg>
  );
}

export function SoundIcon({ on = true, size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M4 9h4l5-4v14l-5-4H4z" fill="#6B6290" />
      {on ? (
        <path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="#6B6290" strokeWidth="2" fill="none" strokeLinecap="round" />
      ) : (
        <path d="M16 9l5 6M21 9l-5 6" stroke="#6B6290" strokeWidth="2" strokeLinecap="round" />
      )}
    </svg>
  );
}

export function CloseIcon({ size = 26 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="#9A92B5" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function BulbIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" fill="#FFC93C" />
      <rect x="8.5" y="18" width="7" height="2.4" rx="1" fill="#B7AFCC" />
      <rect x="9.5" y="21" width="5" height="1.6" rx=".8" fill="#B7AFCC" />
    </svg>
  );
}

export function CodeIcon({ size = 22 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PlayIcon({ size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
    </svg>
  );
}

export function PauseIcon({ size = 24 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect x="6" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor" />
      <rect x="13.5" y="4.5" width="4.5" height="15" rx="1.2" fill="currentColor" />
    </svg>
  );
}

export function NodeIcon({ type, size = 34, color = '#fff' }) {
  if (type === 'watch') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" fill={color} />
        <circle cx="12" cy="12" r="3.6" fill="currentColor" />
      </svg>
    );
  }
  if (type === 'practice') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <path d="M9 11V5.5a1.8 1.8 0 0 1 3.6 0V10l.1-1.2a1.8 1.8 0 0 1 3.5.3l.1 1 .2-.7a1.7 1.7 0 0 1 3.3.6V15c0 4-2.6 7-6.6 7-2.9 0-4.6-1.6-6-3.6L4.7 15a1.8 1.8 0 0 1 2.8-2.3z" fill={color} />
      </svg>
    );
  }
  if (type === 'quiz') {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
        <circle cx="12" cy="12" r="10" fill={color} />
        <path d="M9.2 9.3a2.9 2.9 0 1 1 4 2.7c-.8.4-1.2.9-1.2 1.8v.4" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <circle cx="12" cy="17.3" r="1.4" fill="currentColor" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path d="M5 3h14v4a7 7 0 0 1-14 0z" fill={color} />
      <path d="M5 5H2.5a3.5 3.5 0 0 0 3.6 4M19 5h2.5a3.5 3.5 0 0 1-3.6 4" stroke={color} strokeWidth="2" fill="none" />
      <rect x="10.5" y="13" width="3" height="4" fill={color} />
      <rect x="7" y="17" width="10" height="3.5" rx="1.2" fill={color} />
    </svg>
  );
}

export function WorldIcon({ world, size = 48 }) {
  if (world === 'bubble') {
    return (
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
        <circle cx="20" cy="28" r="14" fill="#fff" opacity="0.95" />
        <circle cx="36" cy="14" r="8" fill="#fff" opacity="0.8" />
        <circle cx="38" cy="34" r="5" fill="#fff" opacity="0.65" />
        <ellipse cx="15" cy="22" rx="4" ry="2.6" fill="#2BA8F0" opacity="0.35" transform="rotate(-35 15 22)" />
      </svg>
    );
  }
  if (world === 'selection') {
    return (
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
        <rect x="5" y="26" width="9" height="16" rx="3" fill="#fff" />
        <rect x="19" y="18" width="9" height="24" rx="3" fill="#fff" />
        <rect x="33" y="8" width="9" height="34" rx="3" fill="#fff" />
        <circle cx="9.5" cy="21" r="4" fill="#fff" />
        <circle cx="23.5" cy="13" r="4" fill="#fff" />
        <circle cx="37.5" cy="3.8" r="3.4" fill="#fff" />
      </svg>
    );
  }
  if (world === 'insertion') {
    return (
      <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
        <rect x="6" y="10" width="18" height="26" rx="3" fill="#fff" opacity="0.7" transform="rotate(-14 15 23)" />
        <rect x="15" y="9" width="18" height="26" rx="3" fill="#fff" opacity="0.85" />
        <rect x="24" y="10" width="18" height="26" rx="3" fill="#fff" transform="rotate(14 33 23)" />
        <path d="M33 18l2.5 4.5L33 27l-2.5-4.5z" fill="#FF5D6C" transform="rotate(14 33 23)" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path d="M8 22l7 7 9-14 9 14 7-7-3 18H11z" fill="#fff" />
      <circle cx="8" cy="20" r="3" fill="#fff" />
      <circle cx="24" cy="12" r="3" fill="#fff" />
      <circle cx="40" cy="20" r="3" fill="#fff" />
    </svg>
  );
}
