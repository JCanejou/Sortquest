export default function Mascot({ mood = 'happy', size = 88, className = '' }) {
  const eyes = {
    happy: (
      <>
        <ellipse cx="38" cy="46" rx="7" ry="9" fill="#2B2347" />
        <ellipse cx="62" cy="46" rx="7" ry="9" fill="#2B2347" />
        <circle cx="40" cy="43" r="2.6" fill="#fff" />
        <circle cx="64" cy="43" r="2.6" fill="#fff" />
      </>
    ),
    think: (
      <>
        <ellipse cx="38" cy="46" rx="7" ry="9" fill="#2B2347" />
        <ellipse cx="62" cy="46" rx="7" ry="9" fill="#2B2347" />
        <circle cx="41" cy="41" r="2.6" fill="#fff" />
        <circle cx="65" cy="41" r="2.6" fill="#fff" />
        <path d="M30 33 L44 31" stroke="#2B2347" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    sad: (
      <>
        <ellipse cx="38" cy="48" rx="6" ry="7" fill="#2B2347" />
        <ellipse cx="62" cy="48" rx="6" ry="7" fill="#2B2347" />
        <path d="M30 36 L44 40 M70 36 L56 40" stroke="#2B2347" strokeWidth="3" strokeLinecap="round" />
      </>
    ),
    party: (
      <>
        <path d="M31 47 Q38 38 45 47" stroke="#2B2347" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M55 47 Q62 38 69 47" stroke="#2B2347" strokeWidth="4" fill="none" strokeLinecap="round" />
      </>
    ),
  };

  const mouth = {
    happy: <path d="M40 60 Q50 70 60 60" stroke="#2B2347" strokeWidth="4" fill="none" strokeLinecap="round" />,
    think: <path d="M43 63 L57 61" stroke="#2B2347" strokeWidth="4" fill="none" strokeLinecap="round" />,
    sad: <path d="M41 66 Q50 58 59 66" stroke="#2B2347" strokeWidth="4" fill="none" strokeLinecap="round" />,
    party: <path d="M38 58 Q50 76 62 58 Z" fill="#2B2347" />,
  };

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      role="img"
      aria-label="Ordi, o mascote do SortQuest"
    >
      <line x1="50" y1="14" x2="50" y2="4" stroke="#5B3FD9" strokeWidth="4" strokeLinecap="round" />
      <path d="M50 -2 L53 4 L59 4.5 L54.5 8.5 L56 14.5 L50 11 L44 14.5 L45.5 8.5 L41 4.5 L47 4 Z" fill="#FFC93C" />
      <ellipse cx="50" cy="94" rx="30" ry="5" fill="#2B2347" opacity="0.12" />
      <path d="M12 56 C12 28 30 14 50 14 C70 14 88 28 88 56 C88 80 72 92 50 92 C28 92 12 80 12 56 Z" fill="#7C5CFF" />
      <path d="M20 58 C20 38 33 26 50 26 C67 26 80 38 80 58 C80 76 68 86 50 86 C32 86 20 76 20 58 Z" fill="#9B82FF" />
      <ellipse cx="28" cy="30" rx="8" ry="5" fill="#fff" opacity="0.35" transform="rotate(-30 28 30)" />
      <circle cx="29" cy="60" r="5" fill="#FF8FB1" opacity="0.6" />
      <circle cx="71" cy="60" r="5" fill="#FF8FB1" opacity="0.6" />
      {eyes[mood]}
      {mouth[mood]}
      {mood === 'party' && (
        <>
          <path d="M8 40 L2 30 M10 30 L8 22 M92 40 L98 30 M90 30 L92 22" stroke="#FFC93C" strokeWidth="3" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}
