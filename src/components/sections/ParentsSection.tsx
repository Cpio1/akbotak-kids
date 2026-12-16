"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { Planet, Rocket, Sparkle, Star } from "../decor/Art";
import { Balloon, Edge, Flower, Moon } from "../decor/Shapes";
import { SectionHead } from "../ui/SectionHead";

const TABS = ["adapt", "home", "rules"] as const;
type Tab = (typeof TABS)[number];
const TYPES = ["quick", "gradual", "long"] as const;
type AdaptType = (typeof TYPES)[number];

/** Простые линейные значки: один стиль, разный рисунок */
const glyphs = {
  hug: "M12 20s-7.5-4.5-7.5-10A4 4 0 0 1 12 7.5 4 4 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10Z",
  house: "M4 11.5 12 4.500l8 7M6 10.500V19h12v-8.500M10 19v-4.500h4V19",
  list: "M9 6.500h11M9 12h11M9 17.500h11M4 6.500l1 1 1.5-2M4 12l1 1 1.5-2M4 17.500l1 1 1.5-2",
  gem: "M7 5h10l4 5-9 10L3 10ZM3 10h18M9 10l3 10 3-10-3-5Z",
  beads: "M3.2 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0M6.6 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13.4 14a2 2 0 1 0 4 0 2 2 0 1 0-4 0M16.8 8a2 2 0 1 0 4 0 2 2 0 1 0-4 0M10 4.5c1.3-.7 2.7-.7 4 0",
  scissors: "M8.5 8.5 20 18M8.5 15.5 20 6M6 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  pill: "M8 19.500a4.6 4.6 0 0 1-6.5-6.500l0 0 6-6a4.6 4.6 0 0 1 6.5 6.500ZM4.8 9.800l6.5 6.500M17 13.500v6M14 16.500h6",
  phone: "M8 3.500h8a1.5 1.5 0 0 1 1.5 1.500v14a1.5 1.5 0 0 1-1.5 1.500H8A1.5 1.5 0 0 1 6.5 19V5A1.5 1.5 0 0 1 8 3.500ZM11 17.500h2",
  candy: "M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM8.5 10 4 7.500v9L8.5 14M15.5 10 20 7.500v9L15.5 14",
  clock: "M12 20.500a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM12 7.500V12l3 2",
  moon: "M19.5 14.500A8 8 0 1 1 10 4.500a6.5 6.5 0 0 0 9.5 10ZM15 5h4l-4 4.500h4",
  shirt: "M8.5 4 3.5 7l2 4 2-1v10h9V10l2 1 2-4-5-3a3.5 3.5 0 0 1-7 0Z",
  heartbeat: "M12 20s-7.5-4.5-7.5-10A4 4 0 0 1 12 7.5 4 4 0 0 1 19.5 10c0 5.5-7.5 10-7.5 10ZM6 12.500h3l1.5-2.5 2.5 5 1.5-2.500H18",
  chat: "M4 6.500A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.500v6a2.5 2.5 0 0 1-2.5 2.500H11l-4.5 4v-4A2.5 2.5 0 0 1 4 12.500ZM8.5 9.500h7",
  door: "M6 20.500V4.500h9v16M3.5 20.500h17M12 12.500h.1M18 8.500l3 3-3 3M15 11.500h5.5",
} as const;

function Glyph({ name, className = "h-6 w-6" }: { name: keyof typeof glyphs; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={glyphs[name]} />
    </svg>
  );
}

const tabLook: Record<Tab, { icon: keyof typeof glyphs; tone: string; mark: string; radius: string }> = {
  adapt: { icon: "hug", tone: "#FF997D", mark: "shape-puff", radius: "34px 20px 30px 22px" },
  home: { icon: "house", tone: "#FFDB65", mark: "shape-bloom", radius: "22px 32px 20px 32px" },
  rules: { icon: "list", tone: "#8EBBFF", mark: "shape-clover", radius: "30px 22px 34px 18px" },
};

/** Планета-взрослый держит за руку планету-малыша */
function Friends({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 190 110" className={className} aria-hidden>
      <path d="M92 72c12 14 24 14 36 4" stroke="#8C72DA" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M20 46c-8-4-12-12-8-18" stroke="#8C72DA" strokeWidth="5" strokeLinecap="round" fill="none" />
      <circle cx="56" cy="56" r="42" fill="#B6A0ED" />
      <path d="M56 14a42 42 0 0 1 0 84 36 42 0 0 0 0-84Z" fill="#8C72DA" opacity=".3" />
      <circle cx="146" cy="76" r="26" fill="#FFDB65" />
      <path d="M146 50a26 26 0 0 1 0 52 22 26 0 0 0 0-52Z" fill="#F2B91C" opacity=".35" />
      <path d="M170 68c7-3 11-9 9-15" stroke="#F2B91C" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <g fill="#262F5E">
        <circle cx="46" cy="52" r="3" /><circle cx="68" cy="52" r="3" /><circle cx="139" cy="73" r="2.4" /><circle cx="154" cy="73" r="2.4" />
      </g>
      <path d="M50 63c4 5 10 5 14 0M142 81c3 3.5 7 3.5 10 0" stroke="#262F5E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      <g fill="#FF997D" opacity=".8"><circle cx="38" cy="60" r="4" /><circle cx="76" cy="60" r="4" /><circle cx="134" cy="79" r="3" /><circle cx="159" cy="79" r="3" /></g>
      <path d="M108 22s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11Z" fill="#FF997D" />
    </svg>
  );
}

const typeLook: Record<AdaptType, { bg: string; soft: string; shape: string; art: React.ReactNode }> = {
  quick: { bg: "#8EBBFF", soft: "#E1ECFF", shape: "shape-ripple", art: <Rocket className="h-[62%] rotate-[24deg]" /> },
  gradual: { bg: "#FFDB65", soft: "#FFF3C9", shape: "shape-bloom", art: <Balloon className="h-[66%]" /> },
  long: { bg: "#CDBDF5", soft: "#EFE9FC", shape: "shape-puff", art: <Moon className="h-[58%]" color="#6F55C6" /> },
};

function Adaptation() {
  const { t } = useLang();
  const a = t.parents.adapt;
  const [type, setType] = useState<AdaptType>("gradual");
  const [openTip, setOpenTip] = useState<number | null>(0);
  const look = typeLook[type];
  const cur = a.types[type];

  return (
    <div className="grid gap-7 lg:grid-cols-[1fr_1.05fr] lg:gap-10">
      {/* выбор темпа */}
      <div>
        <h3 className="text-[17px] font-black text-ink sm:text-[19px]">{a.choose}</h3>
        <div className="relative mt-3">
          <svg viewBox="0 0 400 70" preserveAspectRatio="none" className="absolute inset-x-[10%] top-4 h-12 w-[80%]" aria-hidden>
            <path d="M0 50C80-10 140-10 200 30s130 40 200-10" fill="none" stroke="#E2603F" strokeOpacity=".45" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <div role="group" aria-label={a.choose} className="relative grid grid-cols-3 gap-2">
            {TYPES.map((k, i) => {
              const on = k === type;
              return (
                <button key={k} type="button" aria-pressed={on} onClick={() => setType(k)} className={`group flex flex-col items-center pb-1 ${i === 1 ? "mt-2" : ""}`}>
                  <span
                    className={`grid h-[68px] w-[68px] place-items-center transition-[transform,opacity] duration-200 lg:h-[72px] lg:w-[72px] ${typeLook[k].shape} ${on ? "scale-110" : "scale-[0.86] opacity-75 group-hover:scale-95 group-hover:opacity-100"}`}
                    style={{ background: typeLook[k].bg }}
                  >
                    {typeLook[k].art}
                  </span>
                  <span className={`mt-1.5 px-2.5 py-1 text-[14px] font-extrabold leading-tight transition-colors duration-200 sm:text-[15px] ${on ? "bg-ink text-white" : "text-ink group-hover:text-lilac-deep"}`} style={{ borderRadius: "14px 14px 14px 5px" }}>
                    {a.types[k].name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* описание выбранного темпа */}
        <div className="mt-3 px-5 py-3.5 transition-colors duration-200 sm:px-6" style={{ background: look.soft, borderRadius: "38px 26px 44px 30px / 30px 40px 28px 42px" }} aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={type} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.16 }}>
              <h4 className="text-[17px] font-black text-ink">{cur.title}</h4>
              <p className="mt-1 text-[15px] font-semibold leading-snug text-ink-soft">{cur.text}</p>
              <ul className="mt-2.5 flex flex-col gap-1.5">
                {cur.tips.map((tip) => (
                  <li key={tip} className="flex gap-2 text-[14px] font-bold leading-snug text-ink sm:text-[15px]">
                    <Sparkle className="mt-0.5 h-4 w-4 shrink-0" color="#E2603F" />
                    {tip}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* раскрывающиеся советы */}
      <div>
        <h3 className="text-[17px] font-black text-ink sm:text-[19px]">{a.guideTitle}</h3>
        <ul className="mt-2">
          {a.guide.map(([q, text], i) => {
            const on = openTip === i;
            return (
              <li key={i} className={i ? "border-t-2 border-dotted border-coral-soft" : ""}>
                <h4>
                  <button type="button" id={`tip-${i}`} aria-expanded={on} aria-controls={on ? `tip-text-${i}` : undefined} onClick={() => setOpenTip(on ? null : i)} className="group flex min-h-11 w-full items-center gap-3 py-1.5 lg:min-h-10 lg:py-1 text-left">
                    <span className={`h-6 w-6 shrink-0 transition-transform duration-300 ${["shape-bloom", "shape-puff", "shape-starfish", "shape-clover", "shape-drop-sm", "shape-daisy"][i]} ${on ? "rotate-45 scale-110" : ""}`} style={{ background: ["#FF997D", "#8EBBFF", "#FFC93A", "#B6A0ED", "#FF997D", "#7FD0A8"][i] }} aria-hidden />
                    <span className={`flex-1 text-[15px] font-extrabold leading-tight sm:text-[16px] ${on ? "text-lilac-deep" : "text-ink group-hover:text-lilac-deep"}`}>{q}</span>
                    <svg viewBox="0 0 24 24" className={`h-5 w-5 shrink-0 text-ink-soft transition-transform duration-200 ${on ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 9c3 5 11 5 14 0" />
                    </svg>
                  </button>
                </h4>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div id={`tip-text-${i}`} role="region" aria-labelledby={`tip-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.22 }} className="overflow-hidden">
                      <p className="pb-3 pl-9 pr-4 text-[15px] font-semibold leading-snug text-ink-soft lg:pb-2">{text}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
        <p className="mt-2 border-t-2 border-dotted border-coral-soft pt-2.5 flex gap-2 text-[14px] font-bold leading-snug text-ink-soft">
          <Star className="mt-px h-4 w-4 shrink-0" color="#F2B91C" />
          {a.note}
        </p>
      </div>
    </div>
  );
}

const homeLook: { icon: keyof typeof glyphs; bg: string; shape: string }[] = [
  { icon: "gem", bg: "#CDBDF5", shape: "shape-daisy" },
  { icon: "beads", bg: "#FFDB65", shape: "shape-puff" },
  { icon: "scissors", bg: "#FFB8A3", shape: "shape-starfish" },
  { icon: "pill", bg: "#A9DDB9", shape: "shape-drop-sm" },
  { icon: "phone", bg: "#A9CBFF", shape: "shape-ripple" },
  { icon: "candy", bg: "#FFC9BA", shape: "shape-bloom" },
];

function StayHome() {
  const { t } = useLang();
  const h = t.parents.home;
  return (
    <div>
      <h3 className="text-[19px] font-black text-ink sm:text-[22px]">{h.title}</h3>
      <div className="mt-4 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
        {[0, 3].map((from, side) => (
          <ul key={from} className={`flex flex-col gap-5 ${side ? "lg:order-3" : "lg:order-1"}`}>
            {h.items.slice(from, from + 3).map(([name, text], j) => {
              const l = homeLook[from + j];
              return (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, x: side ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: (from + j) * 0.03 }}
                  className={`flex items-center gap-4 ${side ? "" : "lg:flex-row-reverse lg:text-right"} ${j === 1 ? (side ? "lg:translate-x-5" : "lg:-translate-x-5") : ""}`}
                >
                  <span className={`grid h-[62px] w-[62px] shrink-0 place-items-center text-ink ${l.shape}`} style={{ background: l.bg }}>
                    <Glyph name={l.icon} className="h-7 w-7" />
                  </span>
                  <span>
                    <span className="block text-[16px] font-black leading-tight text-ink">{name}</span>
                    <span className="mt-1 block text-[14px] font-semibold leading-snug text-ink-soft sm:text-[15px]">{text}</span>
                  </span>
                </motion.li>
              );
            })}
          </ul>
        ))}
        {/* домик, в котором вещи ждут хозяина */}
        <svg viewBox="0 0 200 210" className="hidden h-[min(270px,36svh)] lg:order-2 lg:block" aria-hidden>
          <ellipse cx="100" cy="196" rx="92" ry="11" fill="#FFC9BA" opacity=".7" />
          <path d="M30 96c0-8 140-8 140 0v84c0 10-6 16-16 16H46c-10 0-16-6-16-16Z" fill="#fff" />
          <path d="M134 34h20v50h-20Z" fill="#B6A0ED" />
          <path d="M12 98C50 80 78 48 92 22c4-8 12-8 16 0 14 26 42 58 80 76 8 4 4 14-4 12-56-14-112-14-168 0-8 2-12-8-4-12Z" fill="#FF997D" />
          <path d="M78 196v-40c0-30 44-30 44 0v40Z" fill="#8EBBFF" />
          <circle cx="113" cy="166" r="3.5" fill="#FFDB65" />
          <circle cx="56" cy="134" r="13" fill="#FFDB65" /><path d="M56 121v26M43 134h26" stroke="#fff" strokeWidth="3" />
          <circle cx="144" cy="134" r="13" fill="#FFDB65" /><path d="M144 121v26M131 134h26" stroke="#fff" strokeWidth="3" />
          <path d="M100 84s-11-7-11-15a6 6 0 0 1 11-4 6 6 0 0 1 11 4c0 8-11 15-11 15Z" fill="#fff" />
          <path d="M145 27c-2-9 10-9 7-20" stroke="#CDBDF5" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </div>
      <p className="mt-5 flex justify-center gap-2 text-center text-[14px] font-bold leading-snug text-ink-soft">
        <Flower className="h-5 w-5 shrink-0" />
        {h.note}
      </p>
    </div>
  );
}

const ruleLook: { icon: keyof typeof glyphs; bg: string; shape: string }[] = [
  { icon: "clock", bg: "#FFDB65", shape: "shape-daisy" },
  { icon: "moon", bg: "#CDBDF5", shape: "shape-puff" },
  { icon: "shirt", bg: "#FFB8A3", shape: "shape-clover" },
  { icon: "heartbeat", bg: "#A9DDB9", shape: "shape-ripple" },
  { icon: "chat", bg: "#A9CBFF", shape: "shape-drop-sm" },
  { icon: "door", bg: "#FFC9BA", shape: "shape-bloom" },
];

function DailyRules() {
  const { t } = useLang();
  const r = t.parents.rules;
  return (
    <div>
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-[19px] font-black text-ink sm:text-[22px]">{r.title}</h3>
        <p className="text-[14px] font-bold text-ink-soft sm:text-[15px]">{r.note}</p>
      </div>
      <div className="relative mt-5 lg:mt-7">
        {/* тропинка дня: дуги между шагами на компьютере, вертикально на телефоне */}
        <span className="absolute bottom-8 left-[32px] top-8 border-l-[3px] border-dotted border-coral lg:hidden" aria-hidden />
        <ol className="relative grid gap-5 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-7">
          {r.items.map(([name, text], i) => {
            const l = ruleLook[i];
            return (
              <motion.li
                key={name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                className={`relative flex items-center gap-4 lg:flex-col lg:items-center lg:gap-2 lg:text-center ${i % 3 === 1 ? "lg:translate-y-3" : ""}`}
              >
                {i % 3 < 2 && (
                  <svg viewBox="0 0 200 40" preserveAspectRatio="none" className={`absolute left-[calc(50%+46px)] top-2 hidden h-10 w-[calc(100%+2rem-92px)] lg:block ${i % 2 ? "-scale-y-100" : ""}`} aria-hidden>
                    <path d="M2 24C50-6 120 2 198 30" fill="none" stroke="#FF997D" strokeWidth="2.5" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
                  </svg>
                )}
                <span className="relative shrink-0">
                  <span className={`grid h-[66px] w-[66px] place-items-center text-ink ${l.shape}`} style={{ background: l.bg }}>
                    <Glyph name={l.icon} className="h-7 w-7" />
                  </span>
                  <span className="absolute -left-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full bg-ink text-[13px] font-black text-white" aria-hidden>
                    {i + 1}
                  </span>
                </span>
                <span>
                  <span className="block text-[16px] font-black leading-tight text-ink">{name}</span>
                  <span className="mt-1 block text-[14px] font-semibold leading-snug text-ink-soft sm:text-[15px] lg:mx-auto lg:max-w-[32ch]">{text}</span>
                </span>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

export function ParentsSection() {
  const { t } = useLang();
  const p = t.parents;
  const [tab, setTab] = useState<Tab>("adapt");
  const refs = useRef<Record<Tab, HTMLButtonElement | null>>({ adapt: null, home: null, rules: null });

  // Стрелки, Home и End переключают вкладки — стандартное управление с клавиатуры
  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = TABS.indexOf(tab);
    const next = { ArrowRight: (i + 1) % 3, ArrowLeft: (i + 2) % 3, Home: 0, End: 2 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setTab(TABS[next]);
    refs.current[TABS[next]]?.focus();
  };

  return (
    <section id="parents" aria-labelledby="parents-title" className="relative isolate overflow-clip bg-gradient-to-b from-[#FFF1EC] to-[#FFE6DD] py-[var(--pad-y)]">
      <Edge kind="wave" color="#fff" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <span className="absolute -left-12 bottom-[10%] h-44 w-44 bg-sun-soft opacity-70 shape-puff" />
        <span className="absolute -right-14 top-[26%] h-44 w-44 bg-coral-soft opacity-60 shape-ripple" />
        <Planet tone="sky" className="absolute left-[2%] top-[14%] hidden w-9 animate-float min-[1300px]:block" />
        <Sparkle className="absolute right-[6%] top-[12%] w-4 animate-twinkle" color="#F2B91C" />
      </div>

      <div className="container-x">
        <div className="flex items-end justify-between gap-3 lg:-mt-2">
          <SectionHead id="parents" kicker={p.kicker} title={p.title} lead={p.lead} tone="coral" />
          <Friends className="w-[104px] shrink-0 sm:w-[150px] lg:mr-6 lg:w-[160px]" />
        </div>

        <div role="tablist" aria-label={p.tabsLabel} onKeyDown={onKeyDown} className="mt-5 grid grid-cols-3 gap-2 sm:gap-4 lg:mt-4">
          {TABS.map((k) => {
            const on = k === tab;
            const l = tabLook[k];
            return (
              <button
                key={k}
                ref={(el) => {
                  refs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`parents-tab-${k}`}
                aria-selected={on}
                aria-controls={on ? "parents-panel" : undefined}
                tabIndex={on ? 0 : -1}
                onClick={() => setTab(k)}
                className="group relative isolate flex min-h-14 flex-col items-center justify-center gap-1 px-1.5 py-2 text-center sm:gap-2 lg:flex-row lg:gap-3 lg:px-4 lg:text-left"
              >
                <span className="absolute inset-0 -z-20 bg-white/55 transition-colors duration-200 group-hover:bg-white/90" style={{ borderRadius: l.radius }} aria-hidden />
                {on && <motion.span layoutId="parents-tab" className="absolute inset-0 -z-10 bg-white shadow-[0_5px_0_#FFB8A3]" style={{ borderRadius: l.radius }} transition={{ duration: 0.25, ease: "easeInOut" }} aria-hidden />}
                <span className={`grid h-9 w-9 shrink-0 place-items-center text-ink transition-transform duration-200 lg:h-10 lg:w-10 ${l.mark} ${on ? "scale-110 -rotate-6" : "group-hover:rotate-6"}`} style={{ background: l.tone }}>
                  <Glyph name={l.icon} className="h-5 w-5" />
                </span>
                <span className={`text-[13px] font-black leading-tight sm:text-[15px] xl:text-[16px] ${on ? "text-ink" : "text-ink-soft group-hover:text-ink"}`}>
                  <span className="sm:hidden">{p.tabs[k].short}</span>
                  <span className="hidden sm:inline">{p.tabs[k].full}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative mt-5 bg-[#FFF8F5] px-4 py-5 sm:px-8 sm:py-6 lg:mt-4 lg:min-h-[420px] lg:py-5" style={{ borderRadius: "40px 64px 46px 72px / 58px 42px 70px 48px" }}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={tab}
              role="tabpanel"
              id="parents-panel"
              aria-labelledby={`parents-tab-${tab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
            >
              {tab === "adapt" ? <Adaptation /> : tab === "home" ? <StayHome /> : <DailyRules />}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
