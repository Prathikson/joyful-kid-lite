/** Original mark: a pastel pinwheel with a smiling centre. */
export function Mark({ className = "size-12" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <g className="spin-slow">
        {[["#f6a9bd", 0], ["#ffc9a3", 60], ["#ffe07d", 120], ["#9fdcc0", 180], ["#a8d2f7", 240], ["#c5b3f0", 300]].map(([c, r]) => (
          <path key={r} d="M32 32C24 22 26 7 38 3c9 8 7 22-6 29z" fill={c as string} transform={`rotate(${r} 32 32)`} />
        ))}
      </g>
      <circle cx="32" cy="32" r="12.5" fill="#fff" />
      <path d="M26.5 29.5q2-2.5 4 0M33.5 29.5q2-2.5 4 0M26.5 34.5q5.5 6 11 0" stroke="#3d3456" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo() {
  return (
    <span className="group flex items-center gap-2.5">
      <Mark className="size-11 shrink-0 sm:size-12" />
      <span className="leading-none">
        <span className="font-display block text-lg sm:text-[1.35rem]">raising a <em className="text-plum">joyful</em> kid</span>
        <span className="mt-1 block text-[0.65rem] font-bold uppercase tracking-[0.22em] text-muted">with Priyanka Mumma</span>
      </span>
    </span>
  );
}
