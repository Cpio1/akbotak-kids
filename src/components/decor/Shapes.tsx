/** Декор и разделители секций. Всё нарисовано в SVG и скрыто от скринридеров. */
type P = { className?: string; style?: React.CSSProperties };

export function Flower({ className, style, color = "#FF997D", core = "#FFDB65" }: P & { color?: string; core?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="24" cy="12.5" rx="8" ry="10.5" fill={color} transform={`rotate(${a} 24 24)`} />
      ))}
      <circle cx="24" cy="24" r="6.5" fill={core} />
    </svg>
  );
}

export function Sun({ className, style }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden>
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d="M32 3c3 4 3 8 0 11-3-3-3-7 0-11Z" fill="#F2B91C" transform={`rotate(${i * 36} 32 32)`} />
      ))}
      <circle cx="32" cy="32" r="15.5" fill="#FFDB65" />
      <g fill="#262F5E">
        <circle cx="27" cy="31" r="1.7" />
        <circle cx="37" cy="31" r="1.7" />
        <path d="M28 36.5c2.5 2.6 5.5 2.6 8 0" stroke="#262F5E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function Rainbow({ className, style }: P) {
  return (
    <svg viewBox="0 0 96 56" className={className} style={style} fill="none" strokeWidth="7" strokeLinecap="round" aria-hidden>
      <path d="M8 46a40 40 0 0 1 80 0" stroke="#FF997D" />
      <path d="M17 46a31 31 0 0 1 62 0" stroke="#FFDB65" />
      <path d="M26 46a22 22 0 0 1 44 0" stroke="#8EBBFF" />
      <path d="M35 46a13 13 0 0 1 26 0" stroke="#B6A0ED" />
    </svg>
  );
}

export function Butterfly({ className, style, color = "#B6A0ED" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} style={style} aria-hidden>
      <path d="M23 20C18 4 3 2 3 12c0 8 10 11 20 9ZM25 20C30 4 45 2 45 12c0 8-10 11-20 9Z" fill={color} />
      <path d="M23 21c-9 0-15 5-13 11s11 3 13-9ZM25 21c9 0 15 5 13 11s-11 3-13-9Z" fill="#FFDB65" />
      <path d="M24 13v18M24 13c-1-4-3-6-5-7M24 13c1-4 3-6 5-7" stroke="#262F5E" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Balloon({ className, style, color = "#FF997D" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 72" className={className} style={style} aria-hidden>
      <path d="M20 44c-4 8 5 12 0 26" stroke="#B6A0ED" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M20 2c10 0 16 8 16 17 0 12-9 22-16 22S4 31 4 19C4 10 10 2 20 2Z" fill={color} />
      <path d="m16 45 4-5 4 5Z" fill={color} />
      <ellipse cx="13" cy="14" rx="3.4" ry="5.5" fill="#fff" opacity=".5" transform="rotate(24 13 14)" />
    </svg>
  );
}

export function Moon({ className, style, color = "#B6A0ED" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M31 4a20 20 0 1 0 13 28A17 17 0 0 1 31 4Z" fill={color} />
      <circle cx="19" cy="27" r="1.8" fill="#262F5E" />
      <path d="M22 33c2 1 4 1 6-.5" stroke="#262F5E" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Leaf({ className, style, color = "#7FD0A8" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden>
      <path d="M4 36C2 16 14 4 36 4c1 21-10 33-32 32Z" fill={color} />
      <path d="M5 35 26 14M14 26l-1-8M19 21l8 1" stroke="#fff" strokeOpacity=".7" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

const edges = {
  clouds: "M0 0h1440v16c-18 26-62 26-84 8-20 24-76 26-98 2-24 20-70 18-88-4-22 26-84 30-108 4-20 18-62 18-82-2-24 28-92 28-112 2-20 16-58 14-76-4-26 26-86 26-108 2-22 22-74 22-96 0-20 20-66 20-86-2-24 28-90 28-112 2-20 18-60 16-80-4-24 26-84 28-106 4-18 18-56 16-74-2C44 34 12 34 0 18Z",
  wave: "M0 0h1440v20c-140 24-280 24-420 4S760 2 620 20 340 44 200 24 60 12 0 20Z",
  drips: "M0 0h1440v10c-40 0-50 4-58 18s-30 14-38 0-28-18-70-18-60 2-68 12-26 10-34 0-60-12-110-12-56 8-64 24-32 16-40 0-40-24-90-24-70 0-80 10-28 10-36 0-70-10-120-10-52 8-60 22-32 14-40 0-36-22-84-22-76 2-84 14-28 12-36 0-60-14-110-14-40 6-48 20-30 14-38 0S30 10 0 10Z",
  scallop: `M0 0h1440v8${Array.from({ length: 18 }, () => "a40 30 0 0 1-80 0").join("")}Z`,
  hills: "M0 0h1440v6C1300 10 1240 40 1110 38S930 8 800 10 600 42 470 38 300 6 190 10 60 30 0 34Z",
  petals: `M0 0h1440v6${Array.from({ length: 12 }, () => "c-8 34-40 40-60 14-20 26-52 20-60-14").join("")}Z`,
} as const;

/** Верхний край секции: цвет предыдущего раздела «стекает» фигурной линией. На телефоне рисунок не сплющивается. */
export function Edge({ kind, color }: { kind: keyof typeof edges; color: string }) {
  return (
    <div className="pointer-events-none absolute inset-x-0 -top-px -z-10 h-5 overflow-hidden sm:h-8" aria-hidden>
      <svg viewBox="0 0 1440 46" preserveAspectRatio="none" className="h-full w-full min-w-[900px] max-w-none">
        <path d={edges[kind]} fill={color} />
      </svg>
    </div>
  );
}
