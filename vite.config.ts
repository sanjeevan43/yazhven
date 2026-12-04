import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

function serveLocalLlmPlugin(): Plugin {
  const localModelsDir = path.resolve(__dirname, './local-models');

  const middleware = (req: any, res: any, next: any) => {
    const rawUrl = req.url?.split('?')[0];
    if (!rawUrl || !rawUrl.startsWith('/models/llm/')) {
      next();
      return;
    }

    const relative = rawUrl.slice('/models/llm/'.length).replace('/resolve/main/', '/');
    const safePath = path.normalize(relative).replace(/^(\.\.(\/|\\|$))+/, '');
    const filePath = path.resolve(localModelsDir, safePath);

    if (!filePath.startsWith(localModelsDir) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.statusCode = 404;
      res.end('Not found');
      return;
    }

    if (filePath.endsWith('.wasm')) {
      res.setHeader('Content-Type', 'application/wasm');
    } else if (filePath.endsWith('.json')) {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
    } else if (filePath.endsWith('.txt')) {
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    } else {
      res.setHeader('Content-Type', 'application/octet-stream');
    }

    const stat = fs.statSync(filePath);
    res.setHeader('Content-Length', stat.size);
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');

    if (req.method === 'HEAD') {
      res.statusCode = 200;
      res.end();
      return;
    }

    fs.createReadStream(filePath).pipe(res);
  };

  return {
    name: 'serve-local-llm-models',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveLocalLlmPlugin()],
  assetsInclude: ['**/*.glb', '**/*.gltf', '**/*.splinecode'],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:4000',
        changeOrigin: true,
      },
    },
  },
  optimizeDeps: {
    include: ['three', '@react-three/fiber', '@react-three/drei'],
  },
  build: {
    chunkSizeWarningLimit: 1500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('@mlc-ai/web-llm')) {
            return 'webllm-vendor';
          }
          if (id.includes('@splinetool')) {
            return 'spline-vendor';
          }
          if (id.includes('three') || id.includes('@react-three')) {
            return 'three-vendor';
          }
          if (
            id.includes('node_modules/react') ||
            id.includes('node_modules/react-dom') ||
            id.includes('node_modules/react-router') ||
            id.includes('node_modules/framer-motion')
          ) {
            return 'framework-vendor';
          }
        },
      },
    },
  },
  // @ts-ignore
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
});
