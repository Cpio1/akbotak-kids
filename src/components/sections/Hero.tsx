"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { heroPhoto, heroVideo } from "@/lib/media";
import { site } from "@/lib/site";
import { waLink } from "@/lib/wa";
import { Cloud, Comet, IconPhone, IconWhatsApp, Planet, Robot, Rocket, Sparkle, Star } from "../decor/Art";
import { HeroVideo } from "../ui/HeroVideo";
import { Photo } from "../ui/Photo";

const facts = [
  { key: "age", tone: "#8EBBFF", ring: "#5B8FE8", shape: "28px 40px 30px 44px / 36px 28px 44px 30px", dy: "lg:translate-y-0" },
  { key: "groups", tone: "#B6A0ED", ring: "#8C72DA", shape: "40px 26px 44px 30px / 28px 42px 30px 40px", dy: "lg:translate-y-3" },
  { key: "lang", tone: "#FFDB65", ring: "#F2B91C", shape: "30px 44px 26px 40px / 42px 30px 40px 28px", dy: "lg:-translate-y-1" },
  { key: "food", tone: "#FF997D", ring: "#EC6F4F", shape: "44px 30px 40px 26px / 30px 40px 28px 42px", dy: "lg:translate-y-2" },
  { key: "hours", tone: "#8EBBFF", ring: "#B6A0ED", shape: "26px 40px 30px 44px / 40px 28px 42px 30px", dy: "lg:-translate-y-1" },
] as const;

/** Иллюстрация вместо фото, пока main-page.png не добавлено */
function PhotoPlaceholder() {
  return (
    <div className="relative h-full w-full bg-gradient-to-b from-[#B9CFFF] via-[#CBBDF5] to-[#FFD9CC]" aria-hidden>
      <div className="stars-bg absolute inset-0 opacity-80" />
      <Planet tone="sun" ring className="absolute right-[12%] top-[12%] w-[22%] animate-float-slow" />
      <Sparkle className="absolute left-[18%] top-[18%] w-[6%] animate-twinkle" color="#fff" />
      <Sparkle className="absolute left-[46%] top-[10%] w-[4%] animate-twinkle" color="#FFDB65" style={{ animationDelay: "1s" }} />
      <Cloud className="absolute left-[6%] top-[38%] w-[26%] opacity-90 animate-float-slow" />
      {/* «планета-садик» */}
      <svg viewBox="0 0 300 160" className="absolute inset-x-0 bottom-0 w-full">
        <ellipse cx="150" cy="190" rx="230" ry="110" fill="#8EBBFF" />
        <ellipse cx="150" cy="196" rx="230" ry="104" fill="#A9CBFF" />
        <circle cx="70" cy="104" r="8" fill="#5B8FE8" opacity=".35" />
        <circle cx="236" cy="110" r="6" fill="#5B8FE8" opacity=".35" />
        {/* домик */}
        <path d="M108 96h84v-36l-42-26-42 26Z" fill="#fff" />
        <path d="M100 62l50-34 50 34" fill="none" stroke="#FF997D" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="140" y="70" width="20" height="26" rx="10" fill="#B6A0ED" />
        <circle cx="124" cy="68" r="7" fill="#FFDB65" />
        <circle cx="176" cy="68" r="7" fill="#FFDB65" />
        <path d="M150 28V10l14 5-14 5" fill="#FFDB65" stroke="#F2B91C" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <Robot className="absolute bottom-[8%] left-[10%] w-[17%] animate-bob" tone="lilac" />
      <Rocket className="absolute right-[10%] bottom-[22%] w-[9%] rotate-[18deg] animate-float" />
    </div>
  );
}

export function Hero() {
  const { t } = useLang();
  const mainIsVideo = !heroPhoto && !!heroVideo;

  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="relative isolate overflow-x-clip bg-gradient-to-b from-[#E3ECFF] via-[#EEE8FD] to-page pt-[var(--hh)] lg:min-h-[100svh]"
    >
      {/* фон: орбиты, звёзды, облака */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="stars-bg absolute inset-0 opacity-90" />
        <svg viewBox="0 0 1440 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <ellipse cx="1040" cy="380" rx="620" ry="240" fill="none" stroke="#B6A0ED" strokeOpacity=".35" strokeWidth="2" strokeDasharray="3 12" transform="rotate(-12 1040 380)" />
          <ellipse cx="300" cy="620" rx="520" ry="160" fill="none" stroke="#8EBBFF" strokeOpacity=".35" strokeWidth="2" strokeDasharray="2 10" transform="rotate(8 300 620)" />
        </svg>
        <Planet tone="coral" className="absolute left-[3%] top-[16%] w-10 animate-float sm:w-14" />
        <Planet tone="sun" ring className="absolute right-[2%] top-[13%] hidden w-16 animate-float-slow sm:block lg:right-[45%] lg:top-[10%] lg:w-14" />
        <Star className="absolute left-[44%] top-[6%] hidden w-5 animate-twinkle lg:block" color="#FF997D" />
        <Sparkle className="absolute left-[8%] bottom-[30%] w-4 animate-twinkle" color="#B6A0ED" style={{ animationDelay: ".8s" }} />
        <Comet className="absolute right-[6%] top-[4%] hidden w-28 opacity-80 lg:block" />
        <Cloud className="absolute bottom-[9%] left-0 w-32 animate-drift opacity-90 sm:w-44" />
        <Cloud className="absolute bottom-[16%] left-0 w-24 animate-drift opacity-70" style={{ animationDelay: "-19s", animationDuration: "52s" }} />
      </div>

      <div className="container-x grid items-center gap-x-8 gap-y-5 pb-14 pt-5 sm:pt-8 lg:min-h-[calc(100svh-var(--hh))] lg:grid-cols-[1.05fr_1fr] lg:py-6 xl:gap-x-12">
        {/* Текст */}
        <div className="relative z-10 order-1 text-center lg:text-left">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[13px] font-extrabold text-lilac-deep shadow-sm sm:text-sm"
          >
            <Sparkle className="h-3.5 w-3.5 animate-twinkle" color="#FFDB65" />
            {t.hero.eyebrow}
          </motion.p>
          <motion.h1
            id="home-title"
            initial={{ opacity: 0, y: 24, scaleY: 0.92 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 13, delay: 0.08 }}
            className="mt-3 text-[clamp(2.6rem,1.6rem+4.6vw,4.6rem)] font-black leading-[0.95] tracking-tight"
          >
            <span className="bg-gradient-to-r from-sky-deep via-lilac-deep to-coral-deep bg-clip-text text-transparent">{site.brand}</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="mt-2 text-[clamp(1.2rem,1rem+1vw,1.75rem)] font-black leading-tight text-ink"
          >
            {t.hero.slogan}
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mx-auto mt-3 max-w-[34rem] text-[15px] font-semibold leading-relaxed text-ink-soft sm:text-base lg:mx-0"
          >
            {t.hero.text}
          </motion.p>

          {/* Кнопки */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.5 }}
            className="mt-5 flex flex-col items-center gap-2.5 sm:flex-row sm:justify-center lg:justify-start"
          >
            <a
              href={waLink(t.wa.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex h-13 w-full max-w-[320px] items-center justify-center gap-2.5 bg-wa pl-3 pr-6 text-[16px] font-black text-white shadow-[0_5px_0_#12A64E] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_8px_0_#12A64E] active:translate-y-1 active:shadow-[0_1px_0_#12A64E] sm:w-auto"
              style={{ borderRadius: "34px 18px 34px 34px" }}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white/25 transition-transform duration-500 group-hover:rotate-[360deg]">
                <IconWhatsApp className="h-5 w-5" />
              </span>
              {t.hero.whatsapp}
              {/* «ракетный» след при наведении */}
              <span className="pointer-events-none absolute -right-2 -top-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                <Sparkle className="h-5 w-5 animate-twinkle" color="#FFDB65" />
              </span>
            </a>
            <a
              href={site.phoneHref}
              className="inline-flex h-13 w-full max-w-[320px] items-center justify-center gap-2 bg-white px-5 text-[15px] font-extrabold text-ink shadow-[0_4px_0_#CFE1FF] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:w-auto"
              style={{ borderRadius: "18px 34px 34px 34px" }}
            >
              <IconPhone className="h-4.5 w-4.5 text-sky-deep" />
              {site.phone}
            </a>
          </motion.div>

          {/* Факты-планеты */}
          <ul className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center lg:justify-start">
            {facts.map((f, i) => {
              const [big, small] = t.hero.facts[f.key];
              return (
                <motion.li
                  key={f.key}
                  initial={{ opacity: 0, y: 16, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 0.45 + i * 0.07, type: "spring", stiffness: 260, damping: 18 }}
                  className={`${f.dy} ${i === 4 ? "col-span-2 justify-self-center" : ""}`}
                >
                  <div
                    className="group flex items-center gap-2 bg-white/85 py-1.5 pl-1.5 pr-3.5 text-left shadow-[0_6px_18px_-10px_rgba(38,47,94,0.35)] transition-transform duration-300 hover:-translate-y-1 hover:rotate-[-2deg]"
                    style={{ borderRadius: f.shape }}
                  >
                    <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full" style={{ background: f.tone }}>
                      <span className="absolute -inset-1 rounded-full border-2 border-dashed opacity-60 transition-transform duration-700 group-hover:rotate-180" style={{ borderColor: f.ring }} />
                      <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                    </span>
                    <span className="leading-tight">
                      <span className="block whitespace-nowrap text-[15px] font-black text-ink">{big}</span>
                      <span className="block whitespace-nowrap text-[12px] font-bold text-ink-soft">{small}</span>
                    </span>
                  </div>
                </motion.li>
              );
            })}
          </ul>
        </div>

        {/* Фото в органической маске */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.15 }}
          className="relative order-first mx-auto mt-1 w-[min(60vw,250px)] sm:w-[340px] lg:order-2 lg:mt-0 lg:w-[min(100%,min(470px,62svh))]"
        >
          <div className="relative aspect-[1/0.96]">
            {/* орбита вокруг фото */}
            <svg viewBox="0 0 200 200" className="absolute -inset-[9%] h-[118%] w-[118%] animate-spin-slow" aria-hidden>
              <ellipse cx="100" cy="100" rx="96" ry="88" fill="none" stroke="#B6A0ED" strokeWidth="1.4" strokeDasharray="2 6" />
              <circle cx="196" cy="100" r="5" fill="#FF997D" />
              <circle cx="20" cy="56" r="3.5" fill="#8EBBFF" />
            </svg>
            <div className="absolute inset-0 translate-x-3 translate-y-3 bg-sun animate-morph" aria-hidden />
            {mainIsVideo && heroVideo ? (
              <HeroVideo video={heroVideo} className="absolute inset-0" maskClass="animate-morph" />
            ) : (
              <div className="absolute inset-0 overflow-hidden border-[5px] border-white bg-lilac-soft shadow-[0_24px_50px_-24px_rgba(38,47,94,0.5)] animate-morph">
                {heroPhoto ? <Photo photo={heroPhoto} alt={t.hero.photoAlt} priority /> : <PhotoPlaceholder />}
              </div>
            )}
            {/* второй медиафайл — видео в «иллюминаторе» */}
            {heroPhoto && heroVideo && (
              <HeroVideo video={heroVideo} className="absolute -bottom-4 -left-4 aspect-square w-[40%] sm:-left-8" maskClass="rounded-full border-[4px] border-white shadow-lg" />
            )}
            <Rocket className="absolute -right-2 -top-4 w-9 rotate-[24deg] animate-float sm:w-11" />
            <Star face className="absolute -left-3 top-[14%] w-10 animate-wiggle sm:w-12" color="#FFDB65" />
            {!heroVideo && <Planet tone="coral" ring ringTone="sky" className="absolute -bottom-3 right-[6%] w-14 animate-float-slow sm:w-16" />}
          </div>
        </motion.div>
      </div>

      {/* волна-переход к следующему разделу */}
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-8 w-full sm:h-12" aria-hidden>
        <path d="M0 30c160-30 320-30 480-6s320 26 480 0 320-30 480-4v28H0Z" fill="#FFFFFF" />
      </svg>
    </section>
  );
}
