"use client";

import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useLang } from "@/i18n/LangProvider";
import { asset, type Photo } from "@/lib/media";
import { IconArrow } from "../decor/Art";

const noop = () => () => {};

/** Полноэкранный просмотр: стрелки, клавиатура (← → Esc), свайпы на телефоне. Пропорции фото сохраняются (contain). */
export function Lightbox({
  photos,
  index,
  onClose,
  onIndex,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const { t } = useLang();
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

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  if (!mounted) return null;
  const photo = index !== null ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {photo && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${t.gallery.photo} ${index + 1} ${t.gallery.of} ${count}`}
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
                src={asset(photo.src)}
                alt={`${t.gallery.photo} ${index + 1}`}
                width={photo.width}
                height={photo.height}
                className="max-h-[calc(100svh-130px)] max-w-full touch-pan-y select-none rounded-[26px] object-contain"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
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
