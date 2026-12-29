# Songket Motif Classifier

Show it a close-up of Terengganu songket and a neural network names the motif. Final year project by Ahmad Najmi bin Mahari, Universiti Teknikal Malaysia Melaka (UTeM), supervised by Professor Madya Dr Nurulfajar bin Abd Manap.

**Website:** https://jemi41.github.io/songket-ai-classification/

Everything runs in the visitor's browser, so there is no server and photos stay on their device.

## Results

Tested on 79 photos the networks had not seen.

| Network | Accuracy | Macro F1-score |
|---|---|---|
| **EfficientNetB0** | **91.14%** | **0.9000** |
| ResNet50V2 | 83.54% | 0.8234 |
| InceptionV3 | 77.22% | 0.7677 |
| DenseNet121 | 77.22% | 0.7528 |
| MobileNetV2 | 69.62% | 0.6904 |

In these tests the mask settings were chosen from each photo's known motif. On the website the motif is unknown, so the visitor chooses the shape instead, and a new photo may do worse.

## Files

| File | What it does |
|---|---|
| `index.html`, `style.css`, `site.js` | The page |
| `mask.js` | Photo preparation: resize, find the thread, dim the cloth. Matches the training notebook. |
| `loom.js` | The drawing loom |
| `weave.js`, `motifs.js` | Draws the motifs as woven thread, from Najmi's Illustrator drawings |
| `results.js` | Test results from the training run |
| `src/` | Runs the networks. `npm run build` bundles it into `engine/`. |
| `models/` | The five trained networks, made by `tools/convert.py` |
| `media/` | Songket photos |

## Run it on your computer

```
npm start
```

Then open http://localhost:8000. To change the code in `src/`, run `npm install` and `npm run build` first. Run `python3 tools/stamp.py` before publishing, so visitors do not get old files from their browser's cache. `npm test` checks the photo preparation against OpenCV.

## Credits

Songket and guidance: Terengganu Songket. Dataset verification: Lembaga Muzium Negeri Terengganu. Runs on [TensorFlow.js](https://www.tensorflow.org/js) (Apache 2.0). Fonts: Hepta Slab and Figtree (SIL Open Font License).
