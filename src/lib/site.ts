/**
 * Реальные данные детского сада «Акбота К».
 * Ссылки, которых пока нет (2GIS, Google Drive, Облако Mail.ru, PDF), оставлены пустыми —
 * пока поле пустое, сайт не показывает кнопку и не создаёт неработающую ссылку.
 */
export type Lang = "kk" | "ru";
export type L10n = Record<Lang, string>;

export type DocLinkKind = "gdrive" | "mailru" | "pdf";
export type DocLink = {
  kind: DocLinkKind;
  title: L10n;
  /** Полная ссылка https://… (Google Drive, cloud.mail.ru или PDF-файл). */
  url: string;
};

export const site = {
  name: { kk: "«Акбота К» ЖШС балабақшасы", ru: "Детский сад ТОО «Акбота К»" } satisfies L10n,
  brand: "Акбота К",
  phone: "+7 705 464 23 45",
  phoneHref: "tel:+77054642345",
  whatsapp: "https://wa.me/77054642345",
  instagram: "https://www.instagram.com/akbotaa.k_/",
  instagramHandle: "@akbotaa.k_",
  hours: "07:00–19:00",
  address: { kk: "Оңғарсынова, 78", ru: "Онгарсынова, 78" } satisfies L10n,
  /**
   * 2GIS: ссылка на организацию (https://2gis.kz/…/firm/…) — появится кнопка «Открыть в 2GIS».
   * map2gisEmbed — адрес виджета карты для iframe (конструктор виджетов 2GIS). Пусто — показывается иллюстрация.
   */
  map2gis: "",
  map2gisEmbed: "",
  /**
   * Ссылки на документы. Пример:
   * { kind: "gdrive", title: { kk: "Лицензия", ru: "Лицензия" }, url: "https://drive.google.com/..." }
   * { kind: "mailru", title: { kk: "Құжаттар", ru: "Документы" }, url: "https://cloud.mail.ru/public/..." }
   * { kind: "pdf",    title: { kk: "Жарғы",    ru: "Устав" },     url: "https://.../ustav.pdf" }
   * PDF-файлы также можно просто положить в public/documents — они появятся автоматически.
   */
  documents: [] as DocLink[],
} as const;

export const SECTIONS = ["about", "groups", "food", "clubs", "parents", "gallery", "documents", "contacts"] as const;
export type SectionId = (typeof SECTIONS)[number];

/** Показываем только реальные http(s)-адреса. */
export const isUrl = (value: string) => /^https?:\/\/\S+$/i.test(value.trim());
