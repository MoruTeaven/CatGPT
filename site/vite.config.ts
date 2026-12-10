import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

/**
 * CatGPT 缃戦〉鐗堢殑鐙珛鏋勫缓閰嶇疆銆? * 鐩存帴澶嶇敤 core/ 涓?packages/ui-dom/ 鐨勬簮鐮侊紝閫氳繃 alias 瑙ｆ瀽锛? * 涓嶄緷璧栨湰鍦?matchabuild鈥斺€斿叕寮€浠撳簱 clone 鍚庡嵆鍙瀯寤恒€? */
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
      // 婧愮爜浣嶄簬浠撳簱鍏跺畠鍖呬腑锛屼絾渚濊禆鍙鍦?site/node_modules锛?      // 鐢ㄦ鍒欑簿纭尮閰嶅寘鍚嶆湰韬紙淇濈暀 react-dom/client 绛夊瓙璺緞锛夛紝
      // 璁?Vite 浠庡浐瀹氫綅缃В鏋愯繖浜涚涓夋柟渚濊禆銆?      { find: /^react(\/.*)?$/, replacement: path.resolve(dir, 'node_modules/react') + '$1' },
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

