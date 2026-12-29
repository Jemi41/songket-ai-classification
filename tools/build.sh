#!/bin/sh
# Bundle the model runner. Needs: npm install
set -e
cd "$(dirname "$0")/.."
npx esbuild src/worker.js --bundle --minify --format=iife --target=es2020 --outfile=engine/worker.js --define:process.env.NODE_ENV=\"production\" --define:import.meta.url=undefined --external:fs --external:path --external:worker_threads --external:perf_hooks --external:os --external:crypto --external:util --external:string_decoder
cp node_modules/@tensorflow/tfjs-backend-wasm/dist/tfjs-backend-wasm*.wasm engine/
