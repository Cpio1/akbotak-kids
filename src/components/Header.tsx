"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { SECTIONS, site, type Lang, type SectionId } from "@/lib/site";
import { onAnchorClick } from "@/lib/scroll";
import { waLink } from "@/lib/wa";
import { LogoMark } from "./Logo";
import { IconWhatsApp, Planet, Sparkle, Star } from "./decor/Art";

const dots = ["#8EBBFF", "#B6A0ED", "#FFDB65", "#FF997D", "#8EBBFF", "#B6A0ED", "#FF997D"];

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
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Подсветка текущего раздела в меню
  useEffect(() => {
    const els = SECTIONS.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id as SectionId));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const hero = document.getElementById("home");
    const heroIo = new IntersectionObserver(([e]) => e.isIntersecting && setActive(null), { rootMargin: "-45% 0px -50% 0px" });
    if (hero) heroIo.observe(hero);
    return () => {
      io.disconnect();
      heroIo.disconnect();
    };
  }, []);

  // Мобильное меню: блокировка прокрутки и закрытие по Esc
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <>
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
            <ul className="flex items-center gap-0.5 xl:gap-1">
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => onAnchorClick(e, id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`relative block rounded-full px-2.5 py-2 text-[14px] font-extrabold transition-colors xl:px-3 xl:text-[15px] ${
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
            className="hidden h-10 items-center gap-1.5 rounded-full bg-wa pl-3 pr-4 text-[14px] font-extrabold text-white shadow-[0_3px_0_#12A64E] transition-transform hover:-translate-y-0.5 active:translate-y-0.5 xl:flex"
          >
            <IconWhatsApp className="h-5 w-5" />
            {t.header.write}
          </a>

          {/* Кнопка мобильного меню: три «орбиты» превращаются в крестик */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.header.close : t.header.menu}
            className="blob-b relative grid h-11 w-11 place-items-center bg-lilac text-white shadow-[0_3px_0_#6F55C6] transition-transform active:scale-90 lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span className={`absolute left-0 top-0 h-[3px] w-5 rounded-full bg-white transition-all duration-300 ${open ? "top-[7px] rotate-45" : ""}`} />
              <span className={`absolute left-0 top-[7px] h-[3px] rounded-full bg-sun transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
              <span className={`absolute left-0 top-[14px] h-[3px] w-5 rounded-full bg-white transition-all duration-300 ${open ? "top-[7px] -rotate-45" : ""}`} />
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
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
              <Planet tone="sun" ring className="absolute -right-6 bottom-24 w-28 animate-float-slow opacity-90" />
              <Planet tone="lilac" className="absolute -left-5 top-1/2 w-16 animate-float" />
              <Star className="absolute right-10 top-8 w-6 animate-twinkle" color="#FF997D" />
              <Sparkle className="absolute left-[42%] bottom-10 w-5 animate-twinkle" color="#8EBBFF" />
            </div>
            <nav aria-label="Mobile" className="relative mx-auto flex min-h-full max-w-md flex-col px-5 pb-8 pt-5">
              <ul className="flex flex-col gap-1.5">
                {SECTIONS.map((id, i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 28 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ delay: 0.1 + i * 0.045, type: "spring", stiffness: 300, damping: 24 }}
                    style={{ marginLeft: `${[0, 18, 8, 24, 4, 16, 0][i]}px` }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={(e) => onAnchorClick(e, id, () => setOpen(false))}
                      className={`group flex items-center gap-3 rounded-full py-2.5 pl-2.5 pr-5 text-[19px] font-black transition-colors ${
                        active === id ? "bg-white text-lilac-deep shadow-sm" : "text-ink active:bg-white/70"
                      }`}
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full transition-transform group-active:scale-90" style={{ background: dots[i] }}>
                        <span className="h-2.5 w-2.5 rounded-full bg-white/80" />
                      </span>
                      {t.nav[id]}
                    </a>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                className="mt-auto flex flex-col gap-2.5 pt-6"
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
                  className="pebble flex h-13 items-center justify-center gap-2 bg-wa text-[16px] font-extrabold text-white shadow-[0_4px_0_#12A64E]"
                >
                  <IconWhatsApp className="h-5 w-5" /> {t.hero.whatsapp}
                </a>
                <a href={site.phoneHref} className="pebble-2 flex h-12 items-center justify-center bg-white text-[16px] font-extrabold text-ink shadow-[0_3px_0_#CFE1FF]">
                  {site.phone}
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

