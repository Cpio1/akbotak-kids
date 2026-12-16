"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/i18n/LangProvider";
import { asset, srcSet, type Photo } from "@/lib/media";
import { captionOf } from "@/lib/photos";
import { trapTab, useScrollLock } from "@/lib/useScrollLock";
import { IconArrow } from "../decor/Art";

const noop = () => () => {};

/** Полноэкранный просмотр: стрелки, клавиатура (← → Esc), свайпы на телефоне. Пропорции фото сохраняются (contain). */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
  alt,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
  alt?: string;
}) {
  const { t, lang } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const multiTouch = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const count = photos.length;
  const mounted = useSyncExternalStore(noop, () => true, () => false);

  const go = useCallback(
    (step: number) => {
      if (index === null) return;
      onIndex((index + step + count) % count);
    },
    [index, count, onIndex],
  );

  useScrollLock(open);

  // Фокус переходит на «закрыть», а после закрытия возвращается к фото, с которого начали
  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => openerRef.current?.focus?.({ preventScroll: true });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && count > 1) go(1);
      if (e.key === "ArrowLeft" && count > 1) go(-1);
      trapTab(e, rootRef.current);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, go, onClose, count]);

  // Соседние кадры загружаются заранее — листание без ожидания
  useEffect(() => {
    if (index === null || count < 2) return;
    for (const step of [1, -1]) {
      const next = photos[(index + step + count) % count];
      const img = new Image();
      img.sizes = "100vw";
      img.srcset = srcSet(next);
    }
  }, [index, photos, count]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (multiTouch.current) return; // масштабирование двумя пальцами — не листаем
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  if (!mounted) return null;
  const photo = index !== null ? photos[index] : null;
  const caption = photo ? (alt ?? captionOf(photo)?.[lang] ?? "") : "";

  return createPortal(
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          key="lightbox"
          ref={rootRef}
          role="dialog"
          aria-modal="true"
          aria-label={caption || t.gallery.photo}
          onTouchStart={(e) => (multiTouch.current = e.touches.length > 1)}
          className="stars-bg fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#1E2550]/95 px-3 py-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.gallery.close}
            className="blob-b absolute right-3 z-10 grid h-12 w-12 place-items-center bg-sun text-ink shadow-[0_4px_0_#C98F00] transition-transform hover:rotate-90"
            style={{ top: "max(12px, env(safe-area-inset-top))" }}
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>

          <div className="relative flex min-h-0 w-full max-w-[1200px] flex-1 items-center justify-center" onClick={(e) => e.target === e.currentTarget && onClose()}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.img
                key={photo.src}
                srcSet={srcSet(photo)}
                sizes="100vw"
                src={asset(photo.src)}
                alt={caption || `${t.gallery.photo} ${index + 1}`}
                width={photo.width}
                height={photo.height}
                className="touch-[pan-y_pinch-zoom] select-none rounded-[22px_34px_24px_38px]"
                style={{
                  aspectRatio: `${photo.width} / ${photo.height}`,
                  width: `min(100%, calc((100svh - 168px) * ${(photo.width / photo.height).toFixed(4)}))`,
                  height: "auto",
                }}
                draggable={false}
                drag={count > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 260, damping: 26 }}
              />
            </AnimatePresence>
          </div>

          {caption && <p className="mt-3 max-w-full px-2 text-center text-[15px] font-extrabold leading-tight text-white">{caption}</p>}

          {count > 1 && (
            <div className="mt-3 flex items-center gap-4 text-white" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
              <button type="button" onClick={() => go(-1)} aria-label={t.gallery.prev} className="blob-a grid h-12 w-12 place-items-center bg-coral text-white shadow-[0_3px_0_#E2603F] transition-transform hover:-translate-x-0.5">
                <IconArrow dir="left" className="h-5 w-5" />
              </button>
              <span className="min-w-[64px] text-center font-black" aria-live="polite">
                {index + 1} {t.gallery.of} {count}
              </span>
              <button type="button" onClick={() => go(1)} aria-label={t.gallery.next} className="blob-c grid h-12 w-12 place-items-center bg-sky text-white shadow-[0_3px_0_#3D73D6] transition-transform hover:translate-x-0.5">
                <IconArrow className="h-5 w-5" />
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
