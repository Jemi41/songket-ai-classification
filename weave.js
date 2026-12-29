// Draws motifs as gold thread on cloth.
import { GRIDS } from './motifs.js?v=0f802b17';
const GOLD = ['#f0d27a', '#e3bf58', '#d6ad43', '#c4972f'];
export const noise = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return n - Math.floor(n); };

export function thread(c, x, y, s, seed, color) {
  const w = s * .8, h = s * .9;
  c.fillStyle = color || GOLD[Math.floor(seed * 4)];
  c.fillRect(x + s * .1, y + s * .05, w, h);
  if (s > 3) { c.fillStyle = 'rgba(255,248,214,.45)'; c.fillRect(x + s * .22, y + s * .12, w * .3, h * .55); }
}
/* rows: how many rows are woven so far, counted from the bottom. */
export function motif(c, key, x, y, s, { rows = Infinity, color } = {}) {
  const g = GRIDS[key];
  for (let r = Math.max(0, g.length - rows); r < g.length; r++)
    for (let q = 0; q < g[r].length; q++)
      if (g[r][q] === '#') thread(c, x + q * s, y + r * s, s, noise(q, r), color);
}
export const size = key => [GRIDS[key][0].length, GRIDS[key].length];

export function fit(canvas, w, h) {
  const d = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
  const c = canvas.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  return c;
}
/* Draw one motif in the middle of a canvas, filling it. */
export function icon(canvas, key, { rows, pad = .06, color } = {}) {
  const b = canvas.getBoundingClientRect(), c = fit(canvas, b.width, b.height), [w, h] = size(key);
  const s = Math.min(b.width * (1 - pad * 2) / w, b.height * (1 - pad * 2) / h);
  motif(c, key, (b.width - w * s) / 2, (b.height - h * s) / 2, s, { rows, color });
}
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
/* Weave a motif row by row from the bottom, as it grows on a loom. */
export function weaveIn(canvas, key, ms = 900) {
  const n = size(key)[1], t0 = performance.now(), me = canvas.job = {};
  if (still()) return icon(canvas, key);
  (function step(t) {
    if (canvas.job !== me) return;
    const k = Math.max(0, Math.min(1, (t - t0) / ms));
    icon(canvas, key, { rows: Math.ceil(k * n) });
    if (k < 1) requestAnimationFrame(step);
  })(t0);
}

/* The hero: motifs scattered over the cloth, and a band of bamboo shoots along the hem. */
export function cloth(canvas, label, open) {
  let spots = [], base, hot = -1, woven = false, light = null;
  function layout() {
    const W = canvas.clientWidth, H = canvas.clientHeight, wide = W > 820;
    const c = fit(canvas, W, H), art = document.createElement('canvas'), a = fit(art, W, H);
    // hem
    const [rw, rh] = size('rebung'), bandH = Math.min(H * (wide ? .36 : .27), 330), s = bandH / (rh + 9), step = (rw + 4) * s;
    const top = H - bandH; spots = [];
    const n = Math.ceil(W / step) + 1, from = (W - n * step) / 2;
    for (let i = 0; i < n; i++) {
      motif(a, 'rebung', from + i * step + 2 * s, top, s);
      spots.push({ key: 'rebung', x: from + i * step + rw * s * .2, y: top, w: rw * s * .6, h: rh * s, s, left: from + i * step + 2 * s });
    }
    for (let x = 0; x < W; x += s) for (const r of [2, 3, 6]) if (r !== 6 || Math.floor(x / s) % 4 < 2) thread(a, x, top + (rh + r) * s, s, noise(x, r));
    // scattered motifs, in the half-drop arrangement of a songket body
    const keys = ['cendawan', 'cermai', 'manggis', 'lapan', 'tanjung', 'peria', 'empat', 'manggis2'];
    const x0 = wide ? W * .56 : 0, y0 = wide ? 84 : H * .5, cols = wide ? 3 : 4, gx = (W - x0) / cols;
    const bottom = top - 10, lines = Math.max(1, Math.round((bottom - y0) / (gx * .74))), gy = (bottom - y0) / lines, box = Math.min(gx, gy) * .62;
    let k = 0;
    for (let r = 0; r < lines; r++) for (let q = 0; q < cols; q++) {
      const key = keys[k++ % 8], [w, h] = size(key), ms = Math.min(box * 1.25 / w, box / h, box / 26);
      const x = x0 + (q + (r % 2 ? .62 : .3)) * gx - w * ms / 2 + (wide ? 0 : gx * .04), y = y0 + (r + .5) * gy - h * ms / 2;
      if (x + w * ms > W + 4) continue;
      motif(a, key, x, y, ms); spots.push({ key: key.replace('2', ''), x, y, w: w * ms, h: h * ms, s: ms, art: key, left: x });
    }
    // the same thread, brightly lit; shown only around the light
    const lit = document.createElement('canvas'), b = fit(lit, W, H); b.drawImage(art, 0, 0, W, H);
    b.globalCompositeOperation = 'source-atop'; b.fillStyle = 'rgba(255,250,225,.82)'; b.fillRect(0, 0, W, H);
    const spot = document.createElement('canvas'), R = Math.min(230, W * .3); fit(spot, R * 2, R * 2);
    base = { c, art, W, H, lit, spot, R }; if (woven) paint();
  }
  function paint(from = 0) {
    const { c, art, W, H } = base, d = art.width / W;
    c.clearRect(0, 0, W, H);
    if (from < H) c.drawImage(art, 0, from * d, art.width, art.height - from * d, 0, from, W, H - from);
    if (from > 0) { c.fillStyle = '#7fd0c8'; c.fillRect(0, from - 1.5, W, 1.5); }
    if (light) {
      const { lit, spot, R } = base, o = spot.getContext('2d'), g = o.createRadialGradient(R, R, 0, R, R, R);
      g.addColorStop(0, '#000'); g.addColorStop(.35, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'transparent');
      o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, R * 2, R * 2); o.drawImage(lit, R - light[0], R - light[1], W, H);
      o.globalCompositeOperation = 'destination-in'; o.fillStyle = g; o.fillRect(0, 0, R * 2, R * 2);
      c.drawImage(spot, light[0] - R, light[1] - R, R * 2, R * 2);
    }
    if (hot >= 0) { const p = spots[hot]; motif(c, p.art || p.key, p.left, p.y, p.s, { color: '#fff3c4' }); }
  }
  layout();
  if (still()) { woven = true; paint(); } else {
    const t0 = performance.now(), ms = 1900;
    requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, t - t0) / ms), e = 1 - (1 - k) ** 2.2;
      paint(base.H * (1 - e)); if (k < 1) requestAnimationFrame(step); else { woven = true; sweep(); }
    });
  }
  /* When the weaving ends, light crosses the cloth once. After that it follows the pointer. */
  function sweep() {
    const t0 = performance.now(), me = sweep.now = {};
    requestAnimationFrame(function step(t) {
      if (sweep.now !== me) return;
      const k = (t - t0) / 1700; light = k < 1 ? [base.W * (k * 1.5 - .25), base.H * (.95 - k * .6)] : null; paint();
      if (k < 1) requestAnimationFrame(step);
    });
  }
  let due = false;
  const shine = p => { sweep.now = null; light = p; if (!due) { due = true; requestAnimationFrame(() => { due = false; paint(); }); } };
  let last = canvas.clientWidth;
  new ResizeObserver(() => { if (canvas.clientWidth !== last || Math.abs(canvas.clientHeight - base.H) > 90) { last = canvas.clientWidth; layout(); } }).observe(canvas);
  const at = e => { const b = canvas.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top; return spots.findIndex(p => x > p.x - 6 && y > p.y - 6 && x < p.x + p.w + 6 && y < p.y + p.h + 6); };
  canvas.parentElement.addEventListener('pointermove', e => {
    if (!woven) return;
    const b = canvas.getBoundingClientRect(); shine([e.clientX - b.left, e.clientY - b.top]);
    if (e.pointerType === 'touch') return;
    const i = e.target === canvas ? at(e) : -1; if (i === hot) return;
    hot = i; canvas.style.cursor = i < 0 ? '' : 'pointer'; label.hidden = i < 0;
    if (i >= 0) { const p = spots[i]; label.textContent = open.name(p.key); label.style.left = Math.min(Math.max(p.x + p.w / 2, 70), base.W - 80) + 'px'; label.style.top = p.y - 8 + 'px'; }
  });
  canvas.parentElement.addEventListener('pointerleave', () => { hot = -1; label.hidden = true; if (woven) shine(null); });
  canvas.addEventListener('click', e => { const i = at(e); if (i >= 0) open.go(spots[i].key); });
}
/* A band of bamboo shoots that is woven as it scrolls into view. */
export function band(canvas) {
  let art, W, H, s, done = -1;
  function layout() {
    W = canvas.clientWidth; H = canvas.clientHeight; art = document.createElement('canvas');
    const [w, h] = size('rebung'), a = fit(art, W, H); s = H / (h + 7); fit(canvas, W, H);
    const step = (w + 4) * s, n = Math.ceil(W / step) + 1;
    for (let i = 0; i < n; i++) motif(a, 'rebung', (W - n * step) / 2 + i * step + 2 * s, 1, s);
    for (let x = 0; x < W; x += s) for (const r of [2, 3]) thread(a, x, (h + r) * s + 1, s, noise(x, r));
    done = -1; scroll();
  }
  function scroll() {
    const top = canvas.getBoundingClientRect().top, k = still() ? 1 : Math.max(0, Math.min(1, (innerHeight * 1.02 - top) / (H + innerHeight * .28)));
    const from = Math.round(H * (1 - k)); if (from === done) return; done = from;
    const c = canvas.getContext('2d'), d = art.width / W; c.clearRect(0, 0, W, H);
    if (from < H) c.drawImage(art, 0, from * d, art.width, art.height - from * d, 0, from, W, H - from);
    if (from > 0 && from < H) { c.fillStyle = canvas.dataset.weft || '#7fd0c8'; c.fillRect(0, from - 1.5, W, 1.5); }
  }
  layout(); addEventListener('scroll', scroll, { passive: true });
  new ResizeObserver(() => { if (canvas.clientWidth !== W || canvas.clientHeight !== H) layout(); }).observe(canvas);
}
