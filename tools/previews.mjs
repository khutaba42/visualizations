// Saves the pictures drawn by previews.html as public/<category>/<folder>/preview.png (960x540).
//
//   node tools/previews.mjs            all demos
//   node tools/previews.mjs inversion  only the folders named
//
// Needs a network connection (for the fonts) and Google Chrome; set CHROME to use another Chromium browser.

import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { promisify } from 'node:util';

const here = dirname(fileURLToPath(import.meta.url)), page = join(here, 'previews.html');
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const all = [...readFileSync(page, 'utf8').matchAll(/^ {2}'([a-z]+\/[a-z0-9-]+)'\(/gm)].map(m => m[1]);
const only = process.argv.slice(2), chosen = all.filter(d => !only.length || only.some(o => d.endsWith(o)));
if (!chosen.length) throw new Error(`No demo matches: ${only.join(', ')}`);

const queue = [...chosen];
await Promise.all([1, 2, 3, 4].map(async () => {
  for (let dir; (dir = queue.shift());) {
    const out = join(here, '..', 'public', dir), profile = mkdtempSync(join(tmpdir(), 'previews-'));
    if (!existsSync(join(out, 'index.html'))) throw new Error(`No demo at public/${dir}`);
    const { stderr } = await promisify(execFile)(chrome, ['--headless', '--enable-logging=stderr', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=960,540', `--user-data-dir=${profile}`,
      '--virtual-time-budget=8000', `--screenshot=${join(out, 'preview.png')}`, `${pathToFileURL(page)}#${dir}`], { timeout: 60000 });
    rmSync(profile, { recursive: true, force: true });
    const error = stderr.match(/Uncaught.*/); if (error) throw new Error(`${dir}: ${error[0]}`);
    console.log(`public/${dir}/preview.png`);
  }
}));
