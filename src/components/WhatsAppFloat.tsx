"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { waLink } from "@/lib/wa";
import { IconWhatsApp } from "./decor/Art";

/** Плавающая кнопка WhatsApp — «планета» со спутником на орбите. Небольшая, в углу, не закрывает контент. */
export function WhatsAppFloat() {
  const { t } = useLang();
  return (
    <motion.a
      href={waLink(t.wa.message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.wa.float}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: "spring", stiffness: 260, damping: 14 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      className="group fixed z-30 grid h-12 w-12 place-items-center sm:h-15 sm:w-15"
      style={{ right: "max(14px, env(safe-area-inset-right))", bottom: "max(14px, env(safe-area-inset-bottom))" }}
    >
      {/* орбита со спутником */}
      <span className="absolute -inset-2 animate-[spin_7s_linear_infinite] rounded-full border-2 border-dashed border-wa/45" aria-hidden>
        <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-sun shadow" />
      </span>
      <span className="absolute inset-0 animate-ping rounded-full bg-wa/30 [animation-duration:2.6s]" aria-hidden />
      <span className="relative grid h-full w-full place-items-center rounded-full bg-wa text-white shadow-[0_6px_0_#12A64E,0_14px_24px_-8px_rgba(18,166,78,0.6)]">
        <IconWhatsApp className="h-6 w-6 sm:h-7 sm:w-7 transition-transform duration-500 group-hover:rotate-[-14deg]" />
        <span className="absolute left-[22%] top-[16%] h-2 w-3.5 -rotate-[30deg] rounded-full bg-white/40" aria-hidden />
      </span>
      <span className="pointer-events-none absolute right-[calc(100%+14px)] hidden whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-[13px] font-extrabold text-ink opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100 lg:block">
        {t.wa.float}
      </span>
    </motion.a>
  );
}
