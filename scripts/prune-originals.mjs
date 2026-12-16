// Запускается после `npm run build`. Сайт использует только копии из images/optimized,
// поэтому тяжёлые оригиналы (вместе с их EXIF-данными) убираются из out/. В public/ ничего не удаляется.
import { readdir, rm } from "node:fs/promises";
import path from "node:path";

const out = path.join(process.cwd(), "out");
const IMAGE = /\.(jpe?g|png|webp)$/i;
let removed = 0;

async function prune(dir, filter) {
  for (const name of await readdir(path.join(out, dir)).catch(() => [])) {
    if (!filter.test(name)) continue;
    await rm(path.join(out, dir, name));
    removed++;
  }
}

for (const dir of ["images/gallery", "images/hero", "images/about"]) await prune(dir, IMAGE);
for (const dir of ["", "images"]) await prune(dir, /^main-page2?\.(jpe?g|png|webp)$/i);
console.log(`[media] оригиналов убрано из out/: ${removed}`);
