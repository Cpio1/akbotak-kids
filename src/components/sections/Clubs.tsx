"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { galleryPhoto } from "@/lib/photos";
import { DanceArt, RoboArt, Sparkle, SpeechArt, Star, TkdArt } from "../decor/Art";
import { Butterfly, Edge, Flower } from "../decor/Shapes";
import { ZoomPhoto } from "../ui/PhotoFrame";
import { SectionHead } from "../ui/SectionHead";

/** Форма карточки подсказывает занятие: лепестки танца, «пояс» таеквондо, реплика логопеда, космическая станция роботов */
const clubs = [
  { key: "dance", Art: DanceArt, title: "text-lilac-deep", tilt: "" },
  { key: "tkd", Art: TkdArt, title: "text-[#B8452A]", tilt: "lg:translate-y-3" },
  { key: "speech", Art: SpeechArt, title: "text-sky-deep", tilt: "" },
  { key: "robo", Art: RoboArt, title: "text-white", tilt: "lg:translate-y-2" },
] as const;

function CardShape({ kind }: { kind: (typeof clubs)[number]["key"] }) {
  const cls = "absolute inset-0 -z-10 h-full w-full transition-transform duration-500 group-hover:scale-[1.03]";
  if (kind === "dance")
    return (
      <svg viewBox="0 0 200 240" preserveAspectRatio="none" className={cls} aria-hidden>
        <path d="M100 8C128-6 160 4 168 32c24 8 36 36 22 62 14 22 12 48-4 66 4 34-18 60-46 60-20 22-60 22-80 0-30 0-50-26-46-60C-2 142-4 116 10 94-4 68 8 40 32 32 40 4 72-6 100 8Z" fill="#EFE9FC" />
        <path d="M30 206c30 20 110 20 140 0" stroke="#B6A0ED" strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
    );
  if (kind === "tkd")
    return (
      <svg viewBox="0 0 200 240" preserveAspectRatio="none" className={cls} aria-hidden>
        <path d="M22 26C60 2 92 18 124 10s66 0 70 40c4 34-10 52-4 88s10 76-30 88-60-6-92 2-60-2-64-40 10-56 4-92S-4 42 22 26Z" fill="#FFEBE5" />
        <path d="M30 214c40 10 100 10 142-2" stroke="#FFC9BA" strokeWidth="6" strokeLinecap="round" fill="none" vectorEffect="non-scaling-stroke" opacity=".8" />
      </svg>
    );
  if (kind === "speech")
    return (
      <svg viewBox="0 0 200 240" preserveAspectRatio="none" className={cls} aria-hidden>
        <path d="M100 6c56 0 94 36 94 100 0 62-36 98-92 98-8 0-16-1-24-2-12 18-30 30-56 34 12-14 16-30 14-48C16 172 6 144 6 106 6 42 44 6 100 6Z" fill="#E1ECFF" />
      </svg>
    );
  return (
    <>
      <span className="absolute inset-0 -z-10 bg-gradient-to-br from-[#6F7DE6] via-[#8C72DA] to-[#9D83E2] transition-transform duration-500 group-hover:scale-[1.03]" style={{ borderRadius: "54px 84px 60px 96px / 84px 56px 96px 62px" }} aria-hidden />
      <span className="stars-bg absolute inset-x-3 top-3 -z-10 h-[46%] opacity-90" style={{ borderRadius: "50px 80px 0 0 / 80px 52px 0 0" }} aria-hidden />
    </>
  );
}

const moves = galleryPhoto("image5");
const music = galleryPhoto("image9");

export function Clubs() {
  const { t } = useLang();
  return (
    <section id="clubs" aria-labelledby="clubs-title" className="relative isolate overflow-clip bg-white py-[var(--pad-y)]">
      <Edge kind="hills" color="#E4F3D6" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <span className="absolute -left-10 top-[34%] h-40 w-40 bg-sun-mist shape-daisy" />
        <span className="absolute -right-12 bottom-[8%] h-44 w-44 bg-sky-mist shape-starfish" />
        <Sparkle className="absolute bottom-[8%] left-[49%] w-4 animate-twinkle" color="#FF997D" />
        <Star className="absolute left-[3%] top-[12%] w-5 animate-twinkle" color="#FFDB65" />
      </div>

      <div className="container-x">
        <div className="grid grid-cols-[0.5fr_1fr] items-center gap-x-5 gap-y-5 sm:mx-auto sm:max-w-[560px] lg:max-w-none lg:grid-cols-[220px_1fr_220px]">
          <SectionHead id="clubs" kicker={t.clubs.kicker} title={t.clubs.title} lead={t.clubs.lead} tone="coral" align="center" className="col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1" />
          {moves && (
            <div className="relative mx-auto w-full max-w-[112px] -rotate-3 lg:col-start-1 lg:row-start-1 lg:max-w-[min(104px,15svh)]">
              <ZoomPhoto photo={moves} shape="shape-wave-tall" accent="#FFDB65" sizes="120px" />
              <Butterfly className="absolute -left-2 -top-4 w-8 animate-wiggle" color="#FF997D" />
            </div>
          )}
          {music && (
            <div className="relative mx-auto w-full max-w-[230px] rotate-2 lg:col-start-3 lg:row-start-1">
              <ZoomPhoto photo={music} shape="shape-wave" accent="#8EBBFF" sizes="230px" />
              <Flower className="absolute -bottom-3 -left-3 w-8 animate-float" color="#B6A0ED" />
            </div>
          )}
        </div>

        <ul className="mx-auto mt-7 grid max-w-[560px] grid-cols-2 gap-x-3 gap-y-5 sm:gap-6 lg:mt-8 lg:max-w-none lg:grid-cols-4 lg:gap-6">
          {clubs.map((c, i) => {
            const [name, text] = t.clubs.items[c.key];
            return (
              <motion.li
                key={c.key}
                initial={{ opacity: 0, y: 28, rotate: i % 2 ? 3 : -3 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ type: "spring", stiffness: 140, damping: 14, delay: i * 0.07 }}
              >
                <div className={`group relative isolate flex h-full flex-col items-center px-4 pb-10 pt-6 text-center sm:px-7 ${c.tilt}`}>
                  <CardShape kind={c.key} />
                  <div className="w-full max-w-[170px] transition-transform duration-500 group-hover:-translate-y-1.5 lg:max-w-[min(170px,22svh)]">
                    <c.Art className="aspect-[7/6] w-full" />
                  </div>
                  <h3 className={`mt-1.5 text-[15px] font-black leading-tight min-[390px]:text-[16px] sm:text-[19px] ${c.title}`}>{name}</h3>
                  <p className={`mt-1 max-w-[20ch] text-[13px] font-semibold leading-snug sm:text-[14px] ${c.key === "robo" ? "text-white" : "text-ink-soft"}`}>{text}</p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
