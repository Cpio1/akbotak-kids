// Сканирует папки с медиафайлами и записывает список (с размерами изображений)
// в src/generated/media.json. Запускается автоматически перед `npm run dev` и `npm run build`.
//
// • Главное фото:       main-page.(png|jpg|jpeg|webp)  — в public/images/hero/ (или public/, public/images/)
// • Второй медиафайл:   main-page2.(mp4|webm|mov) — видео, или main-page2.(png|jpg|webp) — фото;
//                       видео можно положить в public/videos/
// • Фото «О нас»:       public/images/about/about.(jpg|png|webp) — необязательно
// • Логотип:            public/images/logo.(png|svg|webp) — необязательно
// • Галерея:            любые PNG / JPG / WebP из public/images/gallery (сортировка по имени: 1, 2, 10…)
// • Документы:          PDF / DOCX / XLSX / изображения из public/documents
//
// Фото не отдаются как есть: для каждого создаются лёгкие WebP-копии нескольких размеров в public/images/optimized
// (EXIF и геометки удаляются, чёрные поля у кадров из видео срезаются). Оригиналы не изменяются,
// а после сборки удаляются из out/ скриптом prune-originals.mjs.
// Если файла нет — сайт показывает мультяшную иллюстрацию, а не битую ссылку.
import { createHash } from "node:crypto";
import { readdir, readFile, mkdir, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const IMAGE = /\.(jpe?g|png|webp)$/i;
const DOC = /\.(pdf|docx?|xlsx?|jpe?g|png|webp)$/i;

/** Размеры JPEG / PNG / WebP без сторонних зависимостей (с учётом EXIF-поворота). */
function imageSize(buf) {
  if (buf.length < 30) return null;
  if (buf.readUInt32BE(0) === 0x89504e47) return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buf.toString("ascii", 12, 16);
    if (chunk === "VP8X") return { width: 1 + buf.readUIntLE(24, 3), height: 1 + buf.readUIntLE(27, 3) };
    if (chunk === "VP8 ") return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
    if (chunk === "VP8L") {
      const b = buf.readUInt32LE(21);
      return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
    }
  }
  if (buf[0] === 0xff && buf[1] === 0xd8) {
    let offset = 2;
    let rotated = false;
    while (offset + 9 < buf.length) {
      if (buf[offset] !== 0xff) {
        offset++;
        continue;
      }
      const marker = buf[offset + 1];
      const len = buf.readUInt16BE(offset + 2);
      if (marker === 0xe1 && buf.toString("ascii", offset + 4, offset + 8) === "Exif") rotated = exifRotated(buf, offset + 10);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        const height = buf.readUInt16BE(offset + 5);
        const width = buf.readUInt16BE(offset + 7);
        return rotated ? { width: height, height: width } : { width, height };
      }
      offset += 2 + len;
    }
  }
  return null;
}

function exifRotated(buf, tiff) {
  try {
    const le = buf.toString("ascii", tiff, tiff + 2) === "II";
    const u16 = (o) => (le ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
    const u32 = (o) => (le ? buf.readUInt32LE(o) : buf.readUInt32BE(o));
    const ifd = tiff + u32(tiff + 4);
    const count = u16(ifd);
    for (let i = 0; i < count; i++) {
      const entry = ifd + 2 + i * 12;
      if (u16(entry) === 0x0112) return u16(entry + 8) >= 5;
    }
  } catch {
    /* повреждённый EXIF — считаем, что поворота нет */
  }
  return false;
}

const OPTIMIZED = path.join(root, "public", "images", "optimized");
const WIDTHS = [480, 960, 1600];
const VERSION = "1"; // увеличьте, если меняются настройки сжатия
const kept = new Set();

/** Срезает однотонные чёрные поля сверху и снизу (кадры, сохранённые из видео). */
async function withoutBlackBars(buf) {
  const { data, info } = await sharp(buf).rotate().greyscale().raw().toBuffer({ resolveWithObject: true });
  const dark = (y) => {
    let bright = 0;
    for (let x = 0; x < info.width; x++) if (data[(y * info.width + x) * info.channels] > 24) bright++;
    return bright < info.width * 0.01;
  };
  let top = 0;
  let bottom = info.height;
  while (top < info.height / 3 && dark(top)) top++;
  while (bottom > (info.height * 2) / 3 && dark(bottom - 1)) bottom--;
  if (top < info.height * 0.02 && info.height - bottom < info.height * 0.02) return sharp(buf).rotate();
  top += top ? 3 : 0;
  bottom -= bottom < info.height ? 3 : 0;
  return sharp(await sharp(buf).rotate().extract({ left: 0, top, width: info.width, height: bottom - top }).toBuffer());
}

/** WebP-копии 480 / 960 / 1600 px без увеличения. Хэш в имени: замена фото сразу видна посетителям. */
async function optimize(photo, file) {
  const buf = await readFile(file);
  const hash = createHash("sha1").update(VERSION).update(buf).digest("hex").slice(0, 8);
  const stem = photo.name.replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-") || "photo";
  const image = await withoutBlackBars(buf);
  const { width, height } = await sharp(await image.clone().toBuffer()).metadata();
  const limit = Math.min(width, Math.round(width * Math.min(1, 1600 / height)));
  const widths = [...new Set([...WIDTHS.filter((w) => w < limit * 0.9), Math.min(limit, 1600)])];
  const variants = [];
  for (const w of widths) {
    const name = `${stem}-${hash}-${w}.webp`;
    const target = path.join(OPTIMIZED, name);
    kept.add(name);
    if (!(await stat(target).catch(() => null))) await image.clone().resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(target);
    variants.push({ src: `/images/optimized/${name}`, width: w });
  }
  const last = variants.at(-1);
  return { name: photo.name, src: last.src, width: last.width, height: Math.round((height * last.width) / width), variants };
}

// Порядок по первому числу в имени (image2 → image10), остальное — по алфавиту
const num = (name) => Number(name.match(/\d+/)?.[0] ?? Infinity);
const byName = (a, b) => num(a.name) - num(b.name) || a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: "base" });

async function names(dir) {
  try {
    return (await readdir(path.join(root, "public", dir))).filter((f) => !f.startsWith("."));
  } catch {
    return [];
  }
}

async function images(dir, filter = IMAGE) {
  const items = [];
  for (const name of (await names(dir)).filter((f) => filter.test(f))) {
    const file = path.join(root, "public", dir, name);
    const size = imageSize(await readFile(file));
    if (!size || !size.width || !size.height) {
      console.warn(`[media] пропущен повреждённый файл: public/${dir ? `${dir}/` : ""}${name}`);
      continue;
    }
    const src = `${dir ? `/${dir}` : ""}/${name.split("/").map(encodeURIComponent).join("/")}`;
    items.push({ name, src, file, ...size });
  }
  items.sort(byName);
  return items;
}

/** Находит фото и создаёт для него оптимизированные копии */
const ready = async (photo) => (photo ? optimize(photo, photo.file) : null);

await mkdir(OPTIMIZED, { recursive: true });
const SPOTS = ["", "images", "images/hero", "images/gallery"];
async function pick(re) {
  for (const dir of SPOTS) {
    const found = (await images(dir, re))[0];
    if (found) return found;
  }
  return null;
}
// Главное фото: main-page.(png|jpg|jpeg|webp)
const hero = await ready(await pick(/^main-page\.(jpe?g|png|webp)$/i));
// Дополнительный медиафайл первого экрана: main-page2 — видео или фото
const hero2Photo = await ready(await pick(/^main-page2\.(jpe?g|png|webp)$/i));
// Фото раздела «О нас» (необязательно): about.(png|jpg|jpeg|webp) в public/images/about
const about = await ready((await images("images/about", /^about\.(jpe?g|png|webp)$/i))[0]);
// Логотип (необязательно): logo.(png|svg|webp) в public/images
const logoName = (await names("images")).find((f) => /^logo\.(png|svg|webp)$/i.test(f));
const logo = logoName ? { name: logoName, src: `/images/${encodeURIComponent(logoName)}` } : null;
const gallery = [];
for (const p of (await images("images/gallery")).filter((p) => !/^main-page\d*\./i.test(p.name))) gallery.push(await ready(p));
// Копии удалённых или заменённых фото больше не нужны
for (const f of await readdir(OPTIMIZED)) if (!kept.has(f)) await rm(path.join(OPTIMIZED, f), { force: true });

const VIDEO = /^main-page2\.(mp4|webm|mov)$/i;
let heroVideo = null;
for (const dir of [...SPOTS, "videos"]) {
  const name = (await names(dir)).find((f) => VIDEO.test(f));
  if (name) {
    const ext = name.split(".").pop().toLowerCase();
    heroVideo = { name, src: `${dir ? `/${dir}` : ""}/${encodeURIComponent(name)}`, type: ext === "mov" ? "video/mp4" : `video/${ext}` };
    break;
  }
}

const documents = [];
for (const name of (await names("documents")).filter((f) => DOC.test(f))) {
  const { size } = await stat(path.join(root, "public", "documents", name));
  documents.push({ name, src: `/documents/${encodeURIComponent(name)}`, size });
}
documents.sort(byName);

await mkdir(path.join(root, "src", "generated"), { recursive: true });
await writeFile(
  path.join(root, "src", "generated", "media.json"),
  JSON.stringify({ hero, hero2Photo, heroVideo, about, logo, gallery, documents }, null, 2) + "\n",
);

console.log(
  `[media] hero: ${hero?.src ?? "—"}, main-page2: ${heroVideo?.src ?? hero2Photo?.src ?? "—"}, about: ${about?.src ?? "—"}, gallery: ${gallery.length} фото, documents: ${documents.length}`,
);
