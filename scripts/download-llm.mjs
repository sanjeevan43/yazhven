import { createWriteStream } from 'node:fs';
import { mkdir, stat } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';

const MODELS = {
  desktop: {
    id: 'Qwen2.5-0.5B-Instruct-q4f16_1-MLC',
    wasmUrl:
      'https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/main/web-llm-models/v0_2_86/base/Qwen2-0.5B-Instruct-q4f16_1_cs1k-webgpu.wasm',
    wasmFile: 'Qwen2-0.5B-Instruct-q4f16_1_cs1k-webgpu.wasm',
  },
  mobile: {
    id: 'SmolLM2-135M-Instruct-q0f16-MLC',
    wasmUrl:
      'https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/main/web-llm-models/v0_2_86/base/SmolLM2-135M-Instruct-q0f16_cs1k-webgpu.wasm',
    wasmFile: 'SmolLM2-135M-Instruct-q0f16_cs1k-webgpu.wasm',
  },
};

const ROOT = resolve(process.cwd(), 'local-models');

async function fileMatchesSize(filePath, expectedBytes) {
  try {
    const info = await stat(filePath);
    if (!expectedBytes) return info.size > 0;
    return info.size === expectedBytes;
  } catch {
    return false;
  }
}

async function downloadFile(url, destPath, expectedBytes) {
  if (await fileMatchesSize(destPath, expectedBytes)) {
    console.log(`  [skip] ${destPath}`);
    return;
  }

  await mkdir(dirname(destPath), { recursive: true });
  const res = await fetch(url);
  if (!res.ok || !res.body) {
    throw new Error(`Failed to fetch ${url}: HTTP ${res.status}`);
  }

  const nodeStream = Readable.fromWeb(res.body);
  await pipeline(nodeStream, createWriteStream(destPath));
  console.log(`  [saved] ${destPath}`);
}

async function downloadModel(spec) {
  console.log(`\nSyncing local LLM: ${spec.id}`);
  const modelDir = resolve(ROOT, spec.id);
  const treeUrl = `https://huggingface.co/api/models/mlc-ai/${spec.id}/tree/main`;
  const treeRes = await fetch(treeUrl);
  if (!treeRes.ok) {
    throw new Error(`Could not list HuggingFace tree for ${spec.id}: HTTP ${treeRes.status}`);
  }

  const entries = await treeRes.json();
  const runtimeFiles = entries.filter(
    (entry) =>
      entry.type === 'file' &&
      !entry.path.startsWith('.') &&
      entry.path !== 'README.md',
  );

  for (const file of runtimeFiles) {
    const rawUrl = `https://huggingface.co/mlc-ai/${spec.id}/resolve/main/${file.path}`;
    await downloadFile(rawUrl, resolve(modelDir, file.path), file.size);
  }

  await downloadFile(spec.wasmUrl, resolve(ROOT, 'libs', spec.wasmFile));
  console.log(`Completed local LLM bundle for ${spec.id}`);
}

const includeAll = process.argv.includes('--all');
const targets = includeAll ? [MODELS.desktop, MODELS.mobile] : [MODELS.desktop];

for (const target of targets) {
  await downloadModel(target);
}

