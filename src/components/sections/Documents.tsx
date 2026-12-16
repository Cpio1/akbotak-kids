"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LangProvider";
import { asset, documentFiles } from "@/lib/media";
import { isUrl, site, type DocLinkKind } from "@/lib/site";
import { FileDoc, Folder, IconArrow } from "../decor/Art";
import { Edge, Flower, Moon } from "../decor/Shapes";
import { SectionHead } from "../ui/SectionHead";

const kindTone: Record<DocLinkKind, "sky" | "lilac" | "coral"> = { gdrive: "sky", mailru: "lilac", pdf: "coral" };
const shapes = ["32px 46px 30px 50px / 44px 30px 50px 32px", "48px 30px 46px 32px / 30px 48px 32px 46px", "30px 50px 34px 44px / 50px 32px 44px 30px"];

const fmtSize = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
const ext = (name: string) => (name.split(".").pop() ?? "").toUpperCase().slice(0, 4);

export function Documents() {
  const { t, lang } = useLang();
  const links = site.documents.filter((d) => isUrl(d.url));
  const items = [
    ...links.map((d) => ({ key: d.url, title: d.title[lang], href: d.url, kind: d.kind, meta: t.documents.kinds[d.kind], download: false, label: "PDF" })),
    ...documentFiles.map((f) => ({
      key: f.src,
      title: f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "),
      href: asset(f.src),
      kind: "pdf" as DocLinkKind,
      meta: `${ext(f.name)} · ${fmtSize(f.size)}`,
      download: true,
      label: ext(f.name),
    })),
  ];
  const empty = items.length === 0;

  return (
    <section id="documents" aria-labelledby="documents-title" className="relative isolate overflow-clip bg-lilac-mist py-[var(--pad-y)]">
      <Edge kind="scallop" color="#FBF9FF" />
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
        <span className="absolute -bottom-12 -left-10 h-40 w-40 bg-lilac-soft shape-ripple" />
        <span className="absolute -right-10 top-[18%] h-32 w-32 bg-coral-mist shape-starfish" />
        <Moon className="absolute left-[34%] top-[20%] hidden w-10 animate-float-slow lg:block" color="#FFDB65" />
      </div>
      <div className="container-x grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10">
        <SectionHead id="documents" kicker={t.documents.kicker} title={t.documents.title} lead={t.documents.lead} tone="coral" />

        {empty ? (
          // Ссылок ещё нет: показываем аккуратные «папки» без кнопок и фиктивных документов
          <div className="relative">
            {/* папки сушатся на верёвке, как детские рисунки */}
            <svg viewBox="0 0 600 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-12 w-full" aria-hidden>
              <path d="M0 10C150 54 450 54 600 10" fill="none" stroke="#8C72DA" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <ul className="relative grid grid-cols-3 gap-2 pt-5 sm:gap-5">
              {(["gdrive", "mailru", "pdf"] as const).map((k, i) => (
                <li key={k} className={`relative flex flex-col items-center px-2 pb-4 pt-7 text-center ${["mt-1 -rotate-2", "mt-4", "mt-1 rotate-2"][i]}`}>
                  <span className="absolute inset-x-0 bottom-0 top-3 -z-10 bg-white/85" style={{ borderRadius: ["26px 40px 30px 46px / 36px 28px 44px 30px", "50% 50% 34px 34px / 34% 34% 26px 26px", "44px 24px 48px 28px / 28px 42px 30px 40px"][i] }} aria-hidden />
                  {/* прищепка */}
                  <span className="absolute top-0 h-7 w-2.5 rounded-full shadow-sm" style={{ background: ["#FF997D", "#FFDB65", "#8EBBFF"][i] }} aria-hidden />
                  <div className="relative flex h-[68px] w-full max-w-[100px] items-center justify-center sm:h-[84px]">
                    {k === "pdf" ? <FileDoc className="h-full" /> : <Folder tone={kindTone[k]} className="w-[86%]" />}
                    <span className="absolute -right-1 -top-1 bg-sun px-2 py-0.5 text-[11px] font-black text-ink shadow-sm" style={{ borderRadius: "12px 12px 12px 3px" }}>{t.documents.soon}</span>
                  </div>
                  <span className="mt-2 text-[12px] font-extrabold leading-tight text-ink sm:text-[14px]">{t.documents.kinds[k]}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 flex items-center justify-center gap-2 text-center text-[14px] font-bold text-ink-soft">
              <Flower className="h-5 w-5 shrink-0" />
              {t.documents.empty}
            </p>
          </div>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {items.map((d, i) => (
              <motion.li key={d.key} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <a
                  href={d.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...(d.download ? { download: "" } : {})}
                  className="group flex items-center gap-3 bg-white p-3 pr-4 shadow-[0_10px_24px_-18px_rgba(38,47,94,0.6)] transition-transform hover:-translate-y-0.5"
                  style={{ borderRadius: shapes[i % shapes.length] }}
                >
                  {d.kind === "pdf" ? (
                    <FileDoc className="h-12 w-10 shrink-0" label={d.label} />
                  ) : (
                    <Folder tone={kindTone[d.kind]} className="h-11 w-14 shrink-0" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block break-words text-[15px] font-black text-ink">{d.title}</span>
                    <span className="block text-[12px] font-bold text-ink-soft">{d.meta}</span>
                  </span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-sky-mist text-sky-deep transition-transform group-hover:translate-x-0.5">
                    <IconArrow className="h-4 w-4" />
                    <span className="sr-only">{d.download ? t.documents.download : t.documents.open}</span>
                  </span>
                </a>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
