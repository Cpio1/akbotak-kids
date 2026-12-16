// Генератор фигурных рамок: node scripts/make-shapes.mjs → src/app/shapes.css
// Контур — «сверхэллипс» (почти не срезает углы кадра) с облачным или волнистым краем.
// Запускать нужно только при изменении форм: готовый CSS лежит в репозитории.
import { writeFileSync } from "node:fs";

/** a — пропорции (ширина/высота), n — «квадратность», k — число выступов, amp — их глубина, edge — тип края */
function shape({ a, n, k, amp, edge, phase = 0 }) {
  const N = 4000;
  const pts = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * 2 * Math.PI;
    const c = Math.cos(t);
    const s = Math.sin(t);
    pts.push([(Math.sign(c) * Math.abs(c) ** (2 / n) * a) / 2, (Math.sign(s) * Math.abs(s) ** (2 / n)) / 2]);
  }
  const len = [0];
  for (let i = 1; i <= N; i++) len.push(len[i - 1] + Math.hypot(pts[i % N][0] - pts[i - 1][0], pts[i % N][1] - pts[i - 1][1]));
  const total = len[N];
  const M = k * (edge === "cloud" ? 9 : 10);
  const out = [];
  let j = 0;
  for (let m = 0; m < M; m++) {
    const target = (m / M) * total;
    while (len[j + 1] < target) j++;
    const f = (target - len[j]) / (len[j + 1] - len[j] || 1);
    const p = pts[j % N];
    const q = pts[(j + 1) % N];
    const x = p[0] + (q[0] - p[0]) * f;
    const y = p[1] + (q[1] - p[1]) * f;
    const p0 = pts[(j - 12 + N) % N];
    const p1 = pts[(j + 13) % N];
    const l = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
    const nx = (p1[1] - p0[1]) / l;
    const ny = -(p1[0] - p0[0]) / l;
    const u = (m / M) * k * Math.PI;
    const depth = edge === "cloud" ? 1 - Math.abs(Math.sin(u + phase)) : (1 - Math.sin(2 * u + phase)) / 2;
    out.push([x - nx * amp * depth, y - ny * amp * depth]);
  }
  const xs = out.map((p) => p[0]);
  const ys = out.map((p) => p[1]);
  const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
  const r = (v) => Number(v.toFixed(1));
  return `polygon(${out.map(([x, y]) => `${r(((x - x0) / (x1 - x0)) * 100)}% ${r(((y - y0) / (y1 - y0)) * 100)}%`).join(",")})`;
}

const shapes = {
  // рамки для фотографий
  "cloud-wide": { a: 16 / 9, n: 7, k: 20, amp: 0.036, edge: "cloud" },
  cloud: { a: 4 / 3, n: 5.5, k: 14, amp: 0.055, edge: "cloud" },
  wave: { a: 4 / 3, n: 5.5, k: 9, amp: 0.05, edge: "wave", phase: 0.6 },
  "wave-tall": { a: 9 / 16, n: 5, k: 10, amp: 0.035, edge: "wave" },
  flower: { a: 3 / 4, n: 3, k: 9, amp: 0.07, edge: "cloud" },
  // небольшие фигуры и подложки
  bloom: { a: 1, n: 2, k: 6, amp: 0.17, edge: "cloud", phase: 0.3 },
  daisy: { a: 1, n: 2, k: 10, amp: 0.1, edge: "cloud" },
  puff: { a: 1.15, n: 2.6, k: 7, amp: 0.12, edge: "cloud", phase: 0.5 },
  ripple: { a: 1, n: 2.1, k: 8, amp: 0.08, edge: "wave" },
  clover: { a: 1, n: 2, k: 4, amp: 0.2, edge: "wave", phase: 0.8 },
  starfish: { a: 1, n: 2, k: 5, amp: 0.17, edge: "wave", phase: 0.9 },
};

const css = Object.entries(shapes).map(([name, o]) => `.shape-${name}{clip-path:${shape(o)}}`);
writeFileSync(
  "src/app/shapes.css",
  `/* Создано scripts/make-shapes.mjs — не редактировать вручную */\n${css.join("\n")}
/* Мягкие асимметричные формы без волнистого края */
.shape-bean{border-radius:30% 16% 26% 14%/24% 30% 18% 34%}
.shape-leaf{border-radius:8% 34% 8% 34%/10% 44% 10% 44%}
.shape-arch{border-radius:50% 50% 16% 22%/28% 28% 9% 12%}
.shape-drop{border-radius:46% 6% 46% 46%/34% 4% 34% 34%}
.shape-drop-sm{border-radius:50% 50% 50% 12%}
.shape-egg{border-radius:50%/58% 58% 42% 42%}
`,
);
