# Local WebLLM Model Bundles

This directory hosts self-contained WebLLM model weights and WebGPU `.wasm` libraries served directly from `/models/llm/` by the local Node.js Express server and Vite dev server.

Run `npm run sync:llm` to download the desktop model (`Qwen2.5-0.5B-Instruct-q4f16_1-MLC`) or `npm run sync:llm:all` for both desktop and mobile models.

