"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import type { Photo } from "@/lib/media";
import { frameOf, orderedGallery } from "@/lib/photos";
import { site } from "@/lib/site";
import { IconArrow, IconInstagram, Planet, Sparkle } from "../decor/Art";
import { Butterfly, Edge, Flower } from "../decor/Shapes";
import { Lightbox } from "../ui/Lightbox";
import { PhotoFrame } from "../ui/PhotoFrame";
import { Reveal } from "../ui/Reveal";
import { SectionHead } from "../ui/SectionHead";

type Item = { photo: Photo; i: number };
const ratio = (p: Photo) => p.width / p.height;
const all: Item[] = orderedGallery.map((photo, i) => ({ photo, i }));

/** Ряды примерно одинаковой ширины (сумма пропорций ≈ ROW), по два ряда на «страницу» — так галерея умещается в экран ноутбука. */
const ROW = 4.3;
const rows = all.reduce<Item[][]>((acc, item) => {
  const last = acc[acc.length - 1];
  if (last && last.reduce((s, x) => s + ratio(x.photo), 0) < ROW) last.push(item);
  else acc.push([item]);
  return acc;
}, []);
const pages = Array.from({ length: Math.ceil(rows.length / 2) }, (_, i) => rows.slice(i * 2, i * 2 + 2));

/** Телефон: первое фото во всю ширину, остальные — в две колонки; при раскрытии уже показанные фото не переставляются. */
const MOBILE_FIRST = 7;
function columns(items: Item[]) {
  const cols: [Item[], Item[]] = [[], []];
  const h = [0, 0.25];
  for (const it of items) {
    const c = h[0] <= h[1] ? 0 : 1;
    cols[c].push(it);
    h[c] += 1 / ratio(it.photo) + 0.06;
  }
  return cols;
}

const accents = ["#FFDB65", "#8EBBFF", "#FF997D", "#B6A0ED"];
const tilt = ["-rotate-1", "", "rotate-1", ""];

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
        className="mt-4 inline-flex h-11 items-center gap-2 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] px-5 text-[15px] font-extrabold text-white shadow-[0_4px_0_#8134AF] transition-transform hover:-translate-y-0.5 active:translate-y-0.5"
        style={{ borderRadius: "24px 8px 24px 24px" }}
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
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const total = all.length;
  const shown = expanded ? all : all.slice(0, MOBILE_FIRST);
  const current = pages[page] ?? [];

  const frame = ({ photo, i }: Item, sizes: string) => (
    <PhotoFrame photo={photo} shape={frameOf(photo, i)} accent={accents[i % 4]} sizes={sizes} onOpen={() => setIndex(i)} className={tilt[i % 4]} />
  );

  return (
    <section id="gallery" aria-labelledby="gallery-title" className="relative isolate overflow-clip bg-gradient-to-b from-white to-[#FBF9FF] py-[var(--pad-y)]">
      <Edge kind="petals" color="#FFE6DD" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <span className="absolute -left-16 top-[22%] h-56 w-56 bg-lilac-mist shape-bloom" />
        <span className="absolute -right-14 bottom-[6%] h-52 w-52 bg-sun-mist shape-clover" />
        <Planet tone="coral" className="absolute right-[2%] top-[9%] hidden w-11 animate-float sm:block" />
        <Butterfly className="absolute left-[38%] top-[8%] hidden w-9 animate-wiggle sm:block" />
        <Sparkle className="absolute bottom-[4%] left-[22%] w-4 animate-twinkle" color="#8EBBFF" />
      </div>

      <div className="container-x">
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHead id="gallery" kicker={t.gallery.kicker} title={t.gallery.title} lead={t.gallery.lead} tone="lilac" />
          {total > 0 && (
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex h-11 items-center gap-2 bg-white px-4 text-[14px] font-extrabold text-ink shadow-[0_3px_0_#DDD2F8] transition-colors hover:text-lilac-deep sm:mr-14" style={{ borderRadius: "22px 22px 6px 22px" }}>
              <IconInstagram className="h-4.5 w-4.5" /> {site.instagramHandle}
            </a>
          )}
        </div>

        {total === 0 ? (
          <EmptyGallery />
        ) : (
          <>
            {/* Телефон */}
            <div className="mt-6 sm:hidden">
              {frame(shown[0], "94vw")}
              <div className="mt-4 grid grid-cols-2 items-start gap-x-3">
                {columns(shown.slice(1)).map((col, c) => (
                  <ul key={c} className={`flex flex-col gap-4 ${c ? "pt-5" : ""}`}>
                    {col.map((it) => (
                      <li key={it.photo.src}>{frame(it, "46vw")}</li>
                    ))}
                  </ul>
                ))}
              </div>
              {total > MOBILE_FIRST && (
                <button
                  type="button"
                  onClick={() => setExpanded((v) => !v)}
                  aria-expanded={expanded}
                  className="mx-auto mt-6 flex h-12 items-center gap-2 bg-lilac-deep px-6 text-[15px] font-extrabold text-white shadow-[0_4px_0_#4E3A99] active:translate-y-0.5"
                  style={{ borderRadius: "26px 26px 26px 8px" }}
                >
                  <Flower className="h-5 w-5" />
                  {expanded ? t.gallery.less : `${t.gallery.all} (${total})`}
                </button>
              )}
            </div>

            {/* Планшет и компьютер: два ряда в естественных пропорциях, страницы листаются */}
            <div className="mt-6 hidden sm:block lg:mt-5" style={{ ["--row" as string]: "clamp(130px, calc((100svh - 400px) / 2), 250px)" }}>
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={page} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.2 }} className="flex flex-col items-center gap-4">
                    {current.map((row, r) => {
                      const sum = row.reduce((s, x) => s + ratio(x.photo), 0);
                      return (
                        <ul key={r} className="flex items-center gap-4" style={{ width: `min(100%, calc(var(--row) * ${sum.toFixed(3)} + ${(row.length - 1) * 16}px))` }}>
                          {row.map((it) => (
                            <li key={it.photo.src} className="min-w-0" style={{ flex: `${ratio(it.photo).toFixed(4)} 1 0%` }}>
                              {frame(it, `(min-width: 1024px) ${Math.round(250 * ratio(it.photo))}px, ${Math.round((ratio(it.photo) / sum) * 94)}vw`)}
                            </li>
                          ))}
                        </ul>
                      );
                    })}
                  </motion.div>
                </AnimatePresence>

              {pages.length > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button type="button" disabled={page === 0} onClick={() => setPage(page - 1)} aria-label={t.gallery.prevPage} className="grid h-11 w-11 place-items-center bg-coral text-ink transition-[transform,opacity] hover:-translate-x-0.5 disabled:opacity-35 shape-puff">
                    <IconArrow dir="left" className="h-5 w-5" />
                  </button>
                  <div className="flex gap-1">
                    {pages.map((_, i) => (
                      <button key={i} type="button" onClick={() => setPage(i)} aria-label={`${t.gallery.page} ${i + 1} ${t.gallery.of} ${pages.length}`} aria-current={i === page ? "true" : undefined} className="grid h-11 w-9 place-items-center">
                        <span className={`block transition-all duration-300 shape-bloom ${i === page ? "h-6 w-6 bg-lilac-deep" : "h-4 w-4 bg-lilac"}`} />
                      </button>
                    ))}
                  </div>
                  <button type="button" disabled={page === pages.length - 1} onClick={() => setPage(page + 1)} aria-label={t.gallery.nextPage} className="grid h-11 w-11 place-items-center bg-sky text-ink transition-[transform,opacity] hover:translate-x-0.5 disabled:opacity-35 shape-puff">
                    <IconArrow className="h-5 w-5" />
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </div>
      <Lightbox photos={orderedGallery} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </section>
  );
}
