import { cp, mkdir, readFile, readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Commit the production output at the repository root for GitHub Pages
// (main branch, / root). Source files stay in website/.
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
await readFile(path.join(dist, 'index.html'));
const output = await readdir(dist);
if (!output.includes('assets')) throw new Error('Build assets are missing.');
await rm(path.join(root, 'assets'), { recursive: true, force: true });
await mkdir(path.join(root, 'assets'), { recursive: true });
for (const name of output) {
  await cp(path.join(dist, name), path.join(root, name), { recursive: true });
}
console.log('GitHub Pages files are ready at the repository root.');
