// The loom: draw a motif, choose the cloth and thread, and see it repeated.
import { GRIDS } from './motifs.js?v=502e8055';
import { thread, fit, noise } from './weave.js?v=502e8055';
export const N = 51;
export const CLOTHS = { Violet: '#23105a', Black: '#17151a', Maroon: '#5a1023', Green: '#0f3d31', Turquoise: '#4f9d9a' };
export const THREADS = { Gold: ['#f0d27a', '#e3bf58', '#d6ad43', '#c4972f'], Silver: ['#f4f4f6', '#dcdde3', '#c6c8d1', '#adb0bb'], Copper: ['#f0b48c', '#dd9466', '#c87a4b', '#b06538'] };

export const blank = () => new Uint8Array(N * N);
/* A motif sampled down (or up) to the loom's 51 by 51 squares. */
export function preset(key) {
  const g = GRIDS[key], w = g[0].length, h = g.length, k = 45 / Math.max(w, h), out = blank();
  const W = Math.round(w * k) | 1, H = Math.round(h * k) | 1, x0 = (N - W) / 2, y0 = (N - H) / 2;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let on = 0, all = 0;
    for (let b = Math.floor(y * h / H); b < Math.max(Math.ceil((y + 1) * h / H), 1) && b < h; b++)
      for (let a = Math.floor(x * w / W); a < Math.ceil((x + 1) * w / W) && a < w; a++) { all++; on += g[b][a] === '#'; }
    out[(y + y0) * N + x + x0] = on * 2 >= all ? 1 : 0;
  }
  return out;
}
export function stitch(c, cells, x, y, s, shades, rows = N) {
  for (let r = N - rows; r < N; r++) for (let q = 0; q < N; q++)
    if (cells[r * N + q]) thread(c, x + q * s, y + r * s, s, 0, shades[Math.floor(noise(q, r) * 4)]);
}
export function weft(c, w, h, color) {
  c.fillStyle = color; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(255,255,255,.04)'; for (let y = 0; y < h; y += 3) c.fillRect(0, y, w, 1);
}
/* The motif repeated over a length of cloth. */
export function repeat(canvas, cells, cloth, shades, w = canvas.clientWidth, h = canvas.clientHeight, gap = Math.max(86, w / 7)) {
  const c = fit(canvas, w, h); weft(c, w, h, cloth);
  const box = Math.round(gap * .74), one = document.createElement('canvas'), d = Math.min(devicePixelRatio || 1, 2);
  one.width = one.height = box * d; const o = one.getContext('2d'); o.scale(d, d); stitch(o, cells, 0, 0, box / N, shades);
  for (let r = 0, y = gap * .1; y < h; r++, y += gap * .62) for (let x = r % 2 ? -gap * .5 : 0; x < w; x += gap) c.drawImage(one, x + gap * .13, y, box, box);
}

export function loom({ board, cloth, mirror, eraser, undo, clear, save, clothPick, threadPick, presets, names }) {
  let cells = preset('cendawan'), past = [], ground = 'Violet', yarn = 'Gold', cur = [25, 25], keys = false, job;
  const px = () => board.clientWidth / N;
  function draw(rows) {
    const w = board.clientWidth, c = fit(board, w, w), s = px(), dark = ground !== 'Turquoise';
    weft(c, w, w, CLOTHS[ground]);
    c.fillStyle = dark ? 'rgba(255,255,255,.13)' : 'rgba(0,0,0,.16)';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!cells[y * N + x]) c.fillRect((x + .4) * s, (y + .4) * s, s * .2, s * .2);
    if (mirror.checked) { c.fillRect(w / 2 - .5, 0, 1, w); c.fillRect(0, w / 2 - .5, w, 1); }
    stitch(c, cells, 0, 0, s, THREADS[yarn], rows);
    if (keys) { c.strokeStyle = '#fff'; c.lineWidth = 2; c.strokeRect((cur[0] - 1) * s, (cur[1] - 1) * s, s * 3, s * 3); }
    if (rows == null) { clearTimeout(job); job = setTimeout(() => repeat(cloth, cells, CLOTHS[ground], THREADS[yarn]), 40); }
  }
  /* A new motif is woven row by row, on the board and then on the cloth. */
  function weave() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return draw();
    const t0 = performance.now(), me = weave.now = {};
    (function step(t) { if (weave.now !== me) return; const k = Math.max(0, Math.min(1, (t - t0) / 700)); if (k < 1) { draw(Math.ceil(k * N)); requestAnimationFrame(step); } else draw(); })(t0);
  }
  const keep = () => { weave.now = null; past.push(cells.slice()); if (past.length > 60) past.shift(); undo.disabled = false; };
  const set = (x, y, v) => { if (x >= 0 && y >= 0 && x < N && y < N) cells[y * N + x] = v; };
  function dab(x, y, v) {
    for (let b = y - 1; b <= y + 1; b++) for (let a = x - 1; a <= x + 1; a++) {
      set(a, b, v);
      if (mirror.checked) { set(N - 1 - a, b, v); set(a, N - 1 - b, v); set(N - 1 - a, N - 1 - b, v); }
    }
  }
  let last = null;
  const at = e => { const b = board.getBoundingClientRect(); return [Math.floor((e.clientX - b.left) / b.width * N), Math.floor((e.clientY - b.top) / b.height * N)]; };
  board.onpointerdown = e => { board.setPointerCapture(e.pointerId); keys = false; keep(); last = at(e); dab(...last, eraser.checked ? 0 : 1); draw(); };
  board.onpointermove = e => {
    if (!last) return;
    const [x, y] = at(e), n = Math.max(Math.abs(x - last[0]), Math.abs(y - last[1]), 1);
    for (let i = 1; i <= n; i++) dab(Math.round(last[0] + (x - last[0]) * i / n), Math.round(last[1] + (y - last[1]) * i / n), eraser.checked ? 0 : 1);
    last = [x, y]; draw();
  };
  board.onpointerup = board.onpointercancel = () => { last = null; };
  board.onkeydown = e => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (d) { cur = cur.map((v, i) => Math.min(N - 2, Math.max(1, v + d[i]))); keys = true; }
    else if (e.key === ' ' || e.key === 'Enter') { keep(); keys = true; dab(...cur, eraser.checked ? 0 : 1); } else return;
    e.preventDefault(); draw();
  };
  board.onblur = () => { if (keys) { keys = false; draw(); } };
  mirror.onchange = () => draw();
  undo.onclick = () => { if (!past.length) return; weave.now = null; cells = past.pop(); undo.disabled = !past.length; draw(); };
  clear.onclick = () => { keep(); cells = blank(); draw(); };
  save.onclick = () => {
    const c = document.createElement('canvas'); repeat(c, cells, CLOTHS[ground], THREADS[yarn], 1200, 800, 230);
    c.toBlob(b => { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(b), download: 'my-songket.png' }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); });
  };
  const swatches = (box, list, group, now, pick) => Object.entries(list).forEach(([name, v]) => {
    const l = document.createElement('label'), i = Object.assign(document.createElement('input'), { type: 'radio', name: group, checked: name === now, onchange: () => { pick(name); draw(); } });
    l.style.setProperty('--c', Array.isArray(v) ? v[1] : v); l.append(i, name); box.append(l);
  });
  swatches(clothPick, CLOTHS, 'cloth', ground, v => { ground = v; }); swatches(threadPick, THREADS, 'thread', yarn, v => { yarn = v; });
  names.forEach(m => {
    const b = document.createElement('button'), c = document.createElement('canvas'); b.type = 'button'; c.dataset.icon = m.key; c.dataset.gold = '';
    b.append(c, m.name); b.onclick = () => { keep(); cells = preset(m.key); weave(); }; presets.append(b);
  });
  draw(); let w = board.clientWidth;
  new ResizeObserver(() => { if (board.clientWidth !== w) { w = board.clientWidth; draw(); } }).observe(board);
}
