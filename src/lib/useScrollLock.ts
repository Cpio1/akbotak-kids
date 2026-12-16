import { useEffect } from "react";

/** Блокирует прокрутку страницы под меню или просмотром фото. Место полосы прокрутки сохраняется — страница не «прыгает». */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const bar = window.innerWidth - root.clientWidth;
    const { overflow } = root.style;
    const { paddingRight } = document.body.style;
    root.style.overflow = "hidden";
    if (bar > 0) document.body.style.paddingRight = `${bar}px`;
    return () => {
      root.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, [locked]);
}

/** Удерживает Tab внутри открытого окна. */
export function trapTab(e: KeyboardEvent, root: HTMLElement | null) {
  if (e.key !== "Tab" || !root) return;
  const items = [...root.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")];
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  const inside = root.contains(document.activeElement);
  if (e.shiftKey ? document.activeElement === first || !inside : document.activeElement === last || !inside) {
    e.preventDefault();
    (e.shiftKey ? last : first).focus();
  }
}
