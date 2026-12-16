"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { aboutPhoto } from "@/lib/media";
import { galleryPhoto } from "@/lib/photos";
import { Cloud, IconClock, Sparkle, Star } from "../decor/Art";
import { Butterfly, Flower, Rainbow } from "../decor/Shapes";
import { ZoomPhoto } from "../ui/PhotoFrame";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

const ic = "h-[46%] w-[46%]";
const icons = [
  // Қазақ тілі — буква «Ә»
  <span key="0" className="text-[32px] font-black leading-none text-white">Ә</span>,
  // развитие — росток
  <svg key="1" viewBox="0 0 24 24" className={ic} fill="none" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" aria-hidden>
    <path d="M12 21v-9" />
    <path d="M12 12c0-4 3-7 8-7 0 5-3 7-8 7Z" fill="#fff" />
    <path d="M12 14c0-3-2-6-7-6 0 4 2 6 7 6Z" fill="#fff" fillOpacity=".7" />
  </svg>,
  // творчество — кисть-звезда
  <Star key="2" className={ic} color="#fff" />,
  // забота — сердце
  <svg key="3" viewBox="0 0 24 24" className={ic} fill="#fff" aria-hidden>
    <path d="M12 20.5s-8-4.8-8-10.4A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 8 2.5c0 5.6-8 10.4-8 10.4Z" />
  </svg>,
  // питание — яблоко
  <svg key="4" viewBox="0 0 24 24" className={ic} fill="#fff" aria-hidden>
    <path d="M12 7c-2-1.5-7-1.5-8 3.5-1 4.5 1.5 11 5 11.5 1.5.2 2-.5 3-.5s1.5.7 3 .5c3.5-.5 6-7 5-11.5-1-5-6-5-8-3.5Z" />
    <path d="M12 7c0-2 .5-3.5 1.5-4.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </svg>,
  <IconClock key="5" className={`${ic} text-white`} />,
];

/** Шесть разных фигур: облачко, цветок, звезда, капля, клевер, волна */
const marks = [
  { bg: "#8EBBFF", ring: "#CFE1FF", shape: "shape-puff", dy: "" },
  { bg: "#7FD0A8", ring: "#DDF3E7", shape: "shape-bloom", dy: "lg:translate-y-3" },
  { bg: "#FF997D", ring: "#FFE0D6", shape: "shape-starfish", dy: "" },
  { bg: "#B6A0ED", ring: "#E6DDFB", shape: "shape-drop-sm", dy: "lg:translate-y-3" },
  { bg: "#FFC93A", ring: "#FFF0BC", shape: "shape-clover", dy: "" },
  { bg: "#5B8FE8", ring: "#CFE1FF", shape: "shape-ripple", dy: "lg:translate-y-3" },
];

const photo = aboutPhoto ?? galleryPhoto("image6");

export function About() {
  const { t } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-clip bg-white py-[var(--pad-y)]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Cloud className="absolute -left-8 top-8 w-32" color="#EEF3FF" />
        <Cloud className="absolute right-[2%] top-[4%] hidden w-28 lg:block" color="#F3EFFD" />
        <Sparkle className="absolute left-[46%] top-[9%] w-4 animate-twinkle" color="#FFDB65" />
        {/* волна под созвездием преимуществ */}
        <svg viewBox="0 0 1440 220" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-32 w-full lg:h-[30%]">
          <path d="M0 70C180 10 340 20 520 60s360 60 520 10 280-60 400-20v170H0Z" fill="#F4F7FF" />
        </svg>
      </div>

      <div className="container-x">
        <div className={`grid items-center gap-7 ${photo ? "lg:grid-cols-[1.12fr_0.88fr] lg:gap-14" : ""}`}>
          <Reveal>
            <SectionHead id="about" kicker={t.about.kicker} title={t.about.title} tone="lilac" />
            {/* реплика в «облачке» с хвостиком-пузырьками */}
            <div className="relative mt-6 bg-sky-mist px-5 py-5 sm:px-8 sm:py-6" style={{ borderRadius: "46px 60px 54px 70px / 54px 46px 66px 50px" }}>
              <p className="text-[16px] font-extrabold leading-snug text-ink sm:text-[18px]">{t.about.lead}</p>
              <p className="mt-3 text-[15px] font-semibold leading-relaxed text-ink-soft">{t.about.text}</p>
              <span className="absolute -right-4 bottom-4 hidden h-6 w-6 rounded-full bg-sky-mist lg:block" aria-hidden />
              <span className="absolute -right-9 bottom-1 hidden h-3.5 w-3.5 rounded-full bg-sky-mist lg:block" aria-hidden />
            </div>
          </Reveal>

          {photo && (
            <Reveal delay={0.08} className="relative mx-auto w-full max-w-[400px] lg:max-w-[min(440px,54svh)]">
              <div className="absolute -inset-x-[4%] -bottom-[6%] top-[22%] -z-10 bg-lilac-mist" style={{ borderRadius: "46% 54% 40% 60% / 58% 44% 56% 42%" }} aria-hidden />
              <ZoomPhoto photo={photo} shape="shape-cloud" accent="#FFDB65" sizes="(min-width: 1024px) 440px, (min-width: 440px) 400px, 92vw" />
              <Rainbow className="absolute -left-3 -top-6 w-14 -rotate-12 animate-float-slow sm:-left-6 sm:w-16" />
              <Butterfly className="absolute -right-1 -top-4 w-9 animate-wiggle" />
              <Flower className="absolute -bottom-4 right-[10%] w-9 animate-float" color="#FF997D" />
            </Reveal>
          )}
        </div>

        {/* созвездие преимуществ */}
        <div className="relative mt-9 lg:mt-8">
          <svg viewBox="0 0 1200 80" preserveAspectRatio="none" className="absolute inset-x-[6%] top-3 -z-10 hidden h-14 w-[88%] lg:block" aria-hidden>
            <path d="M0 30C120 90 180 70 240 50S400 0 480 30s160 50 240 30 160-50 240-30 140 50 240 10" fill="none" stroke="#B6A0ED" strokeOpacity=".7" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-x-2">
            {t.about.items.map(([title, text], i) => {
              const m = marks[i];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, scale: 0.7, y: 18 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ type: "spring", stiffness: 220, damping: 15, delay: i * 0.05 }}
                >
                  <div className={`group flex flex-col items-center text-center ${m.dy}`}>
                    <div className="relative h-[70px] w-[70px] lg:h-[74px] lg:w-[74px]">
                      <span className={`absolute inset-0 translate-x-1 translate-y-1 scale-[1.1] transition-transform duration-500 group-hover:rotate-[30deg] ${m.shape}`} style={{ background: m.ring }} aria-hidden />
                      <span className={`absolute inset-0 grid place-items-center transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-105 ${m.shape}`} style={{ background: m.bg }}>
                        {icons[i]}
                      </span>
                    </div>
                    <span className="mt-2.5 text-[15px] font-black leading-tight text-ink">{title}</span>
                    <span className="mt-0.5 max-w-[17ch] text-[13px] font-semibold leading-snug text-ink-soft">{text}</span>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
