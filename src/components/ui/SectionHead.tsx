import { Sparkle } from "../decor/Art";

const tones = {
  sky: { chip: "bg-sky-mist text-sky-deep", star: "#8EBBFF", line: "#8EBBFF" },
  lilac: { chip: "bg-lilac-mist text-lilac-deep", star: "#B6A0ED", line: "#B6A0ED" },
  sun: { chip: "bg-sun-mist text-sun-deep", star: "#FFDB65", line: "#F2B91C" },
  coral: { chip: "bg-coral-mist text-coral-deep", star: "#FF997D", line: "#FF997D" },
} as const;

/** Заголовок раздела: «орбитальный» ярлык + заголовок с волнистым подчёркиванием-кометой. */
export function SectionHead({
  id,
  kicker,
  title,
  lead,
  tone = "sky",
  align = "left",
  className,
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
  tone?: keyof typeof tones;
  align?: "left" | "center";
  className?: string;
}) {
  const t = tones[tone];
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className ?? ""}`}>
      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-extrabold ${t.chip}`} style={{ borderRadius: "999px 999px 999px 6px" }}>
        <Sparkle className="h-3.5 w-3.5 animate-twinkle" color={t.star} />
        {kicker}
      </span>
      <h2 id={`${id}-title`} className="h2 mt-2 text-balance text-ink">
        <span className="relative inline-block">
          {title}
          <svg viewBox="0 0 120 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full" aria-hidden>
            <path d="M2 7c14-6 26 4 40-1s26-5 40 0 24 3 36-2" fill="none" stroke={t.line} strokeWidth="4" strokeLinecap="round" />
          </svg>
        </span>
      </h2>
      {lead && <p className={`mt-4 max-w-xl text-[15px] font-semibold leading-relaxed text-ink-soft sm:text-base ${center ? "mx-auto" : ""}`}>{lead}</p>}
    </div>
  );
}
