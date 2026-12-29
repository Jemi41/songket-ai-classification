import { cloth, band, icon, size, weaveIn } from './weave.js?v=502e8055';
import { loom } from './loom.js?v=502e8055';
import { SIZE, prepare, resize } from './mask.js?v=502e8055';
import { RESULTS } from './results.js?v=502e8055';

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
  go: k => visit(MOTIFS.findIndex(m => m.key === k)),
});
document.querySelectorAll('[data-band]').forEach(band);

/* The menu: a thread shows how far down the page you are. */
const links = [...document.querySelectorAll('.bar-nav div a')];
function progress() {
  const h = document.documentElement; $('weft').style.transform = `scaleX(${h.scrollTop / Math.max(1, h.scrollHeight - innerHeight)})`;
  document.querySelector('.bar-nav').classList.toggle('off-hero', h.scrollTop > 40);
  const here = links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < innerHeight * .4).pop();
  if (here !== progress.here) {
    progress.here = here; links.forEach(a => a === here ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
    if (here) here.parentElement.scrollTo({ left: here.offsetLeft - 60, behavior: 'smooth' });
  }
}
addEventListener('scroll', progress, { passive: true }); progress();

/* The networks run in a worker so the page never freezes. ----------------- */
function runner(lost) {
  let worker, count = 0; const waiting = new Map();
  const stop = why => { worker?.terminate(); worker = null; waiting.forEach(w => w.no(new Error(why))); waiting.clear(); lost?.(); };
  const ask = (job, data = {}, progress) => {
    if (!worker) {
      worker = new Worker(new URL('engine/worker.js?v=502e8055', import.meta.url));
      worker.onmessage = ({ data: d }) => {
        const w = waiting.get(d.id); if (!w) return;
        if (d.progress != null) return w.progress?.(d.progress);
        waiting.delete(d.id); d.ok ? w.yes(d) : w.no(new Error(d.error));
      };
      worker.onerror = () => stop('The network could not start');
    }
    return new Promise((yes, no) => { const id = ++count; waiting.set(id, { yes, no, progress }); worker.postMessage({ id, job, ...data }); });
  };
  return { ask, stop, busy: () => waiting.size > 0 };
}
const loaded = new Map(), { ask } = runner(() => loaded.clear());
// The saliency map is slow without a graphics card, so it gets its own worker and is dropped when a new photo arrives.
const mapper = runner();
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
  if (mapper.busy()) mapper.stop('Replaced by a newer photo');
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
    el('a', { href: '#motifs', textContent: `More about ${m.name}`, onclick: e => { e.preventDefault(); visit(t); } }));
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
    await new Promise(r => setTimeout(r, 500)); if (me !== turn) return;
    await mapper.ask('load', { name: best, bytes: RESULTS[0].bytes }); if (me !== turn) return;
    const { map } = await mapper.ask('saliency', { name: best, shape, winner, photo });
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
  const c = el('canvas'), b = el('button', { type: 'button', id: 'tab-' + m.key, onclick: () => pinned() ? visit(i) : show(i) }, c, el('span', { textContent: m.name }));
  b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'motif'); $('picker').append(b); return b;
});
$('picker').onkeydown = e => {
  const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
  e.preventDefault(); const i = (tabs.indexOf(document.activeElement) + d + 8) % 8; pinned() ? visit(i) : show(i); tabs[i].focus({ preventScroll: true });
};
let current = 0;
function show(i, weave = true) {
  const m = MOTIFS[current = i], n = RESULTS[0].confusion[i], total = n.reduce((a, b) => a + b);
  tabs.forEach((t, j) => { t.setAttribute('aria-selected', i === j); t.tabIndex = i === j ? 0 : -1; });
  $('motif').setAttribute('aria-labelledby', 'tab-' + m.key);
  $('motif-name').textContent = m.name; $('motif-english').textContent = m.english; $('motif-about').textContent = m.about;
  $('motif-score').textContent = n[i] === total ? `${best} named all ${total} test photos of this motif correctly.` : `${best} named ${n[i]} of ${total} test photos of this motif correctly.`;
  $('motif-cloth').src = `media/cloth-${m.key}.jpg`; $('motif-cloth').alt = `${m.name} woven in songket`;
  $('motif-weave').setAttribute('aria-label', `Drawing of ${m.name}`); if (weave) weaveIn($('motif-weave'), m.key);
}

/* On a large screen the motifs stay put while scrolling weaves one after another. */
const track = $('motifs'), big = matchMedia('(min-width: 981px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)');
const pinned = () => big.matches, room = () => track.offsetHeight - innerHeight;
const pageTop = e => e.getBoundingClientRect().top + scrollY;
function visit(i) {
  if (!pinned()) { show(i); track.scrollIntoView(); return; }
  scrollTo({ top: pageTop(track) + room() * (i + .62) / 8 });
}
let woven = '';
function follow() {
  if (!pinned()) { woven = ''; return; }
  const p = Math.max(0, Math.min(7.999, -track.getBoundingClientRect().top / room() * 8)), i = Math.floor(p), n = size(MOTIFS[i].key)[1];
  const rows = Math.ceil(n * Math.min(1, (p - i) / .5 + (i ? 0 : .35))), now = i + ':' + rows; // the first is part woven on arrival
  if (now === woven) return; woven = now;
  if (i !== current) show(i, false);
  $('motif-weave').job = null; icon($('motif-weave'), MOTIFS[i].key, { rows });
}
addEventListener('scroll', follow, { passive: true });

/* On a phone the motif weaves itself when it comes into view. */
new IntersectionObserver(([e]) => { if (e.isIntersecting && !pinned()) weaveIn($('motif-weave'), MOTIFS[current].key); }, { threshold: .35 }).observe($('motif-weave'));

/* The hero drifts apart as it leaves. */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) addEventListener('scroll', () => {
  const y = Math.min(scrollY, 1000); if (y === hero.y) return; hero.y = y;
  hero.text.style.transform = `translateY(${y * .38}px)`; hero.text.style.opacity = 1 - y / 520; $('cloth').style.transform = `translateY(${y * .16}px)`;
}, { passive: true });
const hero = { text: document.querySelector('.hero-text'), y: 0 };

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
  $('pair').replaceChildren();
  const wrong = r.confusion.flatMap((row, a) => row.map((n, b) => [n, a, b])).filter(([, a, b]) => a !== b).sort((p, q) => q[0] - p[0])[0];
  $('matrix-text').textContent = wrong[0] > 1 ? `Read across from the real motif, and choose a mistake to compare the two. Its most common mistake was calling ${MOTIFS[wrong[1]].name} ${MOTIFS[wrong[2]].name}, ${wrong[0]} times.` : 'Read across from the real motif, and choose a mistake to compare the two. It never made the same mistake twice.';
  $('matrix').replaceChildren(
    el('thead', {}, el('tr', {}, el('td'), ...short.map(s => el('th', { scope: 'col' }, el('span', { textContent: s }))))),
    el('tbody', {}, ...r.confusion.map((row, a) => el('tr', {}, el('th', { scope: 'row', textContent: short[a] }), ...row.map((n, b) => { const td = el('td', { textContent: n || '', className: !n ? '' : a === b ? 'hit' : 'miss' }); if (n && a !== b) td.replaceChildren(el('button', { type: 'button', textContent: n, ariaLabel: `${n} ${MOTIFS[a].name} named ${MOTIFS[b].name}`, onclick: () => pair(a, b, n) })); return td; })))));
}
/* Two motifs side by side, to show why they get mixed up. */
function pair(a, b, n) {
  const card = (i, role) => { const c = el('canvas'); requestAnimationFrame(() => weaveIn(c, MOTIFS[i].key, 600)); return el('figure', {}, c, el('figcaption', {}, el('small', { textContent: role }), el('b', { textContent: MOTIFS[i].name }))); };
  $('pair').replaceChildren(card(a, n > 1 ? `${n} photos of` : '1 photo of'), card(b, n > 1 ? 'were named' : 'was named'));
}
const mean = i => RESULTS.reduce((s, r) => s + r.motifF1[i], 0) / 5;
$('f1').append(
  el('thead', {}, el('tr', {}, el('td'), ...RESULTS.map(r => el('th', { scope: 'col' }, el('span', { textContent: r.name }))))),
  el('tbody', {}, ...MOTIFS.map((m, i) => i).sort((a, b) => mean(b) - mean(a)).map(i => el('tr', {}, el('th', { scope: 'row', textContent: MOTIFS[i].name }), ...RESULTS.map(r => {
    const v = r.motifF1[i], td = el('td', { textContent: v.toFixed(2) }), k = Math.max(0, (v - .4) / .6);
    td.style.background = `color-mix(in oklab, #3a1f8a ${Math.round(k * 100)}%, #e9e4f6)`; td.style.color = k > .45 ? '#fff' : '#1c0d49'; return td; })))));
choose(0);
/* The bars grow the first time they are seen. */
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { $('bars').classList.add('grown'); o.disconnect(); } }, { threshold: .4 }).observe($('bars'));

/* Loom -------------------------------------------------------------------- */
loom({ board: $('board'), cloth: $('length'), mirror: $('mirror'), eraser: $('eraser'), undo: $('undo'), clear: $('clear'), save: $('save'), clothPick: $('cloths'), threadPick: $('threads'), presets: $('presets'), names: MOTIFS });

/* Quiz -------------------------------------------------------------------- */
const NETWORK = [0, 1, 2, 3, 2, 5, 6, 5]; // what EfficientNetB0 answers for media/test-*.jpg on this page
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
$('quiz-go').onclick = quiz;
function quiz() {
  const order = shuffle(MOTIFS.keys()), marks = []; let me = 0, net = 0;
  const board = el('ol', { className: 'marks' }, ...order.map(() => el('li')));
  const next = n => {
    if (n === 8) return end();
    const real = order[n], choices = shuffle([real, ...shuffle([...MOTIFS.keys()].filter(i => i !== real)).slice(0, 3)]);
    const said = el('p', { className: 'said' }), go = el('button', { className: 'button', type: 'button', textContent: n === 7 ? 'See the result' : 'Next photo', hidden: true, onclick: () => next(n + 1) });
    const list = el('div', { className: 'choices' }, ...choices.map(i => {
      const c = el('canvas'), b = el('button', { type: 'button' }, c, el('span', { textContent: MOTIFS[i].name }));
      b.dataset.i = i; requestAnimationFrame(() => icon(c, MOTIFS[i].key));
      b.onclick = () => {
        const mine = i === real, its = NETWORK[real] === real; me += mine; net += its; marks.push([mine, its]);
        list.querySelectorAll('button').forEach(x => { x.disabled = true; if (+x.dataset.i === real) x.classList.add('real'); });
        if (!mine) b.classList.add('missed'); weaveIn(list.querySelector('.real canvas'), MOTIFS[real].key, 600);
        said.textContent = `${mine ? 'Yes' : 'No'}, this is ${MOTIFS[real].name}. The network ${its ? 'got it right' : `said ${MOTIFS[NETWORK[real]].name}`}.`;
        tally(); go.hidden = false; go.focus({ preventScroll: true });
        const r = go.getBoundingClientRect(); if (r.bottom > innerHeight) scrollBy({ top: r.bottom - innerHeight + 24, behavior: 'smooth' });
      };
      return b;
    }));
    said.setAttribute('aria-live', 'polite');
    $('round').replaceChildren(el('div', { className: 'quiz-board' },
      el('img', { src: `media/test-${MOTIFS[real].key}.jpg`, alt: 'Which motif is woven here?', width: 616, height: 616 }),
      el('div', {}, el('h3', { textContent: `Photo ${n + 1} of 8. Which motif is this?` }), list, said, go)), el('div', { className: 'tally' }, el('p', { id: 'score' }), board));
    tally(); if (n) $('round').scrollIntoView({ block: 'nearest' });
  };
  const tally = () => {
    $('score').textContent = `You ${me}, network ${net}`;
    [...board.children].forEach((li, i) => { const m = marks[i]; li.className = !m ? '' : m[0] ? 'yes' : 'no'; li.ariaLabel = !m ? 'Not answered' : m[0] ? 'You were right' : 'You were wrong'; });
  };
  const end = () => {
    const line = me > net ? 'You beat the network' : me === net ? 'You tied with the network' : 'The network wins this time', c = el('canvas', { className: 'prize' });
    $('round').replaceChildren(c, el('h3', { className: 'verdict', textContent: line }), el('p', { textContent: `You named ${me} of 8 and the network named ${net}. ${me === 8 ? 'It mixed up Bunga Tanjung and Tampuk Manggis, and you did not.' : 'Look through the eight motifs above and try again.'}` }),
      el('button', { className: 'button', type: 'button', textContent: 'Play again', onclick: quiz }));
    requestAnimationFrame(() => weaveIn(c, me > net ? 'lapan' : 'cermai', 1200));
  };
  next(0);
}

/* The method, step by step as you scroll ----------------------------------- */
(async () => {
  const pic = el('img', { src: 'media/test-cendawan.jpg' }); await pic.decode();
  const c = el('canvas', { width: pic.naturalWidth, height: pic.naturalHeight }).getContext('2d'); c.drawImage(pic, 0, 0);
  const small = resize(c.getImageData(0, 0, pic.naturalWidth, pic.naturalHeight).data, pic.naturalWidth, pic.naturalHeight), r = prepare(small);
  const layer = get => { const k = el('canvas', { width: SIZE, height: SIZE }), g = k.getContext('2d'), d = g.createImageData(SIZE, SIZE); for (let i = 0; i < SIZE * SIZE; i++) d.data.set([...get(i), 255], i * 4); g.putImageData(d, 0, 0); return k; };
  const at = (a, i) => a.subarray(i * 3, i * 3 + 3), looks = [layer(i => at(small, i)), layer(i => Array(3).fill(r.score[i])), layer(i => Array(3).fill(r.mask[i] * 255)), layer(i => at(r.dimmed, i))];
  const stage = $('stage'), g = stage.getContext('2d'), steps = [...$('story').querySelectorAll('li')], W = stage.width; let was = -1;
  g.imageSmoothingQuality = 'high';
  function scroll() {
    // The step whose middle is nearest the reading line, and how far it has been read.
    const line = innerWidth > 760 ? innerHeight * .5 : innerHeight * .74, y = steps.map(s => { const b = s.getBoundingClientRect(); return b.top + Math.min(b.height / 2, 90); });
    let p = 0; for (let i = 1; i < 5; i++) p = y[i] <= line ? i : y[i - 1] <= line ? i - 1 + (line - y[i - 1]) / (y[i] - y[i - 1]) : p;
    p = Math.round(p * 200) / 200; if (p === was) return; was = p;
    const n = Math.min(4, Math.floor(p + .5)); steps.forEach((s, i) => s.classList.toggle('now', i === n));
    // A weft thread wipes from one look to the next, bottom to top.
    const from = Math.min(3, Math.floor(p)), k = from === 3 ? 0 : Math.max(0, Math.min(1, (p - from - .25) / .5));
    g.drawImage(looks[from], 0, 0, W, W);
    if (k > 0) { const cut = W * (1 - k), s = SIZE * (1 - k); g.drawImage(looks[from + 1], 0, s, SIZE, SIZE - s, 0, cut, W, W - cut); if (k < 1) { g.fillStyle = '#e3bf58'; g.fillRect(0, cut - 2, W, 4); } }
    const a = Math.max(0, Math.min(1, (p - 3.3) / .5));
    if (a > 0) {
      g.globalAlpha = a; g.fillStyle = '#e3bf58'; g.fillRect(0, W - 150, W, 150); g.fillStyle = '#1c0d49';
      g.font = '600 52px "Hepta Slab"'; g.fillText('Cendawan', 34, W - 82); g.font = '500 29px Figtree'; g.fillText('over 99%', 36, W - 36); g.globalAlpha = 1;
    }
  }
  addEventListener('scroll', scroll, { passive: true }); addEventListener('resize', () => { was = -1; scroll(); }); document.fonts.ready.then(() => { was = -1; scroll(); });
})();

/* Small drawings need their size, so draw them once fonts and layout are in. */
function icons() {
  document.querySelectorAll('[data-icon]').forEach(c => icon(c, c.dataset.icon, 'gold' in c.dataset ? {} : { color: '#3a1f8a' }));
  tabs.forEach((t, i) => icon(t.firstChild, MOTIFS[i].key));
}
show(0, !pinned()); icons(); follow();
let width = innerWidth;
addEventListener('resize', () => { if (innerWidth === width) return; width = innerWidth; icons(); woven = ''; pinned() ? follow() : icon($('motif-weave'), MOTIFS[current].key); const w = document.querySelector('.answer-weave'); if (w && now) icon(w, MOTIFS[now.top].key); });
