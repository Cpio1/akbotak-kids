import media from "@/generated/media.json";

/** Файлы из public/ — список создаётся автоматически скриптом scripts/media-manifest.mjs. */
export type Photo = { name: string; src: string; width: number; height: number; variants: { src: string; width: number }[] };
export type Video = { name: string; src: string; type: string };
export type DocFile = { name: string; src: string; size: number };
type Logo = { name: string; src: string };

type Manifest = {
  hero: Photo | null;
  hero2Photo: Photo | null;
  heroVideo: Video | null;
  about: Photo | null;
  logo: Logo | null;
  gallery: Photo[];
  documents: DocFile[];
};
const data = media as Manifest;

/** Добавляет basePath (подпапку GitHub Pages) к пути файла из public/. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

/** Набор размеров: браузер сам загружает подходящий (телефону — лёгкий, большому экрану — чёткий). */
export const srcSet = (photo: Photo) => photo.variants.map((v) => `${asset(v.src)} ${v.width}w`).join(", ");

export const heroPhoto = data.hero;
export const hero2Photo = data.hero2Photo;
export const heroVideo = data.heroVideo;
export const aboutPhoto = data.about;
export const logo = data.logo;
export const galleryPhotos = data.gallery;
export const documentFiles = data.documents;
