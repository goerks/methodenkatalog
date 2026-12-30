// Stellt nur die Dateien zusammen, die die Webseite braucht, im Ordner dist/ (für Render und das ZIP).
// Aufruf: node tools/build.mjs && node tools/dist.mjs
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), DIST = join(ROOT, 'dist');
rmSync(DIST, {recursive: true, force: true});
mkdirSync(DIST);
for (const f of ['index.html', 'css', 'js', 'data', 'img']) cpSync(join(ROOT, f), join(DIST, f), {recursive: true});
console.log('dist/ erstellt');
