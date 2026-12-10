import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

/**
 * CatGPT 网页版的独立构建配置。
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
    alias: [
      { find: /^@moruteaven\/catgpt-core$/, replacement: path.resolve(dir, '../core/src/index.ts') },
      { find: /^@moruteaven\/catgpt-ui-dom$/, replacement: path.resolve(dir, '../packages/ui-dom/src/index.tsx') },
      // 源码位于仓库其它包中，但依赖只装在 site/node_modules；
      // 用正则精确匹配包名本身（保留 react-dom/client 等子路径），
      // 让 Vite 从固定位置解析这些第三方依赖。
      { find: /^react(\/.*)?$/, replacement: path.resolve(dir, 'node_modules/react') + '$1' },
      { find: /^react-dom(\/.*)?$/, replacement: path.resolve(dir, 'node_modules/react-dom') + '$1' },
      { find: /^lucide-react$/, replacement: path.resolve(dir, 'node_modules/lucide-react') },
      { find: /^@assistant-ui\/react$/, replacement: path.resolve(dir, 'node_modules/@assistant-ui/react') },
    ],
  },
  build: {
    outDir: path.resolve(dir, '../dist/web'),
    emptyOutDir: true,
    target: 'es2022',
  },
});
