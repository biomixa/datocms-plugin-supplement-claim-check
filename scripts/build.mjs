import { build } from 'esbuild';
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
rmSync('dist', { recursive: true, force: true }); mkdirSync('dist');
await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'esm', target: 'es2020', outfile: 'dist/main.js' });
cpSync('src/style.css', 'dist/style.css');
writeFileSync('dist/index.html', '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Supplement Claim Check</title><link rel="stylesheet" href="./style.css"></head><body><div id="root"></div><script type="module" src="./main.js"></script></body></html>\n');
