"use client";

import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import { asset, galleryPhotos, type Photo } from "@/lib/media";
import { site } from "@/lib/site";
import { IconExpand, IconInstagram, Planet, Sparkle, Star } from "../decor/Art";
import { Lightbox } from "../ui/Lightbox";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

/** Сколько фото видно сразу (остальные — в полноэкранном просмотре) */
const DESKTOP_MAX = 8;
const MOBILE_MAX = 6;
const radii = ["22px 34px 22px 30px", "34px 22px 30px 22px", "26px 26px 38px 22px", "22px 38px 26px 26px"];

function Thumb({ photo, i, onOpen, more, label }: { photo: Photo; i: number; onOpen: () => void; more: number; label: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`${label} ${i + 1}`}
      className="group relative block w-full overflow-hidden bg-lilac-mist shadow-[0_10px_24px_-16px_rgba(38,47,94,0.6)]"
      style={{ borderRadius: radii[i % radii.length], aspectRatio: `${photo.width} / ${photo.height}` }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(photo.src)}
        alt=""
        width={photo.width}
        height={photo.height}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      {more > 0 ? (
        <span className="absolute inset-0 grid place-items-center bg-lilac-deep/60 text-[22px] font-black text-white">+{more}</span>
      ) : (
        <span className="absolute right-2 top-2 grid h-8 w-8 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          <IconExpand className="h-4 w-4" />
        </span>
      )}
    </button>
  );
}

function EmptyGallery() {
  const { t } = useLang();
  const frames = [
    { c: "bg-sky-soft", r: "58% 42% 50% 50% / 46% 54% 46% 54%", rot: "-rotate-6", s: "w-24 sm:w-32" },
    { c: "bg-sun-soft", r: "44% 56% 40% 60% / 56% 44% 56% 44%", rot: "rotate-3 -translate-y-3", s: "w-28 sm:w-40" },
    { c: "bg-coral-soft", r: "52% 48% 60% 40% / 42% 58% 42% 58%", rot: "rotate-6", s: "w-24 sm:w-32" },
  ];
  return (
    <Reveal className="mt-8 flex flex-col items-center text-center">
      <div className="flex items-end justify-center -space-x-4" aria-hidden>
        {frames.map((f, i) => (
          <span key={i} className={`grid aspect-square place-items-center border-4 border-white shadow-[0_12px_28px_-16px_rgba(38,47,94,0.5)] ${f.c} ${f.rot} ${f.s}`} style={{ borderRadius: f.r }}>
            <svg viewBox="0 0 24 24" className="h-1/3 w-1/3 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
              <path d="M4 8.5c0-1 .8-1.8 1.8-1.8h2l1.4-2h5.6l1.4 2h2c1 0 1.8.8 1.8 1.8V17c0 1-.8 1.8-1.8 1.8H5.8C4.8 18.8 4 18 4 17Z" fill="currentColor" fillOpacity=".35" />
              <circle cx="12" cy="12.5" r="3.4" />
            </svg>
          </span>
        ))}
      </div>
      <p className="mt-6 text-[18px] font-black text-ink">{t.gallery.emptyTitle}</p>
      <p className="mt-1.5 max-w-md text-[15px] font-semibold text-ink-soft">{t.gallery.emptyText}</p>
      <a
        href={site.instagram}
        target="_blank"
        rel="noopener noreferrer"
        className="pebble mt-4 inline-flex h-11 items-center gap-2 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5 text-[15px] font-extrabold text-white shadow-[0_4px_0_#8134AF] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
      >
        <IconInstagram className="h-5 w-5" />
        {site.instagramHandle}
      </a>
    </Reveal>
  );
}

export function Gallery() {
  const { t } = useLang();
  const [index, setIndex] = useState<number | null>(null);
  const photos = galleryPhotos;
  const total = photos.length;

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-x-clip bg-gradient-to-b from-white to-lilac-mist py-[var(--pad-y)]">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <Planet tone="coral" className="absolute right-[3%] top-[6%] w-12 animate-float" />
        <Star className="absolute left-[6%] bottom-[12%] w-5 animate-twinkle" color="#8EBBFF" />
        <Sparkle className="absolute left-[30%] top-[10%] w-4 animate-twinkle" color="#B6A0ED" />
      </div>

      <div className="container-x">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead id="gallery" kicker={t.gallery.kicker} title={t.gallery.title} lead={t.gallery.lead} tone="lilac" />
          {total > 0 && (
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="pebble-2 inline-flex h-10 items-center gap-2 bg-white px-4 text-[14px] font-extrabold text-ink shadow-sm hover:text-lilac-deep">
              <IconInstagram className="h-4.5 w-4.5" /> {site.instagramHandle}
            </a>
          )}
        </div>

        {total === 0 ? (
          <EmptyGallery />
        ) : (
          <>
            {/* Телефон: две колонки, естественные пропорции */}
            <ul className="mt-6 columns-2 gap-2.5 sm:hidden">
              {photos.slice(0, MOBILE_MAX).map((p, i) => (
                <li key={p.src} className="mb-2.5 break-inside-avoid">
                  <Thumb photo={p} i={i} onOpen={() => setIndex(i)} more={i === MOBILE_MAX - 1 && total > MOBILE_MAX ? total - MOBILE_MAX : 0} label={t.gallery.open} />
                </li>
              ))}
            </ul>
            {/* Планшет и компьютер: выровненные ряды — каждое фото сохраняет свои пропорции */}
            <ul className="mt-6 hidden flex-wrap gap-3 sm:flex" style={{ ["--row" as string]: "clamp(120px, 22svh, 220px)" }}>
              {photos.slice(0, DESKTOP_MAX).map((p, i) => {
                const ratio = p.width / p.height;
                return (
                  <li key={p.src} style={{ flexGrow: ratio, flexBasis: `calc(var(--row) * ${ratio.toFixed(4)})`, maxWidth: `calc(var(--row) * ${(ratio * 1.6).toFixed(4)})` }}>
                    <Thumb photo={p} i={i} onOpen={() => setIndex(i)} more={i === DESKTOP_MAX - 1 && total > DESKTOP_MAX ? total - DESKTOP_MAX : 0} label={t.gallery.open} />
                  </li>
                );
              })}
              <li aria-hidden className="grow-[10]" />
            </ul>
          </>
        )}
      </div>
      <Lightbox photos={photos} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}
