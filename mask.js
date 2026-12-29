// Image preparation, ported from the training notebook (OpenCV and Pillow) to plain JavaScript.
// Used by the page and by the worker. tests/mask.test.mjs checks it against OpenCV.
export const SIZE = 224;
const N = SIZE * SIZE;

/* The mask settings used in training. The notebook picks them from the motif's name, which is
   unknown for a new photo, so the page only asks for the one thing a person can see: the shape. */
export const SHAPES = {
  centred: { close: 5, dilate: 3, region: cleanBorder },   // the setting of five of the eight motifs
  triangle: { close: 2, dilate: 1, region: keepTriangle }, // Pucuk Rebung
};
export const DIM = 0.12; // how much of the background is kept

/* Pillow's bicubic resize (it averages when shrinking, unlike canvas). rgba in, rgb floats out. */
export function resize(src, w, h) {
  const across = weights(w), down = weights(h);
  const mid = new Float32Array(SIZE * h * 3);
  for (let y = 0; y < h; y++) for (let x = 0; x < SIZE; x++) {
    const { from, k } = across[x];
    for (let c = 0; c < 3; c++) {
      let s = 0;
      for (let i = 0; i < k.length; i++) s += k[i] * src[(y * w + from + i) * 4 + c];
      mid[(y * SIZE + x) * 3 + c] = clamp(Math.round(s));
    }
  }
  const out = new Uint8ClampedArray(N * 3);
  for (let y = 0; y < SIZE; y++) {
    const { from, k } = down[y];
    for (let x = 0; x < SIZE * 3; x++) {
      let s = 0;
      for (let i = 0; i < k.length; i++) s += k[i] * mid[(from + i) * SIZE * 3 + x];
      out[y * SIZE * 3 + x] = clamp(Math.round(s));
    }
  }
  return out;
}
function weights(n) {
  const scale = n / SIZE, f = Math.max(scale, 1), reach = 2 * f, a = -0.5;
  return Array.from({ length: SIZE }, (_, o) => {
    const mid = (o + 0.5) * scale;
    const from = Math.max(0, Math.trunc(mid - reach + 0.5)), to = Math.min(n, Math.trunc(mid + reach + 0.5));
    const k = [];
    for (let i = from; i < to; i++) {
      const t = Math.abs((i + 0.5 - mid) / f);
      k.push(t < 1 ? ((a + 2) * t - (a + 3)) * t * t + 1 : t < 2 ? (((t - 5) * t + 8) * t - 4) * a : 0);
    }
    const sum = k.reduce((p, q) => p + q, 0);
    return { from, k: k.map(v => v / sum) };
  });
}
const clamp = v => v < 0 ? 0 : v > 255 ? 255 : v;

/* Photo (224 x 224 rgb) to thread score, mask and dimmed photo. */
export function prepare(rgb, shape = 'centred') {
  const set = SHAPES[shape];
  const score = blur3(threadScore(rgb));
  let mask = threshold(score, otsu(score));
  if (share(mask) > 0.72) mask = threshold(score, percentile(score, 58));
  mask = set.region(open3(mask));
  mask = close(mask, set.close);
  mask = grow(mask, set.dilate * 2 + 1);
  mask = set.region(mask);
  if (share(mask) < 0.03) mask.fill(1);
  const soft = blur7(mask), dimmed = new Uint8ClampedArray(N * 3);
  for (let i = 0; i < N; i++) {
    const w = DIM + (1 - DIM) * soft[i];
    for (let c = 0; c < 3; c++) dimmed[i * 3 + c] = Math.floor(rgb[i * 3 + c] * w);
  }
  return { score, mask, dimmed, kept: share(mask) };
}

/* 65% brightness and 35% distance from the cloth's usual yellowness: metallic thread scores high. */
function threadScore(rgb) {
  const L = new Float32Array(N), B = new Float32Array(N);
  const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116;
  const lin = v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  for (let i = 0; i < N; i++) {
    const r = lin(rgb[i * 3]), g = lin(rgb[i * 3 + 1]), b = lin(rgb[i * 3 + 2]);
    const y = 0.212671 * r + 0.71516 * g + 0.072169 * b;
    const z = (0.019334 * r + 0.119193 * g + 0.950227 * b) / 1.088754;
    L[i] = Math.round((y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y) * 2.55);
    B[i] = Math.round(200 * (f(y) - f(z)) + 128);
  }
  const usual = percentile(B, 50);
  for (let i = 0; i < N; i++) B[i] = Math.abs(B[i] - usual);
  stretch(L); stretch(B);
  return Uint8Array.from(L, (v, i) => clamp(0.65 * v + 0.35 * B[i]));
}
function stretch(a) {
  let lo = Infinity, hi = -Infinity;
  for (const v of a) { if (v < lo) lo = v; if (v > hi) hi = v; }
  const k = hi > lo ? 255 / (hi - lo) : 0;
  for (let i = 0; i < a.length; i++) a[i] = (a[i] - lo) * k;
}
function percentile(a, p) {
  const s = Float32Array.from(a).sort(), at = (s.length - 1) * p / 100, lo = Math.floor(at);
  return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (at - lo);
}
function otsu(a) {
  const h = new Float64Array(256); let mean = 0;
  for (const v of a) { h[v] += 1 / N; mean += v / N; }
  let q = 0, m = 0, best = -1, at = 0;
  for (let t = 0; t < 256; t++) {
    q += h[t]; m += t * h[t];
    if (q < 1e-7 || q > 1 - 1e-7) continue;
    const between = q * (1 - q) * (m / q - (mean - m) / (1 - q)) ** 2;
    if (between > best) { best = between; at = t; }
  }
  return at;
}
const threshold = (a, t) => Uint8Array.from(a, v => v > t ? 1 : 0);
const share = m => m.reduce((s, v) => s + v, 0) / N;

const mirror = i => i < 0 ? -i : i >= SIZE ? 2 * SIZE - 2 - i : i;
function blur(a, k) {
  const r = k.length >> 1, mid = new Float32Array(N), out = new Float32Array(N);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++)
    for (let i = -r; i <= r; i++) mid[y * SIZE + x] += k[i + r] * a[y * SIZE + mirror(x + i)];
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++)
    for (let i = -r; i <= r; i++) out[y * SIZE + x] += k[i + r] * mid[mirror(y + i) * SIZE + x];
  return out;
}
const blur3 = a => Uint8Array.from(blur(a, [0.25, 0.5, 0.25]), v => Math.round(v));
const blur7 = a => blur(a, [0.03125, 0.109375, 0.21875, 0.28125, 0.21875, 0.109375, 0.03125]);

/* Morphology with OpenCV's elliptical kernels. */
function ellipse(k) {
  const r = k >> 1, pts = [];
  for (let y = 0; y < k; y++) {
    const dy = y - r, dx = Math.round(r * Math.sqrt(1 - dy * dy / (r * r)));
    for (let x = Math.max(r - dx, 0); x < Math.min(r + dx + 1, k); x++) pts.push([x - r, dy]);
  }
  return pts;
}
function morph(m, pts, grow) {
  const out = new Uint8Array(N);
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
    let v = grow ? 0 : 1;
    for (const [dx, dy] of pts) {
      const a = x + dx, b = y + dy;
      if (a >= 0 && b >= 0 && a < SIZE && b < SIZE && m[b * SIZE + a] === (grow ? 1 : 0)) { v = grow ? 1 : 0; break; }
    }
    out[y * SIZE + x] = v;
  }
  return out;
}
const grow = (m, k) => morph(m, ellipse(k), true);
const open3 = m => morph(morph(m, ellipse(3), false), ellipse(3), true);
const close = (m, k) => morph(morph(m, ellipse(k), true), ellipse(k), false);

/* Drop specks, and loose pieces of neighbouring motifs in the corners. */
function cleanBorder(m) {
  const seen = new Uint8Array(N), out = new Uint8Array(N), stack = [];
  for (let s = 0; s < N; s++) {
    if (!m[s] || seen[s]) continue;
    const part = []; stack.push(s); seen[s] = 1;
    let x0 = SIZE, x1 = 0, y0 = SIZE, y1 = 0, sx = 0, sy = 0;
    while (stack.length) {
      const p = stack.pop(), x = p % SIZE, y = (p - x) / SIZE;
      part.push(p); sx += x; sy += y;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let b = Math.max(0, y - 1); b <= Math.min(SIZE - 1, y + 1); b++)
        for (let a = Math.max(0, x - 1); a <= Math.min(SIZE - 1, x + 1); a++) {
          const q = b * SIZE + a;
          if (m[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
        }
    }
    const n = part.length, half = SIZE / 2;
    const away = Math.hypot((sx / n - half) / half, (sy / n - half) / half);
    const edge = x0 <= 2 || y0 <= 2 || x1 + 1 >= SIZE - 2 || y1 + 1 >= SIZE - 2;
    if ((edge && away > 0.88 && n < 0.15 * N) || n < 6) continue;
    for (const p of part) out[p] = 1;
  }
  return out;
}

/* Keep an upright triangle and drop the patterns on either side of it. */
export const TRIANGLE = [[.36, 0], [.56, 0], [.96, .90], [.96, 1], [.04, 1], [.04, .86]];
function keepTriangle(m) {
  const pts = TRIANGLE.map(([x, y]) => [Math.trunc(x * SIZE), Math.trunc(y * SIZE)]);
  const out = new Uint8Array(N);
  for (let y = 0; y < SIZE; y++) {
    const xs = [];
    for (let i = 0; i < pts.length; i++) {
      const [ax, ay] = pts[i], [bx, by] = pts[(i + 1) % pts.length];
      if (ay !== by && y >= Math.min(ay, by) && y <= Math.max(ay, by)) xs.push(ax + (y - ay) * (bx - ax) / (by - ay));
    }
    for (let x = Math.round(Math.min(...xs)); x <= Math.round(Math.max(...xs)); x++) out[y * SIZE + x] = m[y * SIZE + x];
  }
  return out;
}
