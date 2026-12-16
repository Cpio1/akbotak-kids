"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { DanceArt, Planet, RoboArt, Sparkle, SpeechArt, Star, TkdArt } from "../decor/Art";
import { SectionHead } from "../ui/SectionHead";

const clubs = [
  {
    key: "dance",
    Art: DanceArt,
    box: "bg-lilac-mist",
    shape: "46% 54% 38% 62% / 34% 40% 60% 66%",
    title: "text-lilac-deep",
    tilt: "lg:rotate-[-1.5deg]",
    wide: false,
  },
  {
    key: "tkd",
    Art: TkdArt,
    box: "bg-coral-mist",
    shape: "62% 38% 54% 46% / 40% 56% 44% 60%",
    title: "text-coral-deep",
    tilt: "lg:translate-y-5 lg:rotate-[1deg]",
    wide: false,
  },
  {
    key: "speech",
    Art: SpeechArt,
    box: "bg-sky-mist",
    shape: "40% 60% 58% 42% / 58% 36% 64% 42%",
    title: "text-sky-deep",
    tilt: "col-span-2 lg:col-span-1 lg:-translate-y-1 lg:rotate-[-1deg]",
    wide: true,
  },
] as const;

export function Clubs() {
  const { t } = useLang();
  return (
    <section id="clubs" aria-labelledby="clubs-title" className="relative isolate overflow-x-clip bg-white py-[var(--pad-y)]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Planet tone="lilac" ring className="absolute -left-6 top-[10%] w-20 animate-float-slow opacity-80" />
        <Sparkle className="absolute right-[30%] top-[8%] w-4 animate-twinkle" color="#FF997D" />
        <Star className="absolute bottom-[6%] left-[40%] w-5 animate-twinkle" color="#FFDB65" />
      </div>

      <div className="container-x">
        <SectionHead id="clubs" kicker={t.clubs.kicker} title={t.clubs.title} lead={t.clubs.lead} tone="coral" align="center" />

        <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-5 lg:mt-8 lg:grid-cols-[1fr_1fr_1fr_1.35fr] lg:items-center">
          {clubs.map((c, i) => {
            const [name, text] = t.clubs.items[c.key];
            return (
              <motion.li
                key={c.key}
                initial={{ opacity: 0, y: 30, rotate: -4 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ type: "spring", stiffness: 140, damping: 13, delay: i * 0.08 }}
                className={c.tilt}
              >
                <div
                  className={`group relative flex h-full flex-col items-center px-3 pb-6 pt-5 text-center sm:px-5 ${c.wide ? "max-lg:flex-row max-lg:gap-3 max-lg:py-4 max-lg:text-left" : ""} ${c.box}`}
                  style={{ borderRadius: c.wide ? "44% 56% 40% 60% / 60% 46% 54% 40%" : c.shape }}
                >
                  <div className={`${c.wide ? "w-[44%] max-w-[170px] shrink-0 lg:w-[88%] lg:max-w-[190px]" : "w-[88%] max-w-[190px]"} transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-105`}>
                    <c.Art className="aspect-[7/6] w-full" />
                  </div>
                  <div className={c.wide ? "lg:contents" : "contents"}>
                  <h3 className={`mt-1 text-[16px] font-black leading-tight sm:text-[19px] ${c.title}`}>{name}</h3>
                  <p className="mt-1 max-w-[20ch] text-[13px] font-semibold leading-snug text-ink-soft sm:text-[14px]">{text}</p>
                  </div>
                </div>
              </motion.li>
            );
          })}

          {/* Робототехника — космическая станция с роботами и шестерёнками */}
          <motion.li
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 140, damping: 13, delay: 0.26 }}
            className="col-span-2 lg:col-span-1"
          >
            <div
              className="group relative flex flex-col items-center bg-gradient-to-br from-[#6F7DE6] via-[#8C72DA] to-[#B6A0ED] px-5 pb-6 pt-5 text-center text-white shadow-[0_20px_40px_-22px_rgba(111,85,198,0.8)] sm:flex-row sm:text-left lg:flex-col lg:text-center"
              style={{ borderRadius: "38% 62% 44% 56% / 30% 34% 66% 70%" }}
            >
              <div className="stars-bg pointer-events-none absolute inset-0 rounded-[inherit] opacity-90" aria-hidden />
              <RoboArt className="relative aspect-[10/7] w-[78%] max-w-[260px] shrink-0 sm:w-[46%] lg:w-[92%]" />
              <div className="relative sm:pl-2 lg:pl-0">
                <h3 className="mt-1 text-[19px] font-black leading-tight sm:text-[21px]">{t.clubs.items.robo[0]}</h3>
                <p className="mx-auto mt-1 max-w-[24ch] text-[14px] font-semibold leading-snug text-white/90 sm:mx-0 lg:mx-auto">{t.clubs.items.robo[1]}</p>
              </div>
            </div>
          </motion.li>
        </ul>
      </div>
    </section>
  );
}
