import { galleryPhotos, type Photo } from "./media";
import type { L10n } from "./site";

/**
 * Подписи и рамки для фотографий галереи. Ключ — имя файла без расширения.
 * Новые файлы без записи здесь тоже появятся на сайте — с рамкой по умолчанию и общей подписью.
 */
type Info = { caption: L10n; frame?: string };
const info: Record<string, Info> = {
  image1: { caption: { kk: "9 мамыр — Жеңіс күні", ru: "9 Мая — День Победы" } },
  image2: { caption: { kk: "Мерекелік қалпақ киген балалар", ru: "Дети в праздничных колпачках" }, frame: "shape-bean" },
  image3: { caption: { kk: "«Арайлы алтын күз» мерекесі", ru: "Праздник осени «Арайлы алтын күз»" }, frame: "shape-cloud" },
  image4: { caption: { kk: "Қимыл-қозғалыс сабағы", ru: "Занятие с движением" }, frame: "shape-drop" },
  image5: { caption: { kk: "Балалар жаттығу жасап тұр", ru: "Дети делают упражнения" }, frame: "shape-wave-tall" },
  image6: { caption: { kk: "Балалар Қазақстан картасының суретімен", ru: "Дети у рисунка с картой Казахстана" }, frame: "shape-cloud" },
  image7: { caption: { kk: "Бітіру кеші — 2026", ru: "Выпускной — 2026" }, frame: "shape-wave" },
  image8: { caption: { kk: "Ұлттық киімдегі балалар киіз үй жанында", ru: "Дети в национальных костюмах у юрты" }, frame: "shape-cloud" },
  image9: { caption: { kk: "Музыкалық аспаптармен", ru: "С музыкальными инструментами" }, frame: "shape-wave" },
  image10: { caption: { kk: "8 наурыз мерекесі", ru: "Праздник 8 Марта" }, frame: "shape-cloud" },
  image11: { caption: { kk: "Мерекелік киімдегі балалар", ru: "Дети в праздничных нарядах" }, frame: "shape-bean" },
  image12: { caption: { kk: "Ұлттық киімдегі балалар", ru: "Дети в национальных костюмах" }, frame: "shape-wave" },
  image13: { caption: { kk: "Ұлттық киім киген бүлдіршіндер", ru: "Малыши в национальных костюмах" }, frame: "shape-arch" },
  image14: { caption: { kk: "Балалар жұмсақ ойыншықтарымен", ru: "Дети с мягкими игрушками" }, frame: "shape-cloud" },
  image15: { caption: { kk: "Көбелектер биі", ru: "Танец бабочек" }, frame: "shape-wave" },
  image16: { caption: { kk: "Кішкентай көбелек", ru: "Маленькая бабочка" }, frame: "shape-arch" },
  iamge17: { caption: { kk: "Гүл мен көбелек", ru: "Бабочка и цветок" }, frame: "shape-flower" },
};

const stem = (p: Photo) => p.name.replace(/\.[^.]+$/, "");
const wide = ["shape-cloud", "shape-wave", "shape-bean"];
const tall = ["shape-arch", "shape-wave-tall", "shape-flower"];

export const frameOf = (p: Photo, i = 0) => info[stem(p)]?.frame ?? (p.width > p.height ? wide : tall)[i % 3];
export const captionOf = (p: Photo) => info[stem(p)]?.caption;

/** Порядок показа: чередуются групповые и портретные кадры, чтобы ряды получались ровными. */
const order = ["image3", "image16", "image2", "image7", "image1", "image8", "image9", "image5", "iamge17", "image15", "image10", "image13", "image12", "image6", "image11", "image4", "image14"];
const rank = (p: Photo) => {
  const i = order.indexOf(stem(p));
  return i < 0 ? order.length : i;
};
export const orderedGallery = [...galleryPhotos].sort((a, b) => rank(a) - rank(b));

/** Фото для других разделов (если файл удалят, раздел просто покажется без него). */
export const galleryPhoto = (name: string) => galleryPhotos.find((p) => stem(p) === name) ?? null;
