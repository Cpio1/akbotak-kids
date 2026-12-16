"use client";

import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LangProvider";
import type { Video } from "@/lib/media";
import { asset } from "@/lib/media";

/**
 * Видео main-page2. Автозапуск браузеры разрешают только без звука —
 * видео стартует беззвучно (muted + playsInline для iPhone),
 * а звук включается кнопкой: нажатие пользователя снимает ограничение на компьютере и телефоне.
 */
export function HeroVideo({ video, className, maskClass }: { video: Video; className?: string; maskClass?: string }) {
  const { t } = useLang();
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.pause();
      // eslint-disable-next-line react-hooks/set-state-in-effect -- синхронизация с видео-элементом
      setPaused(true);
      return;
    }
    v.play().catch(() => setPaused(true));
  }, []);

  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    if (!next) v.volume = 1;
    setMuted(next);
    if (!next && v.paused) v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <div className={`relative ${className ?? ""}`}>
      <div className={`h-full w-full overflow-hidden bg-lilac-soft ${maskClass ?? ""}`}>
        <video
          ref={ref}
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={t.hero.videoLabel}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        >
          <source src={asset(video.src)} type={video.type} />
        </video>
      </div>
      {/* Кнопки вне маски — их не обрезает */}
      <div className="absolute -bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={paused ? t.hero.play : t.hero.pause}
          className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink shadow-[0_3px_0_#B6A0ED] transition-transform hover:scale-110 active:scale-95"
        >
          {paused ? (
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden><path d="M8 5.5v13c0 .8.9 1.3 1.6.8l10-6.5c.6-.4.6-1.2 0-1.6l-10-6.5C8.9 4.2 8 4.7 8 5.5Z" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden><rect x="6" y="5" width="4.2" height="14" rx="1.6" /><rect x="13.8" y="5" width="4.2" height="14" rx="1.6" /></svg>
          )}
        </button>
        <button
          type="button"
          onClick={toggleSound}
          aria-label={muted ? t.hero.soundOn : t.hero.soundOff}
          aria-pressed={!muted}
          className={`flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-extrabold transition-transform hover:scale-105 active:scale-95 ${muted ? "bg-coral text-white shadow-[0_3px_0_#E2603F]" : "bg-sun text-ink shadow-[0_3px_0_#C98F00]"}`}
        >
          <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5Z" fill="currentColor" />
            {muted ? <path d="m16 9.5 5 5m0-5-5 5" /> : <path d="M16 9a4.5 4.5 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11" />}
          </svg>
          <span className="whitespace-nowrap">{muted ? t.hero.soundOn : t.hero.soundOff}</span>
        </button>
      </div>
    </div>
  );
}
