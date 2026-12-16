"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { heroPhoto, heroVideo } from "@/lib/media";
import { site } from "@/lib/site";
import { waLink } from "@/lib/wa";
import { Apple, Cloud, Comet, IconClock, IconPhone, IconWhatsApp, Planet, Robot, Rocket, Sparkle, Star } from "../decor/Art";
import { Balloon, Flower, Sun } from "../decor/Shapes";
import { HeroVideo } from "../ui/HeroVideo";
import { ZoomPhoto } from "../ui/PhotoFrame";

/** У каждого факта свой значок и своя форма */
const facts = [
  { key: "age", tone: "#FFDB65", icon: <Star className="h-5 w-5" color="#fff" />, badge: "shape-bloom", shape: "28px 14px 24px 18px", dy: "" },
  { key: "groups", tone: "#B6A0ED", icon: <Flower className="h-5.5 w-5.5" color="#fff" core="#FFDB65" />, badge: "shape-drop-sm", shape: "14px 28px 18px 26px", dy: "lg:translate-y-1" },
  { key: "lang", tone: "#8EBBFF", icon: <span className="text-[19px] font-black leading-none text-white">Ә</span>, badge: "shape-puff", shape: "26px 20px 28px 8px", dy: "" },
  { key: "food", tone: "#FFE3DA", icon: <Apple className="h-6 w-6" />, badge: "shape-clover", shape: "18px 26px 12px 28px", dy: "" },
  { key: "hours", tone: "#FF997D", icon: <IconClock className="h-5 w-5 text-white" />, badge: "shape-ripple", shape: "28px 12px 26px 20px", dy: "lg:translate-y-1" },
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
        <Planet tone="coral" className="absolute left-[3%] top-[10%] hidden w-10 animate-float sm:block lg:w-12" />
        <Planet tone="sun" ring className="absolute right-[2%] top-[13%] hidden w-16 animate-float-slow sm:block lg:right-[47%] lg:top-[12%] lg:w-12" />
        <Star className="absolute left-[44%] top-[6%] hidden w-5 animate-twinkle lg:block" color="#FF997D" />
        <Sparkle className="absolute left-[8%] bottom-[30%] w-4 animate-twinkle" color="#B6A0ED" style={{ animationDelay: ".8s" }} />
        <Comet className="absolute right-[6%] top-[4%] hidden w-28 opacity-80 lg:block" />
        <Cloud className="absolute bottom-[9%] left-0 w-32 animate-drift opacity-90 sm:w-44" />
        <Cloud className="absolute bottom-[16%] left-0 w-24 animate-drift opacity-70" style={{ animationDelay: "-19s", animationDuration: "52s" }} />
      </div>

      <div className="container-x grid items-center gap-x-8 gap-y-5 pb-12 pt-6 sm:pt-12 lg:min-h-[calc(100svh-var(--hh))] lg:grid-cols-[1fr_1.12fr] lg:py-6 xl:gap-x-12">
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
            className="mt-5 flex flex-col items-center gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start"
          >
            <a
              href={waLink(t.wa.message)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex h-13 w-full whitespace-nowrap max-w-[320px] items-center justify-center gap-2.5 bg-wa pl-3 pr-6 text-[16px] font-black text-white shadow-[0_5px_0_#12A64E] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_8px_0_#12A64E] active:translate-y-1 active:shadow-[0_1px_0_#12A64E] sm:w-auto"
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
              className="inline-flex h-13 w-full whitespace-nowrap max-w-[320px] items-center justify-center gap-2 bg-white px-5 text-[15px] font-extrabold text-ink shadow-[0_4px_0_#CFE1FF] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 sm:w-auto"
              style={{ borderRadius: "18px 34px 34px 34px" }}
            >
              <IconPhone className="h-4.5 w-4.5 text-sky-deep" />
              {site.phone}
            </a>
          </motion.div>

          {/* Факты-планеты */}
          <ul className="mt-6 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:justify-center sm:gap-x-2.5 sm:gap-y-3 lg:justify-start">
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
                    <span className={`grid h-10 w-10 shrink-0 place-items-center transition-transform duration-500 group-hover:rotate-12 ${f.badge}`} style={{ background: f.tone }}>
                      {f.icon}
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

        {/* Главное фото целиком в рамке-облаке: дети стоят по всей ширине кадра, поэтому пропорции не меняются */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.1 }}
          className="relative order-first mx-auto mt-3 w-full max-w-[420px] sm:max-w-[560px] lg:order-2 lg:mt-0 lg:max-w-none"
        >
          <div className="relative px-1 sm:px-3">
            {/* мягкие пятна за фото */}
            <div className="absolute -bottom-[9%] -left-[2%] -z-10 h-[62%] w-[46%] bg-sky-soft animate-morph" aria-hidden />
            <div className="absolute -right-[2%] -top-[13%] -z-10 h-[70%] w-[50%] bg-sun-soft animate-morph" style={{ animationDelay: "-6s" }} aria-hidden />
            <div className="absolute -bottom-[12%] right-[16%] -z-10 h-[40%] w-[32%] bg-coral-soft shape-bloom" aria-hidden />
            {/* орбита со спутниками */}
            <svg viewBox="0 0 400 240" className="absolute -inset-x-[3%] -inset-y-[12%] -z-10 h-[124%] w-[106%]" preserveAspectRatio="none" aria-hidden>
              <ellipse cx="200" cy="120" rx="196" ry="114" fill="none" stroke="#B6A0ED" strokeWidth="2" strokeDasharray="3 9" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            {mainIsVideo && heroVideo ? (
              <HeroVideo video={heroVideo} className="aspect-video" maskClass="shape-cloud-wide" />
            ) : heroPhoto ? (
              <ZoomPhoto photo={heroPhoto} alt={t.hero.photoAlt} shape="shape-cloud-wide" accent="#B6A0ED" sizes="(min-width: 1280px) 590px, (min-width: 1024px) 52vw, (min-width: 640px) 540px, 94vw" priority />
            ) : (
              <div className="aspect-video overflow-hidden shape-cloud-wide">
                <PhotoPlaceholder />
              </div>
            )}
            {/* второй медиафайл — видео в «иллюминаторе» */}
            {heroPhoto && heroVideo && (
              <HeroVideo video={heroVideo} className="absolute -bottom-10 -left-2 aspect-square w-[30%] sm:-left-6" maskClass="rounded-full border-[4px] border-white shadow-lg" />
            )}
            <Sun className="absolute -right-1 -top-7 w-12 animate-float-slow sm:-right-3 sm:-top-10 sm:w-16" />
            <Rocket className="absolute -left-1 -top-7 w-6 -rotate-[18deg] animate-float sm:-top-10 sm:w-8" />
            {!heroVideo && <Star face className="absolute -bottom-5 left-[5%] w-9 animate-wiggle sm:-bottom-7 sm:w-12" color="#FFDB65" />}
            <Flower className="absolute -bottom-4 right-[21%] w-7 animate-float sm:-bottom-6 sm:w-10" />
            <Balloon className="absolute -bottom-6 right-[2%] w-6 animate-float-slow sm:-bottom-9 sm:w-8" color="#8EBBFF" />
          </div>
        </motion.div>
      </div>

      {/* облака-переход к следующему разделу */}
      <div className="pointer-events-none absolute inset-x-0 -bottom-px h-7 overflow-hidden sm:h-10" aria-hidden>
        <svg viewBox="0 0 1440 46" preserveAspectRatio="none" className="h-full w-full min-w-[900px] max-w-none -scale-y-100">
          <path d="M0 0h1440v16c-40 34-110 30-150 6-38 26-130 28-172 2-44 24-120 20-156-4-46 30-140 30-186 4-36 22-110 20-146-2-48 28-134 28-176 2-40 24-120 22-156-4-44 28-120 26-150 4-40 20-108 14-148-8Z" fill="#fff" />
        </svg>
      </div>
    </section>
  );
}
