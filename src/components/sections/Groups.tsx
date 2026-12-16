"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { waLink } from "@/lib/wa";
import { Comet, IconWhatsApp, Robot, Rocket, Sparkle, Star } from "../decor/Art";
import { SectionHead } from "../ui/SectionHead";

/** Три разные «планеты»-группы */
function GroupPlanet({ n }: { n: 0 | 1 | 2 }) {
  if (n === 0)
    return (
      <div className="relative aspect-square w-full">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M14 122c-10-14 50-44 100-52s80 0 76 14" fill="none" stroke="#FFDB65" strokeWidth="9" strokeLinecap="round" />
          <circle cx="100" cy="100" r="66" fill="#8EBBFF" />
          <path d="M100 34a66 66 0 0 1 0 132 56 66 0 0 0 0-132Z" fill="#5B8FE8" opacity=".3" />
          <circle cx="70" cy="72" r="10" fill="#CFE1FF" />
          <circle cx="132" cy="134" r="13" fill="#5B8FE8" opacity=".3" />
          <path d="M186 84c4 16-58 46-104 52s-74 0-68-14" fill="none" stroke="#FFDB65" strokeWidth="9" strokeLinecap="round" />
        </svg>
        <Robot className="absolute -right-[4%] -top-[10%] w-[34%] rotate-[12deg] animate-bob" tone="coral" />
        <span className="absolute inset-0 grid place-items-center text-[clamp(44px,6vw,72px)] font-black text-white [text-shadow:0_4px_0_rgba(61,115,214,0.45)]">1</span>
      </div>
    );
  if (n === 1)
    return (
      <div className="relative aspect-square w-full">
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_40s_linear_infinite]" aria-hidden>
          <circle cx="100" cy="100" r="92" fill="none" stroke="#B6A0ED" strokeWidth="2" strokeDasharray="3 9" />
        </svg>
        <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
          <path d="M100 30c34 0 70 26 70 68 0 44-30 74-72 72-40-2-68-30-68-70 0-40 32-70 70-70Z" fill="#B6A0ED" />
          <path d="M100 30c34 0 70 26 70 68 0 44-30 74-72 72 30-10 50-40 46-74-3-30-22-56-44-66Z" fill="#8C72DA" opacity=".35" />
          <circle cx="64" cy="76" r="9" fill="#E3DAFA" />
          <circle cx="80" cy="140" r="6" fill="#E3DAFA" />
          <circle cx="140" cy="70" r="5" fill="#E3DAFA" />
        </svg>
        <Rocket className="absolute -left-[2%] top-[4%] w-[17%] -rotate-[30deg] animate-float" />
        <span className="absolute inset-0 grid place-items-center text-[clamp(44px,6vw,72px)] font-black text-white [text-shadow:0_4px_0_rgba(111,85,198,0.5)]">2</span>
      </div>
    );
  return (
    <div className="relative aspect-square w-full">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full" aria-hidden>
        <circle cx="100" cy="100" r="80" fill="#FFDB65" opacity=".35" />
        <path d="M102 36c40 2 64 30 62 66-2 38-30 64-66 62-36-2-62-30-60-66 2-36 28-64 64-62Z" fill="#FF997D" />
        <path d="M60 70c20-8 60-8 96 8M44 112c30-6 80-4 116 10" stroke="#FFC9BA" strokeWidth="8" strokeLinecap="round" fill="none" />
        <circle cx="70" cy="56" r="6" fill="#fff" opacity=".55" />
      </svg>
      <Star face className="absolute -right-[2%] bottom-[4%] w-[28%] animate-wiggle" color="#FFDB65" />
      <span className="absolute inset-0 grid place-items-center text-[clamp(44px,6vw,72px)] font-black text-white [text-shadow:0_4px_0_rgba(226,96,63,0.5)]">3</span>
    </div>
  );
}

const labelShapes = ["30px 40px 28px 44px / 40px 28px 44px 30px", "44px 28px 40px 30px / 28px 44px 30px 40px", "28px 44px 30px 40px / 44px 30px 40px 28px"];
const labelTones = ["text-sky-deep", "text-lilac-deep", "text-coral-deep"];

export function Groups() {
  const { t } = useLang();
  return (
    <section
      id="groups"
      aria-labelledby="groups-title"
      className="relative isolate overflow-x-clip bg-gradient-to-b from-white via-sky-mist to-[#EEF3FF] py-[var(--pad-y)]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <div className="stars-bg absolute inset-0 opacity-70" />
        <Comet className="absolute left-[4%] top-[8%] w-24 opacity-70" />
        <Sparkle className="absolute right-[8%] top-[18%] w-5 animate-twinkle" color="#B6A0ED" />
      </div>

      <div className="container-x">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="groups" kicker={t.groups.kicker} title={t.groups.title} lead={t.groups.lead} tone="sky" />
          <ul className="flex flex-wrap gap-2 lg:pb-1">
            {t.groups.chips.map((c, i) => (
              <li key={c} className={`bg-white px-3.5 py-1.5 text-[13px] font-extrabold text-ink shadow-sm ${i === 1 ? "pebble-2" : "pebble"}`}>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* планеты на общей орбите */}
        <div className="relative mt-6 lg:mt-4">
          <svg viewBox="0 0 1200 300" preserveAspectRatio="none" className="absolute inset-x-0 top-[22%] -z-10 hidden h-[56%] w-full sm:block" aria-hidden>
            <path d="M0 200C200 40 380 40 600 160S1000 280 1200 90" fill="none" stroke="#8EBBFF" strokeWidth="2.5" strokeDasharray="4 12" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <svg viewBox="0 0 60 600" preserveAspectRatio="none" className="absolute inset-y-6 left-1/2 -z-10 h-[calc(100%-48px)] w-14 -translate-x-1/2 sm:hidden" aria-hidden>
            <path d="M30 0C-10 100 70 200 30 300S-10 500 30 600" fill="none" stroke="#8EBBFF" strokeWidth="2.5" strokeDasharray="4 10" vectorEffect="non-scaling-stroke" />
          </svg>

          <ul className="grid gap-3 sm:grid-cols-3 sm:gap-6">
            {t.groups.items.map(([name, text], i) => (
              <motion.li
                key={name}
                initial={{ opacity: 0, y: 40, scale: 0.85 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ type: "spring", stiffness: 120, damping: 12, delay: i * 0.12 }}
                className={`group flex items-center gap-4 sm:flex-col sm:gap-0 ${i === 1 ? "flex-row-reverse sm:mt-10 sm:flex-col" : ""} ${i === 2 ? "sm:-mt-2" : ""}`}
              >
                <div className="w-[42%] max-w-[170px] shrink-0 transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[-4deg] sm:w-[78%] sm:max-w-[min(240px,28svh)]">
                  <GroupPlanet n={i as 0 | 1 | 2} />
                </div>
                <div className={`flex-1 sm:-mt-2 sm:text-center ${i === 1 ? "text-right sm:text-center" : ""}`}>
                  <h3
                    className={`inline-block bg-white px-5 py-2 text-[clamp(1.15rem,1rem+0.6vw,1.45rem)] font-black shadow-[0_8px_20px_-12px_rgba(38,47,94,0.4)] ${labelTones[i]}`}
                    style={{ borderRadius: labelShapes[i] }}
                  >
                    {name}
                  </h3>
                  <p className="mt-2 text-[14px] font-bold text-ink-soft sm:text-[15px]">{text}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-4 lg:mt-4">
          <p className="text-[14px] font-bold text-ink-soft">{t.groups.note}</p>
          <a
            href={waLink(t.wa.message)}
            target="_blank"
            rel="noopener noreferrer"
            className="pebble inline-flex h-11 items-center gap-2 bg-wa px-5 text-[15px] font-extrabold text-white shadow-[0_4px_0_#12A64E] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <IconWhatsApp className="h-5 w-5" />
            {t.groups.ask}
          </a>
        </div>
      </div>
    </section>
  );
}
