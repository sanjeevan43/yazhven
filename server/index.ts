import 'dotenv/config';
import { existsSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import cors from 'cors';
import express, { type Request, type Response } from 'express';
import contactHandler from '../api/contact.ts';

const LOCAL_MODELS_DIR = resolve(process.cwd(), 'local-models');

async function getBundledModels(): Promise<string[]> {
  try {
    const entries = await readdir(LOCAL_MODELS_DIR, { withFileTypes: true });
    return entries
      .filter(
        (entry) =>
          entry.isDirectory() &&
          entry.name !== 'libs' &&
          existsSync(resolve(LOCAL_MODELS_DIR, entry.name, 'mlc-chat-config.json')),
      )
      .map((entry) => entry.name)
      .sort();
  } catch {
    return [];
  }
}

export function createPortfolioServer() {
  const app = express();

  app.use(cors());
  app.use(express.json({ limit: '1mb' }));

  // Serve self-hosted WebLLM weights & WebGPU WASM runtimes from local codebase
  if (existsSync(LOCAL_MODELS_DIR)) {
    app.use('/models/llm', (req, _res, next) => {
      if (req.url.includes('/resolve/main/')) {
        req.url = req.url.replace('/resolve/main/', '/');
      }
      next();
    });
    app.use(
      '/models/llm',
      express.static(LOCAL_MODELS_DIR, {
        maxAge: '365d',
        immutable: true,
        setHeaders(res, filePath) {
          if (filePath.endsWith('.wasm')) {
            res.setHeader('Content-Type', 'application/wasm');
          }
        },
      }),
    );
  }

  app.get('/api/health', async (_req: Request, res: Response) => {
    const bundledModels = await getBundledModels();
    res.json({
      ok: true,
      service: 'yazhven-portfolio-api',
      stack: ['Node.js', 'Google Stitch MCP', 'Spline MCP', 'Framer Motion'],
      emailConfigured: Boolean(process.env.RESEND_API_KEY),
      bundledModels,
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/llm/status', async (_req: Request, res: Response) => {
    const bundledModels = await getBundledModels();
    res.json({
      selfHosted: bundledModels.length > 0,
      bundledModels,
      basePath: '/models/llm',
    });
  });

  app.all('/api/contact', async (req: Request, res: Response) => {
    await contactHandler(req, res);
  });

  return app;
}

const port = Number(process.env.PORT ?? 4000);
const isEntrypoint =
  process.argv[1]?.endsWith('index.ts') || process.argv[1]?.endsWith('index.js');

if (isEntrypoint) {
  const app = createPortfolioServer();
  app.listen(port, () => {
    console.log(`[yazhven-api] Node.js Express server running on http://localhost:${port}`);
  });
}
