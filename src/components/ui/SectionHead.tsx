import { Sparkle, Star } from "../decor/Art";
import { Balloon, Butterfly, Flower, Leaf, Rainbow, Sun } from "../decor/Shapes";

const tones = {
  sky: { chip: "bg-sky-mist text-sky-deep", line: "#8EBBFF" },
  lilac: { chip: "bg-lilac-mist text-lilac-deep", line: "#B6A0ED" },
  sun: { chip: "bg-sun-soft text-[#8A6200]", line: "#F2B91C" },
  coral: { chip: "bg-coral-mist text-[#B8452A]", line: "#FF997D" },
} as const;

/** У каждого раздела свой знак, форма ярлыка и рисунок под заголовком */
const motifs = {
  about: { icon: <Flower className="h-4 w-4" />, chip: "18px 18px 18px 5px", line: "M2 7c14-6 26 4 40-1s26-5 40 0 24 3 36-2" },
  groups: { icon: <Star className="h-4 w-4" />, chip: "22px 8px 22px 12px", line: "M2 3C30 13 90 13 118 3" },
  food: { icon: <Leaf className="h-3.5 w-3.5" />, chip: "6px 20px 6px 20px", line: "M2 4q9.5 9 19 0t19 0 19 0 19 0 19 0 19 0" },
  clubs: { icon: <Balloon className="h-4.5 w-2.5" />, chip: "20px 20px 6px 20px", line: "M3 9 22 4l17 5 19-6 20 6 18-5 21 5" },
  parents: { icon: <Rainbow className="h-3 w-5" />, chip: "16px 24px 14px 26px", line: "M2 8C20 1 44 3 60 7s40 4 58-3" },
  gallery: { icon: <Butterfly className="h-3.5 w-4" />, chip: "24px 10px 18px 14px", line: "M2 6c8-6 16 8 24 0s16 8 24 0 16 8 24 0 16 8 24 0 12 4 20 0" },
  documents: { icon: <Sparkle className="h-3.5 w-3.5" color="#E2603F" />, chip: "5px 16px 16px 16px", line: "M2 5c36-3 76-3 114 0M16 10c26-2 54-2 80-1" },
  contacts: { icon: <Sun className="h-4.5 w-4.5" />, chip: "20px 12px 24px 8px", line: "M2 9C24 9 30 3 46 3s16 6 34 6 22-5 38-6" },
} as const;

/** Заголовок раздела: ярлык со знаком раздела + заголовок с рисованным подчёркиванием. */
export function SectionHead({
  id,
  kicker,
  title,
  lead,
  tone = "sky",
  align = "left",
  className,
}: {
  id: keyof typeof motifs;
  kicker: string;
  title: string;
  lead?: string;
  tone?: keyof typeof tones;
  align?: "left" | "center";
  className?: string;
}) {
  const t = tones[tone];
  const m = motifs[id];
  const tinted = id === "groups" || id === "parents" || id === "documents"; // цветной фон раздела — ярлык белый
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className ?? ""}`}>
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[13px] font-extrabold ${t.chip} ${tinted ? "bg-white!" : ""}`} style={{ borderRadius: m.chip }}>
        {m.icon}
        {kicker}
      </span>
      <h2 id={`${id}-title`} className="h2 mt-2 text-balance text-ink">
        <span className="relative inline-block">
          {title}
          <svg viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full" aria-hidden>
            <path d={m.line} fill="none" stroke={t.line} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
        </span>
      </h2>
      {lead && <p className={`mt-4 max-w-xl text-[15px] font-semibold leading-relaxed text-ink-soft sm:text-base ${center ? "mx-auto" : ""}`}>{lead}</p>}
    </div>
  );
}
