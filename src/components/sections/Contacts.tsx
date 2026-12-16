"use client";

import { useLang } from "@/i18n/LangProvider";
import { isUrl, site } from "@/lib/site";
import { waLink } from "@/lib/wa";
import { Cloud, IconArrow, IconClock, IconInstagram, IconPhone, IconPin, IconWhatsApp, Planet, Rocket } from "../decor/Art";
import { Balloon, Edge, Flower, Leaf } from "../decor/Shapes";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

/** Карта 2GIS: iframe появляется, как только в site.ts указана ссылка виджета (map2gisEmbed). */
function MapBox() {
  const { t, lang } = useLang();
  const embed = isUrl(site.map2gisEmbed) ? site.map2gisEmbed : "";
  const link = isUrl(site.map2gis) ? site.map2gis : "";
  const shape = "34% 22% 30% 18% / 30% 38% 26% 40%";

  return (
    <div className="relative">
      <div className="absolute inset-0 translate-x-2 translate-y-2.5 rotate-[1.5deg] bg-sun" style={{ borderRadius: shape }} aria-hidden />
      <Balloon className="absolute -top-5 right-[12%] z-10 w-7 animate-float-slow sm:-top-8 sm:w-9" color="#B6A0ED" />
      <Flower className="absolute -bottom-4 left-[8%] z-10 w-9 animate-float sm:w-11" />
      <div className="relative h-[260px] overflow-hidden border-4 border-white bg-[#EAF1FF] shadow-[0_20px_40px_-24px_rgba(38,47,94,0.6)] sm:h-[340px] lg:h-[min(380px,50svh)]" style={{ borderRadius: shape }}>
        {embed ? (
          <iframe src={embed} title={`${t.contacts.map}: ${site.address[lang]}`} className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        ) : (
          // Иллюстрация-заглушка: без случайной точки на карте
          <div className="relative h-full w-full" role="img" aria-label={`${t.contacts.mapSoon}. ${site.address[lang]}`}>
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
              <rect width="400" height="300" fill="#EAF1FF" />
              <path d="M-20 90C80 70 140 130 230 110S360 60 420 80" stroke="#fff" strokeWidth="22" fill="none" />
              <path d="M-20 220C90 200 160 250 260 220S380 190 420 200" stroke="#fff" strokeWidth="18" fill="none" />
              <path d="M120 -10C110 80 150 180 130 310M290 -10c10 100-30 200 0 320" stroke="#fff" strokeWidth="16" fill="none" />
              <ellipse cx="60" cy="160" rx="34" ry="22" fill="#D8F0D8" />
              <ellipse cx="340" cy="150" rx="40" ry="26" fill="#D8F0D8" />
              <ellipse cx="210" cy="40" rx="30" ry="16" fill="#CFE1FF" />
              <path d="M-20 90C80 70 140 130 230 110S360 60 420 80" stroke="#CFE1FF" strokeWidth="2" strokeDasharray="8 10" fill="none" />
            </svg>
            <div className="absolute inset-0 grid place-items-center px-6 text-center">
              <div>
                <span className="mx-auto grid h-14 w-14 place-items-center bg-coral text-white shadow-[0_6px_0_#E2603F] animate-bob" style={{ borderRadius: "50% 50% 50% 8px", rotate: "-45deg" }}>
                  <span style={{ rotate: "45deg" }}>
                    <IconPin className="h-7 w-7" />
                  </span>
                </span>
                <p className="mt-4 inline-block rounded-full bg-white px-4 py-1.5 text-[16px] font-black text-ink shadow-sm">{site.address[lang]}</p>
                <p className="mt-2 text-[13px] font-bold text-ink-soft">{t.contacts.mapSoon}</p>
              </div>
            </div>
            <Cloud className="absolute left-[6%] top-[8%] w-20 animate-float-slow" />
            <Rocket className="absolute bottom-[10%] right-[8%] w-8 rotate-[30deg] animate-float" />
          </div>
        )}
      </div>
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="pebble absolute -bottom-4 left-1/2 inline-flex h-11 -translate-x-1/2 items-center gap-2 whitespace-nowrap bg-[#2FB24C] px-5 text-[15px] font-extrabold text-white shadow-[0_4px_0_#1F8A37]"
        >
          {t.contacts.mapOpen} <IconArrow className="h-4 w-4" />
        </a>
      )}
    </div>
  );
}

export function Contacts() {
  const { t, lang } = useLang();
  const rows = [
    { icon: <IconPin className="h-5 w-5" />, bg: "#FF997D", label: t.contacts.address, value: site.address[lang], href: isUrl(site.map2gis) ? site.map2gis : undefined },
    { icon: <IconPhone className="h-5 w-5" />, bg: "#8EBBFF", label: t.contacts.phone, value: site.phone, href: site.phoneHref },
    { icon: <IconWhatsApp className="h-5 w-5" />, bg: "#25D366", label: t.contacts.whatsapp, value: site.phone, href: waLink(t.wa.message), ext: true },
    { icon: <IconInstagram className="h-5 w-5" />, bg: "#B6A0ED", label: t.contacts.instagram, value: site.instagramHandle, href: site.instagram, ext: true },
    { icon: <IconClock className="h-5 w-5" />, bg: "#FFDB65", label: t.contacts.hours, value: site.hours },
  ];

  return (
    <section id="contacts" aria-labelledby="contacts-title" className="relative isolate overflow-clip bg-gradient-to-b from-white to-[#E9F2FF] py-[var(--pad-y)] pb-[calc(var(--pad-y)+16px)]">
      <Edge kind="clouds" color="#EFE9FC" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Planet tone="sky" ring className="absolute -right-3 top-[10%] w-14 animate-float-slow" />
        <Cloud className="absolute left-[43%] top-[12%] hidden w-20 lg:block" color="#E6EFFF" />
        {/* холмы-лужайка перед подвалом */}
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24">
          <path d="M0 80C220 10 420 40 640 80s460 50 800-30v110H0Z" fill="#D3EEDD" />
          <path d="M0 130c260-50 480-30 720-4s480 10 720-30v64H0Z" fill="#BFE6CE" />
        </svg>
        <Leaf className="absolute bottom-6 left-[47%] hidden w-6 lg:block" />
      </div>
      <div className="container-x grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <Reveal>
          <SectionHead id="contacts" kicker={t.contacts.kicker} title={t.contacts.title} lead={t.contacts.lead} tone="sky" />
          <ul className="mt-5 flex flex-col gap-2">
            {rows.map((r, i) => {
              const inner = (
                <>
                  <span className={`grid h-11 w-11 shrink-0 place-items-center text-ink transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-110 ${["shape-drop-sm", "shape-puff", "shape-bloom", "shape-clover", "shape-ripple"][i]}`} style={{ background: r.bg }}>
                    {r.icon}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-bold text-ink-soft">{r.label}</span>
                    <span className="block break-words text-[16px] font-black text-ink">{r.value}</span>
                  </span>
                  {r.href && <IconArrow className="ml-auto h-4 w-4 shrink-0 text-ink-soft transition-transform group-hover:translate-x-1" />}
                </>
              );
              const cls = `group flex items-center gap-3 py-2 pl-2 pr-4 transition-colors ${i % 2 ? "sm:ml-6" : ""}`;
              const style = { borderRadius: ["30px 30px 30px 10px", "30px 14px 30px 30px", "14px 30px 30px 30px", "30px 30px 14px 30px", "30px 12px 30px 20px"][i] };
              return (
                <li key={r.label}>
                  {r.href ? (
                    <a href={r.href} {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} bg-white shadow-[0_6px_16px_-12px_rgba(38,47,94,0.5)] hover:bg-sky-mist`} style={style}>
                      {inner}
                    </a>
                  ) : (
                    <div className={`${cls} bg-sun-mist`} style={style}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>
        <Reveal delay={0.1}>
          <MapBox />
        </Reveal>
      </div>
    </section>
  );
}
