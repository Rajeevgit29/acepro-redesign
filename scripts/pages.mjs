// GitHub Pages serves the site from /<repository>/ instead of the root,
// so every address that starts with "/" gets that folder in front.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dir, repo] = process.argv.slice(2);
if (!dir || !repo) throw new Error('Usage: node scripts/pages.mjs <folder> <repository>');
const base = `/${repo}`;

let files = 0;
for (const f of readdirSync(dir, { recursive: true })) {
  const path = join(dir, f), ext = extname(f);
  if (ext !== '.html' && ext !== '.css') continue;
  const old = readFileSync(path, 'utf8');
  const now = ext === '.css'
    ? old.replace(/url\((["']?)\/(?!\/)/g, `url($1${base}/`)
    : old.replace(/=(["'])\/(?!\/)/g, `=$1${base}/`).replace(/"u":"\/(?!\/)/g, `"u":"${base}/`);
  if (now !== old) { writeFileSync(path, now); files++; }
}
writeFileSync(join(dir, '.nojekyll'), ''); // otherwise Pages skips the _astro folder
console.log(`${files} files now point to ${base}/`);
