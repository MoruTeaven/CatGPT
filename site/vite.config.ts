import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

/**
 * 喵 GPT 网页版的独立构建配置。
 * 直接复用 core/ 与 packages/ui-dom/ 的源码，通过 alias 解析，
 * 不依赖本地 matchabuild——公开仓库 clone 后即可构建。
 */
export default defineConfig({
  root: dir,
  base: './',
  plugins: [react()],
  define: {
    __APP_VERSION__: JSON.stringify('0.1.0-dev.1'),
    __PLATFORM__: JSON.stringify('web'),
  },
  resolve: {
    alias: {
      '@moruteaven/catgpt-core': path.resolve(dir, '../core/src/index.ts'),
      '@moruteaven/catgpt-ui-dom': path.resolve(dir, '../packages/ui-dom/src/index.tsx'),
    },
  },
  build: {
    outDir: path.resolve(dir, '../dist/web'),
    emptyOutDir: true,
    target: 'es2022',
  },
});
