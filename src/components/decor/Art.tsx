/**
 * Лёгкие SVG-иллюстрации в стиле «Планета детства».
 * Все декоративные фигуры aria-hidden — они не мешают чтению и скринридерам.
 */
type P = { className?: string; style?: React.CSSProperties };

const C = {
  sky: "#8EBBFF",
  skyD: "#5B8FE8",
  lilac: "#B6A0ED",
  lilacD: "#8C72DA",
  sun: "#FFDB65",
  sunD: "#F2B91C",
  coral: "#FF997D",
  coralD: "#EC6F4F",
  ink: "#262F5E",
  white: "#FFFFFF",
};
export const palette = C;

type Tone = "sky" | "lilac" | "sun" | "coral";
const tones: Record<Tone, [string, string, string]> = {
  sky: [C.sky, C.skyD, "#CFE1FF"],
  lilac: [C.lilac, C.lilacD, "#E3DAFA"],
  sun: [C.sun, C.sunD, "#FFF0BC"],
  coral: [C.coral, C.coralD, "#FFD3C7"],
};

/** Планета с кратерами и (по желанию) кольцом */
export function Planet({ tone = "sky", ring, ringTone, className, style }: P & { tone?: Tone; ring?: boolean; ringTone?: Tone }) {
  const [a, b, c] = tones[tone];
  const r = tones[ringTone ?? (tone === "sun" ? "coral" : "sun")][0];
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden>
      {ring && <path d="M8 60c-6-9 34-26 60-30s30 2 28 9" fill="none" stroke={r} strokeWidth="5" strokeLinecap="round" opacity=".9" />}
      <circle cx="50" cy="50" r="30" fill={a} />
      <path d="M50 20a30 30 0 0 1 0 60 26 30 0 0 0 0-60Z" fill={b} opacity=".35" />
      <circle cx="40" cy="40" r="5.5" fill={c} opacity=".9" />
      <circle cx="58" cy="60" r="7" fill={b} opacity=".35" />
      <circle cx="61" cy="36" r="3" fill={c} opacity=".9" />
      <ellipse cx="36" cy="31" rx="6" ry="3" fill="#fff" opacity=".55" transform="rotate(-30 36 31)" />
      {ring && <path d="M92 39c2 8-30 24-56 28S6 69 8 60" fill="none" stroke={r} strokeWidth="5" strokeLinecap="round" />}
    </svg>
  );
}

/** Четырёхлучевая звёздочка-искорка */
export function Sparkle({ color = C.sun, className, style }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden>
      <path d="M12 1.5c.9 5.6 4.9 9.6 10.5 10.5-5.6.9-9.6 4.9-10.5 10.5C11.1 16.9 7.1 12.9 1.5 12 7.1 11.1 11.1 7.1 12 1.5Z" fill={color} />
    </svg>
  );
}

/** Пятиконечная пухлая звезда */
export function Star({ color = C.sun, face, className, style }: P & { color?: string; face?: boolean }) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path
        d="M24 4.5c1.3 0 2.2.8 2.8 2l4.3 8.7 9.6 1.4c2.7.4 3.7 3.6 1.8 5.5l-7 6.8 1.7 9.6c.5 2.7-2.4 4.7-4.8 3.5L24 37.4 15.4 42c-2.4 1.3-5.3-.8-4.8-3.5l1.7-9.6-7-6.8c-2-1.9-.9-5.1 1.8-5.5l9.6-1.4 4.3-8.7c.6-1.2 1.6-2 3-2Z"
        fill={color}
      />
      {face && (
        <g fill={C.ink}>
          <circle cx="19.5" cy="24" r="1.8" />
          <circle cx="28.5" cy="24" r="1.8" />
          <path d="M20.5 29c2 2 5 2 7 0" stroke={C.ink} strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <circle cx="16.5" cy="28" r="1.8" fill={C.coral} opacity=".7" />
          <circle cx="31.5" cy="28" r="1.8" fill={C.coral} opacity=".7" />
        </g>
      )}
    </svg>
  );
}

/** Комета с хвостом */
export function Comet({ className, style }: P) {
  return (
    <svg viewBox="0 0 120 40" className={className} style={style} aria-hidden>
      <path d="M4 24C36 20 66 13 96 12" stroke={C.lilac} strokeWidth="3" strokeLinecap="round" opacity=".5" fill="none" />
      <path d="M18 30C46 26 72 20 96 17" stroke={C.sky} strokeWidth="3" strokeLinecap="round" opacity=".55" fill="none" />
      <path d="M34 15C56 13 76 12 96 14" stroke={C.coral} strokeWidth="2.5" strokeLinecap="round" opacity=".45" fill="none" />
      <circle cx="102" cy="15" r="10" fill={C.sun} />
      <circle cx="99" cy="12" r="3" fill="#fff" opacity=".7" />
    </svg>
  );
}

/** Пушистое облако */
export function Cloud({ className, style, color = "#fff" }: P & { color?: string }) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden>
      <path d="M22 56C10 56 2 49 2 40s7-15 16-15c1-12 11-21 24-21 10 0 18 5 22 13 3-2 7-3 11-3 11 0 20 8 21 18h2c10 0 18 7 18 16s-7 8-16 8Z" fill={color} />
    </svg>
  );
}

/** Маленькая ракета */
export function Rocket({ className, style, flame = true }: P & { flame?: boolean }) {
  return (
    <svg viewBox="0 0 64 96" className={className} style={style} aria-hidden>
      {flame && (
        <g className="origin-top animate-[twinkle_0.9s_ease-in-out_infinite]" style={{ transformOrigin: "32px 76px" }}>
          <path d="M24 74c0 10 4 16 8 20 4-4 8-10 8-20Z" fill={C.coral} />
          <path d="M28 74c0 6 2 10 4 13 2-3 4-7 4-13Z" fill={C.sun} />
        </g>
      )}
      <path d="M14 58 4 72c-1 2 0 4 2 4h14Z" fill={C.lilac} />
      <path d="M50 58l10 14c1 2 0 4-2 4H44Z" fill={C.lilac} />
      <path d="M32 2C18 14 14 32 16 62c0 6 4 12 8 12h16c4 0 8-6 8-12 2-30-2-48-16-60Z" fill="#fff" stroke={C.sky} strokeWidth="3" />
      <path d="M32 2c-6 5-10 11-12 18h24C42 13 38 7 32 2Z" fill={C.coral} />
      <circle cx="32" cy="38" r="8.5" fill={C.sky} stroke="#fff" strokeWidth="3" />
      <circle cx="29.5" cy="35.5" r="2.5" fill="#fff" opacity=".8" />
      <path d="M32 60v14" stroke={C.lilac} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

/** Шестерёнка */
export function Gear({ className, style, color = C.sun }: P & { color?: string }) {
  const teeth = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <g fill={color}>
        {teeth.map((a) => (
          <rect key={a} x="20" y="1.5" width="8" height="10" rx="2.5" transform={`rotate(${a} 24 24)`} />
        ))}
        <circle cx="24" cy="24" r="15" />
      </g>
      <circle cx="24" cy="24" r="6" fill="#fff" />
    </svg>
  );
}

/** Дружелюбный робот */
export function Robot({ className, style, tone = "sky" }: P & { tone?: Tone }) {
  const [a, b] = tones[tone];
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} aria-hidden>
      <line x1="50" y1="14" x2="50" y2="26" stroke={C.ink} strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="11" r="6" fill={C.coral} className="animate-[twinkle_1.6s_ease-in-out_infinite]" style={{ transformOrigin: "50px 11px" }} />
      {/* уши-антенны */}
      <rect x="12" y="40" width="10" height="20" rx="5" fill={b} />
      <rect x="78" y="40" width="10" height="20" rx="5" fill={b} />
      {/* голова */}
      <rect x="20" y="25" width="60" height="46" rx="20" fill={a} />
      <rect x="28" y="33" width="44" height="30" rx="14" fill="#fff" />
      <g className="animate-blink" style={{ transformOrigin: "50px 47px" }}>
        <circle cx="40" cy="46" r="5" fill={C.ink} />
        <circle cx="60" cy="46" r="5" fill={C.ink} />
        <circle cx="41.5" cy="44.5" r="1.6" fill="#fff" />
        <circle cx="61.5" cy="44.5" r="1.6" fill="#fff" />
      </g>
      <path d="M43 55c4 3.5 10 3.5 14 0" stroke={C.ink} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <circle cx="33" cy="54" r="3" fill={C.coral} opacity=".6" />
      <circle cx="67" cy="54" r="3" fill={C.coral} opacity=".6" />
      {/* тело */}
      <rect x="28" y="76" width="44" height="34" rx="14" fill={a} />
      <circle cx="50" cy="91" r="8" fill={C.sun} />
      <path d="M50 86v10M45 91h10" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="14" y="80" width="12" height="22" rx="6" fill={b} transform="rotate(14 20 80)" />
      <rect x="74" y="80" width="12" height="22" rx="6" fill={b} transform="rotate(-24 80 80)" />
      <rect x="34" y="108" width="10" height="10" rx="4" fill={C.ink} opacity=".8" />
      <rect x="56" y="108" width="10" height="10" rx="4" fill={C.ink} opacity=".8" />
    </svg>
  );
}

/** Волнистая линия-разделитель */
export function Wave({ className, color = "#fff", flip }: P & { color?: string; flip?: boolean }) {
  return (
    <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className={className} style={flip ? { transform: "scaleY(-1)" } : undefined} aria-hidden>
      <path d="M0 30c120-26 240-26 360 0s240 26 360 0 240-26 360 0 240 26 360 0v30H0Z" fill={color} />
    </svg>
  );
}

/* ─────────── Еда ─────────── */
export function Apple({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M24 13c-4-3-14-3-16 7-2 9 3 22 10 23 3 .5 4-1 6-1s3 1.5 6 1c7-1 12-14 10-23-2-10-12-10-16-7Z" fill={C.coral} />
      <path d="M24 13c0-4 1-7 3-9" stroke={C.ink} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <path d="M26 9c4-4 9-3 10-1-3 4-7 4-10 1Z" fill="#7BCB72" />
      <ellipse cx="15" cy="21" rx="3" ry="5" fill="#fff" opacity=".45" transform="rotate(20 15 21)" />
    </svg>
  );
}
export function Carrot({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M30 14c4 2 6 6 4 10L16 44c-2 2-5 0-4-2l11-27c2-3 5-3 7-1Z" fill="#FFA45C" />
      <path d="M22 24l4 2M19 31l4 2M16 37l3 1.5" stroke="#E07B2E" strokeWidth="2" strokeLinecap="round" />
      <path d="M31 14c0-5 2-9 6-11-1 5-2 8-6 11Zm0 0c4-3 9-3 12-1-4 3-8 3-12 1Zm0 0c-1-4 0-7 2-9" fill="#7BCB72" stroke="#5DB255" strokeWidth="1" />
    </svg>
  );
}
export function Broccoli({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M20 28h8l2 15c0 2-12 2-12 0Z" fill="#A7DB8D" />
      <g fill="#5DB255">
        <circle cx="16" cy="22" r="8" />
        <circle cx="32" cy="22" r="8" />
        <circle cx="24" cy="14" r="9" />
        <circle cx="24" cy="25" r="7" />
      </g>
      <circle cx="20" cy="11" r="2.5" fill="#fff" opacity=".4" />
    </svg>
  );
}
export function Milk({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M16 4h16v6l4 6v26c0 2-1 3-3 3H15c-2 0-3-1-3-3V16l4-6Z" fill="#fff" stroke={C.sky} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M12 26c6-3 18 3 24 0v16c0 2-1 3-3 3H15c-2 0-3-1-3-3Z" fill={C.sky} />
      <path d="M16 10h16" stroke={C.sky} strokeWidth="2.5" />
      <circle cx="24" cy="35" r="4" fill="#fff" />
    </svg>
  );
}
export function Bread({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M8 22c-3-8 4-13 16-13s19 5 16 13v18c0 2-1 3-3 3H11c-2 0-3-1-3-3Z" fill="#F7C27B" />
      <path d="M11 23c-2-5 3-9 13-9s15 4 13 9v15H11Z" fill="#FFE1AE" />
      <path d="M18 21l-3 5M26 20l-3 5M34 21l-3 5" stroke="#E2A04E" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}
export function Pear({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M24 10c-4 0-6 4-6 9 0 3-8 7-8 15 0 7 6 11 14 11s14-4 14-11c0-8-8-12-8-15 0-5-2-9-6-9Z" fill="#CDE36B" />
      <path d="M24 10c0-3 1-5 3-7" stroke={C.ink} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M26 7c3-3 7-2 8 0-3 3-6 2-8 0Z" fill="#7BCB72" />
      <ellipse cx="17" cy="31" rx="2.5" ry="5" fill="#fff" opacity=".45" />
    </svg>
  );
}
export function Banana({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M8 14c2 16 14 26 32 22 3-1 3-4 0-4-14 1-22-6-26-19-1-3-6-3-6 1Z" fill={C.sun} />
      <path d="M14 13c4 12 12 18 26 19" stroke={C.sunD} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M8 14 6 9" stroke="#8B6A2B" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
export function Strawberry({ className, style }: P) {
  return (
    <svg viewBox="0 0 48 48" className={className} style={style} aria-hidden>
      <path d="M24 14c-10 0-16 4-14 12 2 9 10 18 14 18s12-9 14-18c2-8-4-12-14-12Z" fill="#FF7B7B" />
      <path d="M16 12c3 2 5 3 8 3s5-1 8-3c-2 4-4 5-8 5s-6-1-8-5Z" fill="#5DB255" />
      <path d="M24 15V8" stroke="#5DB255" strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#FFE7A3">
        <circle cx="18" cy="24" r="1.2" /><circle cx="24" cy="22" r="1.2" /><circle cx="30" cy="24" r="1.2" />
        <circle cx="21" cy="30" r="1.2" /><circle cx="27" cy="30" r="1.2" /><circle cx="24" cy="37" r="1.2" />
      </g>
    </svg>
  );
}

/* ─────────── Кружки ─────────── */
export function DanceArt({ className }: P) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden>
      <path d="M20 96c18-30 40-6 56-30s34-22 46-46" fill="none" stroke={C.coral} strokeWidth="6" strokeLinecap="round" className="animate-wiggle" style={{ transformOrigin: "70px 60px" }} />
      <path d="M28 104c20-22 42-2 58-22s30-20 40-36" fill="none" stroke={C.sun} strokeWidth="4" strokeLinecap="round" opacity=".9" />
      {/* пуанты */}
      <g transform="translate(46 34)">
        <path d="M6 42c-6-4-5-12 2-12l20 2c6 1 9 6 6 10-3 3-8 4-14 3Z" fill="#fff" stroke={C.lilacD} strokeWidth="2.5" />
        <path d="M12 32c2-10 6-20 10-28M24 33c-1-10 0-20 4-28" stroke={C.lilacD} strokeWidth="2.5" strokeLinecap="round" fill="none" />
        <path d="M30 6c5-3 10-1 9 3-3 2-6 1-9-3Z" fill={C.coral} />
      </g>
      <path d="M100 82c0-6 5-8 8-4 3-4 8-2 8 4 0 5-8 10-8 10s-8-5-8-10Z" fill={C.coral} />
      <g fill={C.ink}>
        <path d="M18 34v-14l10-3v13" stroke={C.ink} strokeWidth="2.5" fill="none" />
        <ellipse cx="15" cy="34" rx="4" ry="3" />
        <ellipse cx="25" cy="31" rx="4" ry="3" />
      </g>
    </svg>
  );
}
export function TkdArt({ className }: P) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden>
      {/* добок с поясом */}
      <path d="M44 30h52l12 22-14 6v44H46V58l-14-6Z" fill="#fff" stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M70 30 56 52l14 18 14-18Z" fill={C.sky} opacity=".35" />
      <path d="M60 30l10 18 10-18" fill="none" stroke={C.ink} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="46" y="70" width="48" height="9" rx="3" fill={C.ink} />
      <path d="M66 79l-8 24M74 79l9 24" stroke={C.ink} strokeWidth="7" strokeLinecap="round" />
      {/* перчатка */}
      <g className="animate-bob" style={{ transformOrigin: "118px 32px" }}>
        <path d="M106 18c0-6 5-9 11-9h4c6 0 9 5 9 11v10c0 5-4 8-8 8h-9c-4 0-7-3-7-7Z" fill={C.coral} />
        <rect x="104" y="35" width="22" height="8" rx="3" fill={C.coralD} />
      </g>
      <g fill={C.sun}>
        <path d="M18 24l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" />
        <path d="M24 86l2 4 4 2-4 2-2 4-2-4-4-2 4-2Z" />
      </g>
    </svg>
  );
}
export function SpeechArt({ className }: P) {
  return (
    <svg viewBox="0 0 140 120" className={className} aria-hidden>
      <path d="M14 20c0-8 6-12 14-12h50c8 0 14 4 14 12v24c0 8-6 12-14 12H44l-16 14 2-14c-10 0-16-4-16-12Z" fill="#fff" stroke={C.sky} strokeWidth="3" />
      <text x="53" y="42" textAnchor="middle" fontFamily="var(--font-nunito), Nunito, sans-serif" fontWeight="900" fontSize="25" fill={C.skyD}>
        Ә Ғ Қ
      </text>
      <path d="M62 64c0-7 5-11 12-11h40c7 0 12 4 12 11v18c0 7-5 11-12 11h-4l2 13-14-13H74c-7 0-12-4-12-11Z" fill={C.sun} />
      <text x="94" y="83" textAnchor="middle" fontFamily="var(--font-nunito), Nunito, sans-serif" fontWeight="900" fontSize="20" fill={C.ink}>
        Ң Ө Ұ
      </text>
      <circle cx="26" cy="96" r="5" fill={C.lilac} className="animate-twinkle" />
      <circle cx="40" cy="104" r="3.5" fill={C.coral} className="animate-twinkle" style={{ animationDelay: ".6s" }} />
    </svg>
  );
}
export function RoboArt({ className }: P) {
  return (
    <div className={`relative ${className ?? ""}`} aria-hidden>
      <svg viewBox="0 0 200 140" className="absolute inset-0 h-full w-full">
        <ellipse cx="100" cy="76" rx="92" ry="26" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeDasharray="4 7" />
        <circle cx="16" cy="64" r="4" fill={C.sun} />
        <circle cx="184" cy="88" r="5" fill={C.coral} />
      </svg>
      <Gear className="absolute left-[4%] top-[4%] w-[22%] animate-spin-gear" color={C.sun} />
      <Gear className="absolute left-[20%] top-[30%] w-[13%] animate-[spin_6s_linear_infinite_reverse]" color={C.coral} />
      <Gear className="absolute right-[6%] bottom-[8%] w-[17%] animate-spin-gear" color="#fff" />
      <Robot className="absolute left-1/2 top-0 h-full -translate-x-1/2 animate-float" tone="sky" />
      <Robot className="absolute right-[10%] top-[6%] h-[44%] animate-bob" tone="coral" />
      <Sparkle className="absolute left-[12%] bottom-[6%] w-[9%] animate-twinkle" color="#fff" />
    </div>
  );
}

/* ─────────── Документы ─────────── */
export function Folder({ tone = "sky", className }: P & { tone?: Tone }) {
  const [a, b, c] = tones[tone];
  return (
    <svg viewBox="0 0 80 64" className={className} aria-hidden>
      <path d="M6 12c0-4 3-7 7-7h17c3 0 4 1 6 3l4 4h27c4 0 7 3 7 7v6H6Z" fill={b} />
      <rect x="16" y="14" width="44" height="34" rx="4" fill="#fff" transform="rotate(-6 38 31)" />
      <path d="M24 22h22M24 28h28M24 34h16" stroke={c} strokeWidth="3" strokeLinecap="round" transform="rotate(-6 38 31)" />
      <path d="M4 26c0-4 3-6 7-6h58c4 0 7 2 7 6l-3 28c0 4-3 6-7 6H14c-4 0-7-2-7-6Z" fill={a} />
      <circle cx="40" cy="42" r="6" fill="#fff" opacity=".55" />
    </svg>
  );
}
export function FileDoc({ className, label = "PDF", tone = "coral" }: P & { label?: string; tone?: Tone }) {
  const [a, b] = tones[tone];
  return (
    <svg viewBox="0 0 48 60" className={className} aria-hidden>
      <path d="M6 6c0-3 2-5 5-5h20l12 12v40c0 3-2 5-5 5H11c-3 0-5-2-5-5Z" fill="#fff" stroke={a} strokeWidth="2.5" />
      <path d="M31 1v9c0 2 1 3 3 3h9" fill="none" stroke={a} strokeWidth="2.5" />
      <rect x="2" y="30" width="34" height="15" rx="5" fill={b} />
      <text x="19" y="41.5" textAnchor="middle" fontFamily="var(--font-nunito), Nunito, sans-serif" fontWeight="900" fontSize="10" fill="#fff">
        {label}
      </text>
    </svg>
  );
}

/* ─────────── Иконки ─────────── */
export function IconWhatsApp({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a9.9 9.9 0 0 0-8.5 15l-1.4 5 5.2-1.4A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z" />
    </svg>
  );
}
export function IconInstagram({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function IconPhone({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M6.6 2.8c.6-.4 1.4-.3 1.9.3l2.2 2.8c.5.6.5 1.4 0 2l-1.2 1.4a12 12 0 0 0 5.2 5.2l1.4-1.2c.6-.5 1.4-.5 2 0l2.8 2.2c.6.5.7 1.3.3 1.9l-1 1.6c-.7 1.1-2 1.7-3.3 1.4C10 19.1 4.9 14 3.6 7.3c-.3-1.3.3-2.6 1.4-3.3Z" />
    </svg>
  );
}
export function IconPin({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5c0 5.3 6 11.4 6.8 12.1.4.4 1 .4 1.4 0 .8-.7 6.8-6.8 6.8-12.1A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z" />
    </svg>
  );
}
export function IconClock({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}
export function IconArrow({ className, dir = "right" }: P & { dir?: "left" | "right" | "up" }) {
  const rot = dir === "left" ? 180 : dir === "up" ? -90 : 0;
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ transform: `rotate(${rot}deg)` }} aria-hidden>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
export function IconExpand({ className }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" />
    </svg>
  );
}
