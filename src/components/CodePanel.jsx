export default function CodePanel({ code, line }) {
  return (
    <div className="rounded-2xl bg-[#2B2347] p-3 font-mono text-[13px] leading-relaxed overflow-x-auto">
      {code.map((text, i) => (
        <div
          key={i}
          className={`flex gap-3 px-2 py-0.5 rounded-md whitespace-pre transition-colors ${
            i === line ? 'bg-sun text-ink font-bold' : 'text-[#CFC7EE]'
          }`}
        >
          <span className={i === line ? 'text-ink/60' : 'text-[#7D72A8]'}>{i + 1}</span>
          <span>{text}</span>
        </div>
      ))}
    </div>
  );
}
