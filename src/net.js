// Runs a network from models/<name>.json (a list of steps) and models/<name>.bin (its weights).
import * as tf from '@tensorflow/tfjs-core';

export function build(graph, half) {
  const all = fromHalf(half), W = new Map();
  graph.nodes.forEach((n, i) => {
    if (n.w) W.set(i, n.w.map(([at, shape]) => tf.tensor(all.subarray(at, at + shape.reduce((a, b) => a * b, 1)), shape)));
  });
  return { graph, W, dispose() { for (const ws of W.values()) ws.forEach(t => t.dispose()); } };
}

/* x: [1, 224, 224, 3], pixel values 0 to 255. Returns the eight scores before softmax. */
export function run({ graph, W }, x) {
  const out = [], uses = graph.nodes.map(() => 0);
  graph.nodes.forEach(n => n.i.forEach(i => uses[i]++));
  graph.nodes.forEach((n, i) => {
    const a = n.i.map(j => out[j]), w = W.get(i);
    out[i] = step(n, a, w, x);
  });
  return out[out.length - 1];
}
function step(n, [a, b], w, x) {
  switch (n.op) {
    case 'input': return x;
    case 'conv': return tf.fused.conv2d({ x: a, filter: w[0], strides: n.s, pad: n.p, bias: w[1] });
    case 'dw': return tf.fused.depthwiseConv2d({ x: a, filter: w[0], strides: n.s, pad: n.p, bias: w[1] });
    case 'affine': return tf.add(tf.mul(a, w[0]), w[1]);
    case 'act': return ACT[n.f](a);
    case 'pad': return tf.pad(a, [[0, 0], ...n.p, [0, 0]]);
    case 'max': return tf.maxPool(a, n.k, n.s, n.p);
    case 'avg': return tf.avgPool(a, n.k, n.s, n.p);
    case 'gap': return tf.mean(a, [1, 2]);
    case 'reshape': return tf.reshape(a, [-1, ...n.s]);
    case 'add': return tf.add(a, b);
    case 'mul': return tf.mul(a, b);
    case 'con': return tf.concat(arguments[1], 3);
    case 'dense': return tf.add(tf.matMul(a, w[0]), w[1]);
  }
  throw new Error('Unknown step ' + n.op);
}
const ACT = {
  relu: a => tf.relu(a), relu6: a => tf.relu6(a), sigmoid: a => tf.sigmoid(a),
  silu: a => tf.mul(a, tf.sigmoid(a)), swish: a => tf.mul(a, tf.sigmoid(a)),
};

/* How strongly each pixel changes the winning score: the size of the gradient, smoothed over 15 pixels. */
export function saliency(net, x, winner) {
  return tf.tidy(() => {
    const g = tf.grad(v => tf.sum(tf.mul(tf.softmax(run(net, v)), tf.oneHot([winner], 8))))(x);
    const s = tf.avgPool(tf.mean(tf.abs(g), 3, true), 15, 1, 'same');
    return tf.reshape(tf.div(s, tf.max(s)), [-1]);
  });
}

function fromHalf(h) {
  const out = new Float32Array(h.length);
  for (let i = 0; i < h.length; i++) {
    const v = h[i], s = v & 0x8000 ? -1 : 1, e = (v >> 10) & 31, m = v & 1023;
    out[i] = s * (e ? 2 ** (e - 15) * (1 + m / 1024) : m * 2 ** -24);
  }
  return out;
}
