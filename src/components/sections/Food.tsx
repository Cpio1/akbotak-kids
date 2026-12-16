"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { waLink } from "@/lib/wa";
import { Apple, Banana, Bread, Broccoli, Carrot, IconWhatsApp, Milk, Pear, Sparkle, Strawberry } from "../decor/Art";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

/** Продукты вокруг «тарелки-планеты»: позиция, фон-пузырь, задержка анимации */
const foods = [
  { C: Apple, pos: "left-[14%] top-[2%]", bg: "#FFE3DA", r: "56% 44% 50% 50% / 50% 56% 44% 50%", d: "0s" },
  { C: Carrot, pos: "right-[4%] top-[4%]", bg: "#FFEBD6", r: "44% 56% 52% 48% / 56% 44% 56% 44%", d: "-1.2s" },
  { C: Broccoli, pos: "right-[-4%] top-[63%]", bg: "#E1F4DA", r: "52% 48% 44% 56% / 44% 52% 48% 56%", d: "-2.4s" },
  { C: Milk, pos: "right-[14%] bottom-[0%]", bg: "#E6EFFF", r: "48% 52% 56% 44% / 52% 48% 52% 48%", d: "-3.1s" },
  { C: Bread, pos: "left-[8%] bottom-[8%]", bg: "#FFF1D6", r: "56% 44% 48% 52% / 44% 56% 44% 56%", d: "-1.8s" },
  { C: Pear, pos: "left-[-4%] top-[22%]", bg: "#F1F7D5", r: "44% 56% 56% 44% / 56% 44% 52% 48%", d: "-0.6s" },
];

const moons = [
  { pos: "left-1/2 top-[13%]", bg: "#8EBBFF" },
  { pos: "left-[87%] top-1/2", bg: "#B6A0ED" },
  { pos: "left-1/2 top-[87%]", bg: "#FF997D" },
  { pos: "left-[13%] top-1/2", bg: "#FFDB65" },
];

export function Food() {
  const { t } = useLang();
  return (
    <section id="food" aria-labelledby="food-title" className="relative isolate overflow-x-clip bg-[#EEF3FF] py-[var(--pad-y)]">
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 top-0 -z-10 h-6 w-full" aria-hidden>
        <path d="M0 0h1440v14c-180 22-360 22-540 4S540-2 360 14 120 30 0 14Z" fill="#EEF3FF" />
      </svg>
      {/* большая «солнечная» капля под композицией */}
      <div
        className="absolute right-[-30%] top-[6%] -z-10 aspect-square w-[110%] bg-sun-mist sm:right-[-12%] sm:w-[70%] lg:right-[-4%] lg:top-1/2 lg:w-[56%] lg:-translate-y-1/2"
        style={{ borderRadius: "58% 42% 46% 54% / 46% 56% 44% 54%" }}
        aria-hidden
      />

      <div className="container-x grid items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
        <Reveal className="lg:order-1">
          <SectionHead id="food" kicker={t.food.kicker} title={t.food.title} tone="sun" />
          <div className="mt-5 flex items-center gap-3">
            <span
              className="grid h-16 w-16 shrink-0 place-items-center bg-coral text-[34px] font-black text-white shadow-[0_5px_0_#E2603F] animate-bob"
              style={{ borderRadius: "52% 48% 44% 56% / 56% 44% 56% 44%" }}
            >
              4
            </span>
            <p className="text-[clamp(1.15rem,1rem+0.7vw,1.5rem)] font-black leading-tight text-ink">{t.food.big}</p>
          </div>
          <p className="mt-4 max-w-md text-[15px] font-semibold leading-relaxed text-ink-soft">{t.food.lead}</p>
          <a
            href={waLink(t.wa.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="pebble-2 mt-5 inline-flex h-11 items-center gap-2 bg-white px-5 text-[15px] font-extrabold text-ink shadow-[0_4px_0_#FFDB65] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <IconWhatsApp className="h-5 w-5 text-wa-deep" />
            {t.food.ask}
          </a>
        </Reveal>

        {/* тарелка-планета с четырьмя «лунами» — четыре приёма пищи */}
        <div className="relative mx-auto aspect-square w-[min(86vw,340px)] sm:w-[400px] lg:order-2 lg:w-[min(100%,min(470px,64svh))]">
          <svg viewBox="0 0 200 200" className="absolute inset-[12%] h-[76%] w-[76%] animate-[spin_50s_linear_infinite]" aria-hidden>
            <circle cx="100" cy="100" r="96" fill="none" stroke="#F2B91C" strokeOpacity=".55" strokeWidth="1.6" strokeDasharray="2 7" />
          </svg>
          {/* тарелка */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0, rotate: -20 }}
            whileInView={{ scale: 1, opacity: 1, rotate: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ type: "spring", stiffness: 110, damping: 11 }}
            className="absolute inset-[27%] grid place-items-center rounded-full bg-white shadow-[0_18px_40px_-18px_rgba(201,143,0,0.6),inset_0_0_0_10px_#FFF6D6]"
          >
            <div className="relative h-[66%] w-[66%]">
              <Strawberry className="absolute left-[2%] top-[4%] w-[46%] animate-float" />
              <Banana className="absolute right-[-4%] top-[22%] w-[52%] rotate-12 animate-float-slow" />
              <Apple className="absolute bottom-[-2%] left-[22%] w-[48%] animate-float" style={{ animationDelay: "-2s" }} />
            </div>
          </motion.div>
          {/* луны 1–4 */}
          {moons.map((m, i) => (
            <motion.span
              key={i}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.25 + i * 0.12 }}
              className={`absolute ${m.pos} grid h-[15%] w-[15%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow-[0_6px_14px_-6px_rgba(38,47,94,0.5)]`}
              style={{ background: m.bg }}
            >
              <span className="text-center leading-none">
                <span className="block text-[clamp(16px,2.4vw,24px)] font-black">{i + 1}</span>
                <span className="block text-[clamp(8px,0.9vw,10px)] font-extrabold opacity-95">{t.food.meal}</span>
              </span>
            </motion.span>
          ))}
          {/* продукты-спутники */}
          {foods.map(({ C, pos, bg, r, d }, i) => (
            <span
              key={i}
              className={`absolute ${pos} grid aspect-square w-[17%] place-items-center animate-float transition-transform duration-300 hover:scale-110`}
              style={{ background: bg, borderRadius: r, animationDelay: d }}
              aria-hidden
            >
              <C className="w-[66%]" />
            </span>
          ))}
          <Sparkle className="absolute left-[30%] top-[2%] w-[5%] animate-twinkle" color="#FF997D" />
          <Sparkle className="absolute bottom-[14%] right-[2%] w-[4%] animate-twinkle" color="#8EBBFF" style={{ animationDelay: "1.2s" }} />
        </div>
      </div>
    </section>
  );
}
