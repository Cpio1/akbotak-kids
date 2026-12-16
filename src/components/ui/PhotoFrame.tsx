"use client";

import { useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import type { Photo as PhotoT } from "@/lib/media";
import { captionOf } from "@/lib/photos";
import { IconExpand } from "../decor/Art";
import { Lightbox } from "./Lightbox";
import { Photo } from "./Photo";

type FrameProps = {
  photo: PhotoT;
  /** Класс формы из shapes.css */
  shape: string;
  sizes: string;
  /** Цвет «тени-наклейки», выглядывающей из-под рамки */
  accent?: string;
  alt?: string;
  priority?: boolean;
  className?: string;
  onOpen: () => void;
};

/** Фото в фигурной рамке: белый контур и цветная подложка повторяют форму. Нажатие — просмотр на весь экран. */
export function PhotoFrame({ photo, shape, sizes, accent, alt, priority, className, onOpen }: FrameProps) {
  const { t, lang } = useLang();
  const label = alt ?? captionOf(photo)?.[lang] ?? t.gallery.photo;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.currentTarget.focus({ preventScroll: true }); // Safari не ставит фокус на кнопку сам
        onOpen();
      }}
      aria-label={`${t.gallery.open}: ${label}`}
      className={`group shape-shadow relative block w-full transition-transform duration-300 hover:-translate-y-1 ${className ?? ""}`}
    >
      {accent && <span className={`absolute inset-0 translate-x-[7px] translate-y-[8px] ${shape}`} style={{ background: accent }} aria-hidden />}
      <span className={`relative block bg-white p-[4px] sm:p-[5px] ${shape}`}>
        <span className={`block overflow-hidden bg-lilac-mist ${shape}`} style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
          <Photo photo={photo} alt={label} sizes={sizes} priority={priority} />
        </span>
      </span>
      <span className="absolute right-[7%] top-[8%] grid h-8 w-8 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100" aria-hidden>
        <IconExpand className="h-4 w-4" />
      </span>
    </button>
  );
}

/** Отдельное фото раздела со своим полноэкранным просмотром */
export function ZoomPhoto(props: Omit<FrameProps, "onOpen">) {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <>
      <PhotoFrame {...props} onOpen={() => setIndex(0)} />
      <Lightbox photos={[props.photo]} index={index} onClose={() => setIndex(null)} onIndex={setIndex} alt={props.alt} />
    </>
  );
}
