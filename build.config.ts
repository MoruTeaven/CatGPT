import { defineBuildConfig } from '@moruteaven/matchabuild';
import utoolsPlugin from '@moruteaven/matchabuild-plugin-utools';
import ztoolsPlugin from '@moruteaven/matchabuild-plugin-ztools';
import react from '@vitejs/plugin-react';

/**
 * catGPT 构建配置 —— 唯一真相源。
 * 一码三端：web / uTools / ZTools，都由 matcha build 统一编排。
 */
export default defineBuildConfig({
  app: {
    name: 'catgpt',
    displayName: 'CatGPT',
    versionFrom: 'package.json',
  },

  plugins: [utoolsPlugin, ztoolsPlugin],

  core: {
    root: 'core/src',
    alias: '@moruteaven/catgpt-core',
    mode: 'source',
  },

  outDir: 'dist',

  targets: {
    web: {
      runner: 'vite',
      dir: 'clients/web',
      outDir: 'dist/web',
      base: '/',
      plugins: [react()],
      env: { VITE_PLATFORM: 'web' },
      define: { __PLATFORM__: 'web' },
      port: 5187,
    },

    utools: {
      runner: 'utools',
      dir: 'clients/utools',
      outDir: 'dist/uTools',
      base: './',
      plugins: [react()],
      env: { VITE_PLATFORM: 'utools' },
      define: { __PLATFORM__: 'utools' },
      port: 5188,
      manifest: {
        kind: 'utools',
        copy: ['plugin.json', 'preload.js'],
        generate: { 'package.json': { type: 'commonjs' } },
        require: ['plugin.json', 'preload.js', 'logo.png'],
      },
      assets: ['core/assets/logo.png'],
    },

    ztools: {
      runner: 'ztools',
      dir: 'clients/ztools',
      outDir: 'dist/ZTools',
      base: './',
      plugins: [react()],
      env: { VITE_PLATFORM: 'ztools' },
      define: { __PLATFORM__: 'ztools' },
      port: 5189,
      manifest: {
        kind: 'ztools',
        copy: ['plugin.json', 'preload.js'],
        generate: { 'package.json': { type: 'commonjs' } },
        require: ['plugin.json', 'preload.js', 'logo.png'],
      },
      assets: ['core/assets/logo.png'],
    },
  },

  gates: {
    enabled: ['manifest-integrity', 'no-core-leak', 'env-leak', 'bom', 'shared-ui-cross-platform'],
  },

  // @ts-expect-error matchabuild 的 BuildConfig 类型尚未声明 selfcheck（见 mocha 看板 t-mxh4yrxr）
  selfcheck: {
    release: {
      // SemVer：允许 -dev.N 等预发布标识（文档路径，待 matchabuild 修复生效）
      versionPattern: '^\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?$',
    },
    checks: {
      // 当前实现实际读取的路径（checkVersionFormat 的 opt.pattern）
      'release.version-format': {
        pattern: '^\\d+\\.\\d+\\.\\d+(?:-[0-9A-Za-z.-]+)?$',
      },
    },
  },
});
