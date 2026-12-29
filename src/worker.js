import '@tensorflow/tfjs-core/dist/register_all_gradients';
import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-webgl';
import { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';
import { build, run, saliency } from './net.js';
import { prepare, resize, SIZE } from '../mask.js';

setWasmPaths(new URL('./', self.location).href);
const nets = new Map(), ready = tf.setBackend('wasm').then(() => tf.ready());
let photo = null, queue = Promise.resolve();

self.onmessage = ({ data }) => {
  // One job at a time: switching between the processor and the graphics card is shared state.
  queue = queue.then(() => jobs[data.job](data)).then(
    (r) => self.postMessage({ id: data.id, ok: true, ...r }),
    (e) => self.postMessage({ id: data.id, ok: false, error: String(e && e.message || e) }));
};

const jobs = {
  photo({ pixels, w, h }) { photo = resize(pixels, w, h); return {}; },
  prepare({ shape }) { const { score, mask, dimmed, kept } = prepare(photo, shape); return { photo, score, mask, dimmed, kept }; },
  async load({ id, name, bytes }) {
    await ready;
    if (nets.has(name)) return {};
    const [graph, res] = await Promise.all([
      fetch(new URL(`../models/${name}.json`, self.location)).then(ok).then(r => r.json()),
      fetch(new URL(`../models/${name}.bin`, self.location)).then(ok)]);
    const buf = new Uint8Array(bytes), reader = res.body.getReader();
    let at = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (at + value.length > bytes) throw new Error('The model file has the wrong size');
      buf.set(value, at); at += value.length;
      self.postMessage({ id, progress: at / bytes });
    }
    if (at !== bytes) throw new Error('The download stopped early');
    await tf.setBackend('wasm');
    nets.set(name, build(graph, new Uint16Array(buf.buffer)));
    return {};
  },
  async predict({ name, shape }) {
    await ready; await tf.setBackend('wasm');
    const start = performance.now();
    const t = tf.tidy(() => tf.softmax(run(nets.get(name), input(shape))));
    const scores = Array.from(await t.data()); t.dispose();
    return { scores, ms: performance.now() - start };
  },
  async saliency({ name, shape, winner, photo: from }) {
    photo = from;
    if (!await tf.setBackend('webgl')) throw new Error('No graphics acceleration');
    try {
      const x = input(shape), t = saliency(nets.get(name), x, winner), map = await t.data();
      x.dispose(); t.dispose();
      if (!map.every(Number.isFinite)) throw new Error('The graphics card is not precise enough');
      return { map };
    } finally { await tf.setBackend('wasm'); }
  },
};
const input = shape => tf.tensor(Float32Array.from(prepare(photo, shape).dimmed), [1, SIZE, SIZE, 3]);
const ok = r => { if (!r.ok) throw new Error(`Download failed (${r.status})`); return r; };
