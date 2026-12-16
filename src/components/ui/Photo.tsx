import type { Photo as PhotoT } from "@/lib/media";
import { asset, srcSet } from "@/lib/media";

/** Фото из набора размеров. Пропорции сохраняются: рамка всегда повторяет пропорции кадра, поэтому ничего не обрезается. */
export function Photo({
  photo,
  alt,
  sizes,
  className,
  priority = false,
}: {
  photo: PhotoT;
  alt: string;
  /** Ширина на экране — по ней браузер выбирает файл */
  sizes: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      srcSet={srcSet(photo)}
      sizes={sizes}
      src={asset(photo.src)}
      alt={alt}
      width={photo.width}
      height={photo.height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`h-full w-full object-cover ${className ?? ""}`}
    />
  );
}
