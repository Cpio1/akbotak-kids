"use client";

import { useLang } from "@/i18n/LangProvider";
import { SECTIONS, site } from "@/lib/site";
import { onAnchorClick } from "@/lib/scroll";
import { waLink } from "@/lib/wa";
import { LogoMark } from "./Logo";
import { IconArrow, IconInstagram, IconPhone, IconWhatsApp, Planet, Sparkle } from "./decor/Art";

export function Footer() {
  const { t, lang } = useLang();
  return (
    <footer className="relative isolate overflow-x-clip bg-ink text-white">
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute inset-x-0 -top-px h-6 w-full sm:h-9" aria-hidden>
        <path d="M0 0h1440v8c-200 32-400 32-600 10S360-4 180 14 40 26 0 18Z" fill="#FFFFFF" />
      </svg>
      <div className="stars-bg pointer-events-none absolute inset-0 -z-10 opacity-50" aria-hidden />
      <Planet tone="lilac" ring className="pointer-events-none absolute right-[4%] top-10 -z-10 w-14 animate-float-slow opacity-80" />

      <div className="container-x flex flex-col gap-6 pb-6 pt-12 sm:pb-8 sm:pr-24 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <LogoMark className="h-11 w-11" />
          <div>
            <p className="text-[18px] font-black">{site.brand}</p>
            <p className="text-[13px] font-semibold text-white/70">{site.name[lang]}</p>
          </div>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
            {SECTIONS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} onClick={(e) => onAnchorClick(e, id)} className="text-[14px] font-bold text-white/80 transition-colors hover:text-sun">
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={site.phoneHref} aria-label={site.phone} className="blob-a grid h-10 w-10 place-items-center bg-white/10 transition-colors hover:bg-sky hover:text-ink">
            <IconPhone className="h-5 w-5" />
          </a>
          <a href={waLink(t.wa.message)} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="blob-b grid h-10 w-10 place-items-center bg-white/10 transition-colors hover:bg-wa">
            <IconWhatsApp className="h-5 w-5" />
          </a>
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="blob-c grid h-10 w-10 place-items-center bg-white/10 transition-colors hover:bg-lilac">
            <IconInstagram className="h-5 w-5" />
          </a>
        </div>
      </div>
      <div className="container-x flex flex-col items-start gap-2 border-t border-white/10 py-4 pb-24 text-[13px] font-semibold text-white/60 sm:flex-row sm:items-center sm:justify-between sm:pb-4 sm:pr-24">
        <p className="flex items-center gap-1.5">
          <Sparkle className="h-3.5 w-3.5" color="#FFDB65" />© {new Date().getFullYear()} {site.name[lang]}. {t.footer.rights}.
        </p>
        <a href="#home" onClick={(e) => onAnchorClick(e, "home")} className="inline-flex items-center gap-1.5 font-extrabold text-white/80 hover:text-sun">
          {t.footer.toTop} <IconArrow dir="up" className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
