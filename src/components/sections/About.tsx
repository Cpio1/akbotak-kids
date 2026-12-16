"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { Cloud, IconClock, Planet, Sparkle, Star } from "../decor/Art";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

const ic = "h-[46%] w-[46%]";
const icons = [
  // Қазақ тілі — буква «Ә»
  <span key="0" className="text-[clamp(28px,3.4vw,40px)] font-black leading-none text-white">Ә</span>,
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

const planets = [
  { bg: "#8EBBFF", ring: "#FFDB65", size: "w-[78%]", dy: "", radius: "50%" },
  { bg: "#B6A0ED", ring: "#FF997D", size: "w-[64%]", dy: "sm:translate-y-6", radius: "56% 44% 52% 48% / 48% 54% 46% 52%" },
  { bg: "#FF997D", ring: "#8EBBFF", size: "w-[72%]", dy: "", radius: "46% 54% 44% 56% / 56% 46% 54% 44%" },
  { bg: "#FFDB65", ring: "#B6A0ED", size: "w-[66%]", dy: "sm:-translate-y-3", radius: "54% 46% 58% 42% / 46% 56% 44% 54%" },
  { bg: "#7FD0A8", ring: "#FFDB65", size: "w-[76%]", dy: "sm:translate-y-4", radius: "50%" },
  { bg: "#8EBBFF", ring: "#FF997D", size: "w-[62%]", dy: "", radius: "44% 56% 48% 52% / 54% 44% 56% 46%" },
];

export function About() {
  const { t } = useLang();
  return (
    <section id="about" aria-labelledby="about-title" className="relative isolate overflow-x-clip bg-white py-[var(--pad-y)]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Cloud className="absolute -left-10 top-6 w-40 opacity-100" color="#EEF3FF" />
        <Cloud className="absolute -right-8 bottom-10 w-48" color="#F3EFFD" />
        <Sparkle className="absolute right-[12%] top-[12%] w-4 animate-twinkle" color="#FFDB65" />
      </div>

      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <Reveal>
          <SectionHead id="about" kicker={t.about.kicker} title={t.about.title} tone="lilac" />
          {/* текст в «облаке» */}
          <div className="relative mt-6">
            <div className="absolute -inset-x-3 -inset-y-2 -z-10 bg-sky-mist sm:-inset-x-6 sm:-inset-y-4" style={{ borderRadius: "48% 52% 40% 60% / 60% 44% 56% 40%" }} aria-hidden />
            <p className="text-[16px] font-extrabold leading-snug text-ink sm:text-[18px]">{t.about.lead}</p>
            <p className="mt-3 text-[15px] font-semibold leading-relaxed text-ink-soft">{t.about.text}</p>
          </div>
        </Reveal>

        {/* созвездие преимуществ */}
        <div className="relative">
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 -z-10 hidden h-full w-full sm:block" aria-hidden>
            <path d="M50 50 150 70 250 45M50 150 150 160 250 140M50 50 50 150M150 70 150 160M250 45 250 140" fill="none" stroke="#B6A0ED" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 6" vectorEffect="non-scaling-stroke" />
          </svg>
          <ul className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-y-8">
            {t.about.items.map(([title, text], i) => {
              const p = planets[i];
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, scale: 0.6, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14, delay: i * 0.06 }}
                  className={`group flex flex-col items-center text-center ${p.dy} ${i % 2 ? "translate-y-3 sm:translate-y-0" : ""}`}
                >
                  <div className={`relative aspect-square max-w-[104px] ${p.size}`}>
                    <span
                      className="absolute inset-[-10%] rotate-[-18deg] border-2 border-dashed transition-transform duration-700 group-hover:rotate-[60deg]"
                      style={{ borderColor: p.ring, borderRadius: "50%", transform: "scaleY(.55)" }}
                      aria-hidden
                    />
                    <span
                      className="absolute inset-0 grid place-items-center shadow-[inset_-8px_-8px_0_rgba(0,0,0,0.08),0_12px_20px_-12px_rgba(38,47,94,0.45)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-105"
                      style={{ background: p.bg, borderRadius: p.radius }}
                    >
                      {icons[i]}
                      <span className="absolute left-[20%] top-[16%] h-[14%] w-[22%] -rotate-[30deg] rounded-full bg-white/50" aria-hidden />
                    </span>
                  </div>
                  <span className="mt-2.5 text-[15px] font-black leading-tight text-ink">{title}</span>
                  <span className="mt-0.5 max-w-[16ch] text-[13px] font-semibold leading-snug text-ink-soft">{text}</span>
                </motion.li>
              );
            })}
          </ul>
          <Planet tone="sun" className="absolute -right-2 -top-6 hidden w-10 animate-float lg:block" />
        </div>
      </div>
    </section>
  );
}
