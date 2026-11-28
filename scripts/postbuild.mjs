// Post-build step for the static SPA.
//
// GitHub Pages needs two things the adapter-static output does not provide:
//   1. `index.html` at the root (the SPA shell is only emitted as `404.html`);
//   2. a `.nojekyll` marker so Jekyll does not ignore the `_app/` directory.
import { copyFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = 'build';
const shell = join(outDir, '404.html');

if (existsSync(shell)) {
	copyFileSync(shell, join(outDir, 'index.html'));
} else {
	console.warn('[postbuild] 404.html not found; skipping index.html copy');
}

writeFileSync(join(outDir, '.nojekyll'), '');
console.log('[postbuild] wrote index.html + .nojekyll');
