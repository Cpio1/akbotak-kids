"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { SECTIONS, site, type Lang, type SectionId } from "@/lib/site";
import { onAnchorClick } from "@/lib/scroll";
import { trapTab, useScrollLock } from "@/lib/useScrollLock";
import { waLink } from "@/lib/wa";
import { LogoMark } from "./Logo";
import { IconWhatsApp, Planet, Sparkle, Star } from "./decor/Art";

/** У каждого пункта мобильного меню — своя фигурка */
const dots: [string, string][] = [
  ["#8EBBFF", "shape-puff"],
  ["#B6A0ED", "shape-bloom"],
  ["#FFDB65", "shape-daisy"],
  ["#FF997D", "shape-starfish"],
  ["#7FD0A8", "shape-drop-sm"],
  ["#B6A0ED", "shape-clover"],
  ["#FFDB65", "shape-ripple"],
  ["#FF997D", "shape-bloom"],
];

function LangSwitch({ className }: { className?: string }) {
  const { lang, setLang, t } = useLang();
  const opts: [Lang, string][] = [
    ["kk", "ҚАЗ"],
    ["ru", "РУС"],
  ];
  return (
    <div role="group" aria-label={t.header.lang} className={`relative flex rounded-full bg-sky-mist p-1 ${className ?? ""}`}>
      {opts.map(([code, label]) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          lang={code}
          className={`relative z-10 h-8 min-w-[46px] rounded-full px-2.5 text-[13px] font-black transition-colors ${lang === code ? "text-white" : "text-ink-soft hover:text-ink"}`}
        >
          {lang === code && (
            <motion.span layoutId="lang-pill" className="absolute inset-0 -z-10 rounded-full bg-lilac-deep" transition={{ type: "spring", stiffness: 420, damping: 30 }} />
          )}
          {label}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Подсветка текущего раздела: последний, чьё начало поднялось в верхнюю треть экрана.
  // Так правильно отмечаются и короткие разделы, которые не доходят до середины экрана.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      let current: SectionId | null = null;
      for (const id of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(atEnd && window.scrollY > 0 ? SECTIONS[SECTIONS.length - 1] : current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Мобильное меню: блокировка прокрутки, закрытие по Esc, Tab не уходит под меню
  useScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
      trapTab(e, rootRef.current);
    };
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <div ref={rootRef}>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--hh)] transition-[background-color,box-shadow] duration-300 ${
          scrolled || open ? "bg-white/90 shadow-[0_6px_24px_-12px_rgba(38,47,94,0.25)] backdrop-blur-md" : "bg-white/55 backdrop-blur-sm"
        }`}
      >
        <div className="container-x flex h-full items-center gap-3">
          <a
            href="#home"
            onClick={(e) => onAnchorClick(e, "home", () => setOpen(false))}
            aria-label={t.header.toTop}
            className="group flex shrink-0 items-center gap-2"
          >
            <LogoMark className="h-10 w-10 transition-transform duration-500 group-hover:rotate-[20deg] lg:h-11 lg:w-11" />
            <span className="leading-none">
              <span className="block text-[19px] font-black tracking-tight text-ink lg:text-[21px]">{site.brand}</span>
              <span className="mt-0.5 block text-[11px] font-bold text-ink-soft">{lang === "ru" ? "детский сад" : "балабақша"}</span>
            </span>
          </a>

          <nav aria-label="Main" className="ml-auto hidden lg:block">
            <ul className="flex items-center">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => onAnchorClick(e, id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`relative block whitespace-nowrap rounded-full px-1.5 py-2 text-[13px] font-extrabold transition-colors xl:px-2 xl:text-[15px] ${
                      active === id ? "text-lilac-deep" : "text-ink hover:text-sky-deep"
                    }`}
                  >
                    {t.nav[id]}
                    {active === id && (
                      <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-coral" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LangSwitch className="ml-auto lg:ml-2" />

          <a
            href={waLink(t.wa.message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.hero.whatsapp}
            title={t.hero.whatsapp}
            className="hidden h-10 w-10 shrink-0 place-items-center bg-wa text-white shadow-[0_3px_0_#12A64E] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 xl:grid"
            style={{ borderRadius: "50% 50% 50% 12%" }}
          >
            <IconWhatsApp className="h-5.5 w-5.5" />
          </a>

          {/* Кнопка мобильного меню: три «орбиты» превращаются в крестик */}
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.close : t.header.menu}
            className="blob-b relative grid h-11 w-11 place-items-center bg-lilac text-white shadow-[0_3px_0_#6F55C6] transition-transform active:scale-90 lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span className={`absolute left-0 h-[3px] w-5 rounded-full bg-white transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[7px] h-[3px] rounded-full bg-sun transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
              <span className={`absolute left-0 h-[3px] w-5 rounded-full bg-white transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[var(--hh)] z-40 overflow-y-auto bg-[#EEF3FF] lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 0%)" }}
            animate={{ clipPath: "circle(150% at 92% 0%)" }}
            exit={{ clipPath: "circle(0% at 92% 0%)" }}
            transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
              <Planet tone="sun" ring className="absolute -right-6 bottom-24 w-28 animate-float-slow opacity-90" />
              <Planet tone="lilac" className="absolute -left-5 top-1/2 w-16 animate-float" />
              <Star className="absolute right-10 top-8 w-6 animate-twinkle" color="#FF997D" />
              <Sparkle className="absolute left-[42%] bottom-10 w-5 animate-twinkle" color="#8EBBFF" />
            </div>
            <nav aria-label="Mobile" className="relative mx-auto flex min-h-full max-w-md flex-col px-5 pb-[max(20px,env(safe-area-inset-bottom))] pt-3">
              <ul className="flex flex-col gap-0.5 [@media(min-height:740px)]:gap-2">
                {SECTIONS.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ delay: 0.1 + i * 0.045, type: "spring", stiffness: 300, damping: 24 }}
                    style={{ marginLeft: `${[0, 18, 8, 24, 4, 16, 8, 0][i]}px` }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={(e) => onAnchorClick(e, id, () => setOpen(false))}
                      className={`group flex items-center gap-3 rounded-full py-1.5 pl-2.5 pr-5 text-[18px] font-black transition-colors ${
                        active === id ? "bg-white text-lilac-deep shadow-sm" : "text-ink active:bg-white/70"
                      }`}
                    >
                      <span className={`h-8 w-8 shrink-0 transition-transform group-active:scale-90 ${dots[i][1]}`} style={{ background: dots[i][0] }} aria-hidden />
                      {t.nav[id]}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-auto flex flex-col gap-2.5 pt-4"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.4 }}
              >
                <a
                  href={waLink(t.wa.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex h-12 items-center justify-center gap-2 bg-wa text-[16px] font-extrabold text-white shadow-[0_4px_0_#12A64E]"
                  style={{ borderRadius: "28px 28px 28px 10px" }}
                >
                  <IconWhatsApp className="h-5 w-5" /> {t.hero.whatsapp}
                </a>
                <a href={site.phoneHref} className="flex h-11 items-center justify-center bg-white text-[16px] font-extrabold text-ink shadow-[0_3px_0_#CFE1FF]" style={{ borderRadius: "10px 26px 26px 26px" }}>
                  {site.phone}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
