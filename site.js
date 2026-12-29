import { cloth, hem, icon, weaveIn } from './weave.js';
import { SIZE } from './mask.js';
import { RESULTS } from './results.js';

const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
const pct = v => v > .995 ? 'over 99%' : v < .01 ? 'under 1%' : Math.round(v * 100) + '%';

/* In the order the networks use. */
const MOTIFS = [
  { key: 'peria', name: 'Biji Peria', english: 'Bitter gourd seed', about: 'A fruit motif based on the bitter gourd, Momordica charantia. It is a long, solid oval, and none of the other seven shares that outline.' },
  { key: 'cermai', name: 'Bunga Cermai', english: 'Star gooseberry flower', about: 'A compact diamond with an open centre. Its form differs between Pahang and Terengganu weaving.' },
  { key: 'empat', name: 'Bunga Pecah Empat', english: 'Flower split in four', about: 'Four separate petals around an empty centre. It is also known as Bunga Kenanga.' },
  { key: 'lapan', name: 'Bunga Pecah Lapan', english: 'Flower split in eight', about: 'An eight-part burst that stands for a star. It is counted among the cosmos motifs, with the sun.' },
  { key: 'tanjung', name: 'Bunga Tanjung', english: 'Spanish cherry flower', about: 'A flower motif based on Mimusops elengi. Four stepped corners sit around a small centre and never touch it.' },
  { key: 'cendawan', name: 'Cendawan', english: 'Mushroom', about: 'Four mushroom caps face outward from one centre, with small squares between them. It is the same from every side.' },
  { key: 'rebung', name: 'Pucuk Rebung', english: 'Bamboo shoot', about: 'A tall triangle, usually woven in rows on the head panel of a sarong. The band across the top of this page is made of it.' },
  { key: 'manggis', name: 'Tampuk Manggis', english: 'Mangosteen calyx', about: 'Based on the base of the mangosteen, and close to an eight-petal flower. That makes it easy to confuse with Bunga Pecah Lapan.' },
];
const best = RESULTS[0].name;

/* Hero ------------------------------------------------------------------- */
cloth($('cloth'), $('cloth-label'), {
  name: k => MOTIFS.find(m => m.key === k).name,
  go: k => { show(MOTIFS.findIndex(m => m.key === k)); $('motifs').scrollIntoView(); },
});
hem($('hem'));

/* The networks run in a worker so the page never freezes. ----------------- */
let worker, count = 0; const waiting = new Map();
function ask(job, data = {}, progress) {
  if (!worker) {
    worker = new Worker(new URL('engine/worker.js', import.meta.url));
    worker.onmessage = ({ data: d }) => {
      const w = waiting.get(d.id); if (!w) return;
      if (d.progress != null) return w.progress?.(d.progress);
      waiting.delete(d.id); d.ok ? w.yes(d) : w.no(new Error(d.error));
    };
    worker.onerror = () => { waiting.forEach(w => w.no(new Error('The network could not start'))); waiting.clear(); worker = null; loaded.clear(); };
  }
  return new Promise((yes, no) => { const id = ++count; waiting.set(id, { yes, no, progress }); worker.postMessage({ id, job, ...data }); });
}
const loaded = new Map();
function load(name, progress) {
  if (!loaded.has(name)) {
    const p = ask('load', { name, bytes: RESULTS.find(r => r.name === name).bytes }, progress);
    loaded.set(name, p); p.catch(() => loaded.delete(name));
  }
  return loaded.get(name);
}

/* Photo frame ------------------------------------------------------------- */
const frame = $('frame'), view = $('photo'), pen = view.getContext('2d'), zoom = $('zoom');
let img = null, x = 0, y = 0, sample = null, later;
const side = () => Math.min(img.width, img.height) / zoom.value; // the visible square, in photo pixels
function draw() {
  const s = side();
  x = Math.min(Math.max(x, 0), img.width - s); y = Math.min(Math.max(y, 0), img.height - s);
  pen.imageSmoothingQuality = 'high';
  pen.drawImage(img, x, y, s, s, 0, 0, view.width, view.height);
}
function changed(wait = 450) { draw(); clearTimeout(later); later = setTimeout(check, wait); }
function moved() { sample = null; mark(); changed(); }
function use(bitmap, from = null) {
  img = bitmap; sample = from; zoom.value = 1;
  x = (img.width - side()) / 2; y = (img.height - side()) / 2;
  $('empty').hidden = true; zoom.parentElement.hidden = false; frame.classList.add('full');
  setShape(from === 6 ? 'triangle' : 'centred'); mark(); $('ask').disabled = true; changed(0);
  const seen = $('answer').getBoundingClientRect(); // on a phone the answer may be off screen
  if (seen.bottom < 80 || seen.top > innerHeight - 80) (from == null ? frame : $('answer')).scrollIntoView({ block: 'start' });
}
function zoomTo(v) { const s = side(); zoom.value = v; const d = (s - side()) / 2; x += d; y += d; moved(); }
let shown = 1;
zoom.oninput = () => { const v = +zoom.value; zoom.value = shown; zoomTo(v); shown = v; };
const fingers = new Map(); let pinch = 0;
frame.onpointerdown = e => { if (!img) return; frame.setPointerCapture(e.pointerId); fingers.set(e.pointerId, e); pinch = 0; };
frame.onpointermove = e => {
  const was = fingers.get(e.pointerId); if (!was) return;
  fingers.set(e.pointerId, e);
  if (fingers.size === 2) {
    const [a, b] = [...fingers.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
    if (pinch) { zoomTo(Math.min(6, Math.max(1, zoom.value * d / pinch))); shown = +zoom.value; }
    pinch = d; return;
  }
  if (e.clientX === was.clientX && e.clientY === was.clientY) return;
  const k = side() / frame.clientWidth;
  x -= (e.clientX - was.clientX) * k; y -= (e.clientY - was.clientY) * k; moved();
};
frame.onpointerup = frame.onpointercancel = e => { fingers.delete(e.pointerId); pinch = 0; };
frame.onkeydown = e => {
  if (!img) return;
  const s = side() * .04, k = { ArrowLeft: [-s, 0], ArrowRight: [s, 0], ArrowUp: [0, -s], ArrowDown: [0, s] }[e.key];
  if (k) { x += k[0]; y += k[1]; moved(); } else if (e.key === '+' || e.key === '=') zoomTo(Math.min(6, +zoom.value * 1.1));
  else if (e.key === '-') zoomTo(Math.max(1, zoom.value / 1.1)); else return;
  shown = +zoom.value; e.preventDefault();
};

async function open(file) {
  if (!file) return;
  try { use(await createImageBitmap(file, { imageOrientation: 'from-image' })); shown = 1; }
  catch { say(el('h3', { textContent: 'That file could not be opened' }), el('p', { textContent: 'Use a JPG, PNG or WebP photo. On an iPhone, a screenshot of the photo works too.' })); }
}
$('file').onchange = $('camera').onchange = e => { open(e.target.files[0]); e.target.value = ''; };
frame.ondragover = e => { e.preventDefault(); frame.classList.add('over'); };
frame.ondragleave = () => frame.classList.remove('over');
frame.ondrop = e => { e.preventDefault(); frame.classList.remove('over'); open(e.dataTransfer.files[0]); };
addEventListener('paste', e => { const f = [...e.clipboardData.files][0]; if (f?.type.startsWith('image/')) open(f); });

const shapes = [...document.querySelectorAll('[name=shape]')];
const shape = () => shapes.find(s => s.checked).value;
function setShape(v) { shapes.forEach(s => s.checked = s.value === v); frame.classList.toggle('triangle', v === 'triangle'); }
shapes.forEach(s => s.onchange = () => { setShape(s.value); if (img) check(); });

MOTIFS.forEach((m, i) => {
  const b = el('button', { type: 'button', onclick: async () => { b.setAttribute('aria-busy', 'true'); try { use(await createImageBitmap(await (await fetch(`media/test-${m.key}.jpg`)).blob()), i); shown = 1; } finally { b.removeAttribute('aria-busy'); } } },
    el('img', { src: `media/test-${m.key}.jpg`, alt: '', loading: 'lazy', width: 160, height: 160 }), el('span', { textContent: m.name }));
  $('samples').append(b);
});
const mark = () => [...$('samples').children].forEach((b, i) => b.setAttribute('aria-pressed', i === sample));

/* Checking ---------------------------------------------------------------- */
let turn = 0, now = null;
const say = (...kids) => $('answer').replaceChildren(...kids);
async function check() {
  const me = ++turn, sh = shape(), s = side(), from = sample;
  const n = Math.round(Math.min(s, 1024)), c = el('canvas', { width: n, height: n }), p = c.getContext('2d', { willReadFrequently: true });
  p.imageSmoothingQuality = 'high'; p.drawImage(img, x, y, s, s, 0, 0, n, n);
  $('panel').hidden = true; $('vote').textContent = ''; $('ask').hidden = false; $('ask').disabled = true;
  try {
    await ask('photo', { pixels: p.getImageData(0, 0, n, n).data, w: n, h: n });
    const looks = await ask('prepare', { shape: sh });
    if (me !== turn) return;
    $('deeper').hidden = false; paint(looks);
    if (!now) {
      const bar = el('progress', { max: 1, value: 0 }), note = el('p', { textContent: 'Downloading the network, 8 MB' });
      say(el('div', { className: 'waiting' }, el('h3', { textContent: 'Getting ready' }), note, bar));
      await load(best, v => { bar.value = v; if (v >= 1) note.textContent = 'Starting the network'; });
      if (me !== turn) return;
    }
    const r = await ask('predict', { name: best, shape: sh });
    // The mask matters most for Pucuk Rebung, so look again with the triangle before answering.
    const other = sh === 'centred' ? await ask('predict', { name: best, shape: 'triangle' }) : null;
    if (me !== turn) return;
    now = { ...r, shape: sh, top: top(r.scores), me };
    answer(now, from, other && top(other.scores) === 6 && now.top !== 6 && other.scores[6] > .5);
    $('ask').disabled = false;
    heat(looks, now);
  } catch (e) {
    if (me !== turn) return;
    say(el('div', { className: 'waiting' }, el('h3', { textContent: 'The network did not load' }), el('p', { textContent: `${e.message}. Check your connection and try again.` }), el('button', { className: 'button', type: 'button', textContent: 'Try again', onclick: check })));
  }
}
const top = a => a.indexOf(Math.max(...a));

function answer({ scores, top: t, ms }, from, maybeTriangle) {
  const m = MOTIFS[t], sure = scores[t], weave = el('canvas', { className: 'answer-weave' });
  weave.setAttribute('role', 'img'); weave.setAttribute('aria-label', `Drawing of ${m.name}`);
  const order = scores.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]).slice(0, 3);
  const bars = el('ol', { className: 'top3' }, ...order.map(([v, i]) => {
    const li = el('li', {}, el('span', { textContent: MOTIFS[i].name }), el('b', { textContent: pct(v) })); li.style.setProperty('--v', v); return li; }));
  const kids = [weave, el('h3', { className: 'verdict', textContent: m.name }), el('p', { className: 'english', textContent: m.english })];
  if (from != null) kids.push(el('p', { className: from === t ? 'truth right' : 'truth wrong', textContent: from === t ? 'Correct.' : `Wrong. This is ${MOTIFS[from].name}.` }));
  else if (sure < .6) kids.push(el('p', { className: 'truth', textContent: 'The network is not sure. Fill the square with one whole motif and try again.' }));
  if (maybeTriangle && from == null) kids.push(el('div', { className: 'hint' }, el('p', { textContent: 'Is the motif a tall triangle? Then this could be Pucuk Rebung.' }),
    el('button', { type: 'button', textContent: 'Yes, it is a tall triangle', onclick: () => { setShape('triangle'); check(); } })));
  kids.push(bars, el('p', { className: 'fine', textContent: `${best}, ${Math.round(ms)} ms on this device. The percentages show how strongly the network leans towards each motif, not how often it is right.` }),
    el('a', { href: '#motifs', textContent: `More about ${m.name}`, onclick: () => show(t) }));
  say(...kids); weaveIn(weave, m.key);
}

function pixels(id, get) {
  const c = $(id).getContext('2d'), d = c.createImageData(SIZE, SIZE);
  for (let i = 0; i < SIZE * SIZE; i++) { const [r, g, b] = get(i); d.data.set([r, g, b, 255], i * 4); }
  c.putImageData(d, 0, 0);
}
function paint({ photo, score, mask, dimmed }) {
  pixels('s-photo', i => photo.subarray(i * 3, i * 3 + 3));
  pixels('s-score', i => [score[i], score[i], score[i]]);
  pixels('s-mask', i => mask[i] ? [255, 255, 255] : [0, 0, 0]);
  pixels('s-dim', i => dimmed.subarray(i * 3, i * 3 + 3));
}
async function heat({ photo }, { shape, top: winner, me }) {
  const f = $('heat-figure'), text = $('heat-text');
  f.hidden = false; f.classList.add('busy'); text.textContent = 'Working out which pixels mattered';
  pixels('s-heat', i => { const g = (photo[i * 3] + photo[i * 3 + 1] + photo[i * 3 + 2]) / 9; return [g, g, g]; });
  try {
    const { map } = await ask('saliency', { name: best, shape, winner });
    if (me !== turn) return;
    // Dark violet to gold to white, over a grey copy of the photo.
    pixels('s-heat', i => {
      const g = (photo[i * 3] + photo[i * 3 + 1] + photo[i * 3 + 2]) / 3, v = map[i], a = Math.min(1, v * 1.15) * .85;
      const h = v < .5 ? [35 + v * 2 * 192, 16 + v * 2 * 60, 90 - v * 2 * 40] : [227 + (v - .5) * 56, 76 + (v - .5) * 300, 50 + (v - .5) * 100];
      return h.map(q => g * .55 * (1 - a) + q * a);
    });
    text.textContent = 'Saliency map: changing the bright areas would change the answer most';
  } catch { if (me === turn) f.hidden = true; }
  f.classList.remove('busy');
}

/* All five networks ------------------------------------------------------- */
$('rest-size').textContent = Math.round(RESULTS.slice(1).reduce((s, r) => s + r.bytes, 0) / 1e6);
$('ask').onclick = async () => {
  const mine = now, body = $('panel').tBodies[0]; $('ask').hidden = true; $('panel').hidden = false; body.replaceChildren();
  const rows = RESULTS.map(r => { const tr = el('tr', {}, el('th', { scope: 'row', textContent: r.name }), el('td', { colSpan: 3 }, el('progress', { max: 1, value: 0 }))); body.append(tr); return tr; });
  const votes = [];
  for (const [i, r] of RESULTS.entries()) {
    try {
      await load(r.name, v => { const p = rows[i].querySelector('progress'); if (p) p.value = v; });
      const a = r.name === best ? mine : await ask('predict', { name: r.name, shape: mine.shape });
      if (mine.me !== turn) return;
      const t = top(a.scores); votes.push(t);
      rows[i].replaceChildren(rows[i].firstChild, el('td', { textContent: MOTIFS[t].name }), el('td', { textContent: pct(a.scores[t]) }), el('td', { textContent: `${Math.round(a.ms)} ms` }));
    } catch (e) { if (mine.me !== turn) return; rows[i].replaceChildren(rows[i].firstChild, el('td', { colSpan: 3, textContent: `Did not load. ${e.message}.` })); }
  }
  const same = votes.filter(v => v === mine.top).length;
  $('vote').textContent = same === votes.length ? `All ${votes.length} agree on ${MOTIFS[mine.top].name}.` : `${same} of ${votes.length} say ${MOTIFS[mine.top].name}.`;
};

/* Motifs ------------------------------------------------------------------ */
const tabs = MOTIFS.map((m, i) => {
  const c = el('canvas'), b = el('button', { type: 'button', id: 'tab-' + m.key, onclick: () => show(i) }, c, el('span', { textContent: m.name }));
  b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'motif'); $('picker').append(b); return b;
});
$('picker').onkeydown = e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
  e.preventDefault(); const i = (tabs.indexOf(document.activeElement) + d + 8) % 8; show(i); tabs[i].focus();
};
let current = 0;
function show(i) {
  const m = MOTIFS[current = i], n = RESULTS[0].confusion[i], total = n.reduce((a, b) => a + b);
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
  $('motif').setAttribute('aria-labelledby', 'tab-' + m.key);
  $('motif-name').textContent = m.name; $('motif-english').textContent = m.english; $('motif-about').textContent = m.about;
  $('motif-score').textContent = n[i] === total ? `${best} named all ${total} test photos of this motif correctly.` : `${best} named ${n[i]} of ${total} test photos of this motif correctly.`;
  $('motif-cloth').src = `media/cloth-${m.key}.jpg`; $('motif-cloth').alt = `${m.name} woven in songket`;
  $('motif-weave').setAttribute('aria-label', `Drawing of ${m.name}`); weaveIn($('motif-weave'), m.key);
}

/* Results ----------------------------------------------------------------- */
const pick = RESULTS.map((r, i) => {
  const b = el('button', { type: 'button', onclick: () => choose(i) }, el('span', { className: 'net', textContent: r.name }), el('span', { className: 'bar' }), el('b', { textContent: (r.accuracy * 100).toFixed(2) + '%' }), el('small', { textContent: `${r.right} of 79` }));
  b.style.setProperty('--v', r.accuracy); b.setAttribute('role', 'radio'); $('bars').append(b); return b;
});
$('bars').onkeydown = e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); const i = (pick.indexOf(document.activeElement) + d + 5) % 5; choose(i); pick[i].focus(); };
const short = MOTIFS.map(m => m.name.replace('Bunga ', '')); // column and row labels have to fit a phone
function choose(i) {
  const r = RESULTS[i]; pick.forEach((b, j) => { b.setAttribute('aria-checked', i === j); b.tabIndex = i === j ? 0 : -1; });
  $('matrix-title').textContent = `${79 - r.right} mistakes by ${r.name}`;
  const wrong = r.confusion.flatMap((row, a) => row.map((n, b) => [n, a, b])).filter(([, a, b]) => a !== b).sort((p, q) => q[0] - p[0])[0];
  $('matrix-text').textContent = wrong[0] > 1 ? `Read across from the real motif. Its most common mistake was calling ${MOTIFS[wrong[1]].name} ${MOTIFS[wrong[2]].name}, ${wrong[0]} times.` : 'Read across from the real motif. It never made the same mistake twice.';
  $('matrix').replaceChildren(
    el('thead', {}, el('tr', {}, el('td'), ...short.map(s => el('th', { scope: 'col' }, el('span', { textContent: s }))))),
    el('tbody', {}, ...r.confusion.map((row, a) => el('tr', {}, el('th', { scope: 'row', textContent: short[a] }), ...row.map((n, b) => { const td = el('td', { textContent: n || '', className: !n ? '' : a === b ? 'hit' : 'miss' }); if (n) td.title = `${n} photos of ${MOTIFS[a].name} named ${MOTIFS[b].name}`; return td; })))));
}
const mean = i => RESULTS.reduce((s, r) => s + r.motifF1[i], 0) / 5;
$('f1').append(
  el('thead', {}, el('tr', {}, el('td'), ...RESULTS.map(r => el('th', { scope: 'col' }, el('span', { textContent: r.name }))))),
  el('tbody', {}, ...MOTIFS.map((m, i) => i).sort((a, b) => mean(b) - mean(a)).map(i => el('tr', {}, el('th', { scope: 'row', textContent: MOTIFS[i].name }), ...RESULTS.map(r => {
    const v = r.motifF1[i], td = el('td', { textContent: v.toFixed(2) }), k = Math.max(0, (v - .4) / .6);
    td.style.background = `color-mix(in oklab, #3a1f8a ${Math.round(k * 100)}%, #e9e4f6)`; td.style.color = k > .45 ? '#fff' : '#1c0d49'; return td; })))));
choose(0);

/* Small drawings need their size, so draw them once fonts and layout are in. */
function icons() {
  document.querySelectorAll('[data-icon]').forEach(c => icon(c, c.dataset.icon, { color: '#3a1f8a' }));
  tabs.forEach((t, i) => icon(t.firstChild, MOTIFS[i].key));
}
show(0); icons();
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth === width) return; width = innerWidth; icons(); icon($('motif-weave'), MOTIFS[current].key); const w = document.querySelector('.answer-weave'); if (w && now) icon(w, MOTIFS[now.top].key); });
