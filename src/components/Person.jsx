const SKIN = ['#F5C9A4', '#D9A27A', '#A8714B', '#7A4E2D', '#F1D3B6'];
const HAIR = ['#3B2A1E', '#1F1A2E', '#7A3E12', '#C98A2B', '#3B2A1E'];
const PANTS = ['#3B3355', '#2E4A7A', '#4B3B2A'];

export default function Person({ value, ratio, shirt, glow = false, crown = false }) {
  const H = 100 * ratio;
  const top = 100 - H;
  const headCy = top + 12;
  const torsoTop = top + 22;
  const torsoH = Math.max(14, (H - 22) * 0.5);
  const legTop = torsoTop + torsoH - 4;
  const legH = 100 - legTop;
  const skin = SKIN[value % SKIN.length];
  const hair = HAIR[value % HAIR.length];
  const pants = PANTS[value % PANTS.length];

  return (
    <svg viewBox="0 -14 40 114" className={`w-full h-full overflow-visible ${glow ? 'drop-shadow-[0_0_7px_rgba(255,201,60,1)]' : ''}`} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <ellipse cx="20" cy="99" rx="14" ry="2.5" fill="#000" opacity="0.15" />
      <rect x="11" y={legTop} width="7.5" height={legH} rx="3" fill={pants} />
      <rect x="21.5" y={legTop} width="7.5" height={legH} rx="3" fill={pants} />
      <rect x="1.5" y={torsoTop + 3} width="7" height={torsoH * 0.85} rx="3.5" fill={shirt} />
      <rect x="31.5" y={torsoTop + 3} width="7" height={torsoH * 0.85} rx="3.5" fill={shirt} />
      <rect x="6" y={torsoTop} width="28" height={torsoH} rx="8" fill={shirt} />
      <circle cx="20" cy={headCy} r="11" fill={skin} />
      <path d={`M9 ${headCy - 1} Q12 ${headCy - 13} 20 ${headCy - 11} Q29 ${headCy - 12} 31 ${headCy - 1} Q26 ${headCy - 7} 20 ${headCy - 6} Q13 ${headCy - 7} 9 ${headCy - 1}z`} fill={hair} />
      <circle cx="16" cy={headCy + 1} r="1.7" fill="#2B2347" />
      <circle cx="24" cy={headCy + 1} r="1.7" fill="#2B2347" />
      <path d={`M16.5 ${headCy + 5.5} Q20 ${headCy + 8.5} 23.5 ${headCy + 5.5}`} stroke="#2B2347" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {crown && <path d={`M10 ${headCy - 10} L12 ${headCy - 22} L16.5 ${headCy - 15} L20 ${headCy - 24} L23.5 ${headCy - 15} L28 ${headCy - 22} L30 ${headCy - 10} Z`} fill="#FFC93C" stroke="#E0A400" strokeWidth="1.2" strokeLinejoin="round" />}
    </svg>
  );
}
