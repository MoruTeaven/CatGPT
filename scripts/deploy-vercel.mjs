/**
 * 部署网页版到 Vercel：本地构建静态产物 → 写入纯静态 vercel.json → 部署。
 * 用法：node scripts/deploy-vercel.mjs [--prod]
 */
import { execSync } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'dist/web');
const prod = process.argv.includes('--prod');

function run(cmd, cwd = root) {
  execSync(cmd, { cwd, stdio: 'inherit', env: { ...process.env, CI: 'true' } });
}

console.log('[1/3] 构建网页版静态产物…');
run('pnpm --dir site build');

console.log('[2/3] 写入纯静态站点配置…');
mkdirSync(outDir, { recursive: true });
writeFileSync(
  resolve(outDir, 'vercel.json'),
  `${JSON.stringify({ outputDirectory: '.', framework: null }, null, 2)}\n`,
  'utf-8',
);

console.log('[3/3] 部署到 Vercel…');
run(`vercel deploy --yes${prod ? ' --prod' : ''}`, outDir);
