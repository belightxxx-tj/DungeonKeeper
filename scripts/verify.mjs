import { readFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { Script } from 'node:vm';

const root = process.cwd();
const required = [
  'app/page.tsx', 'app/layout.tsx', 'components/WorkspaceFrame.tsx',
  'public/dungeonkeeper.html', 'index.html', 'app.js',
  'data/spells.json', 'data/monsters.json', 'data/conditions.json',
  'LICENSE-SRD.txt', 'next.config.mjs', 'package.json'
];
const missing = required.filter((file) => !existsSync(join(root, file)));
if (missing.length) throw new Error(`Missing required files: ${missing.join(', ')}`);

const readJson = (file) => JSON.parse(readFileSync(join(root, file), 'utf8'));
const datasets = {
  SPELLS: readJson('data/spells.json'),
  MONSTERS: readJson('data/monsters.json'),
  CONDITIONS: readJson('data/conditions.json'),
};

const html = readFileSync(join(root, 'public/dungeonkeeper.html'), 'utf8');
const standalone = readFileSync(join(root, 'index.html'), 'utf8');
if (html !== standalone) throw new Error('index.html and public/dungeonkeeper.html are out of sync.');
if (!html.includes('<html') || !html.includes('</html>') || !html.includes('id="nav"')) {
  throw new Error('The embedded workspace HTML is incomplete.');
}

const controls = [...html.matchAll(/<(input|select|textarea)\b[^>]*>/gi)].map(([tag]) => tag);
const unnamedControls = controls.filter((tag) => !/\baria-label\s*=|\baria-labelledby\s*=|\bid\s*=/i.test(tag));
if (unnamedControls.length) {
  throw new Error(`Found ${unnamedControls.length} form controls without an accessible name.`);
}

for (const [name, expected] of Object.entries(datasets)) {
  const match = html.match(new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*(\\[.*?\\]);`, 's'));
  if (!match) throw new Error(`Embedded dataset ${name} was not found.`);
  const actual = JSON.parse(match[1]);
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    throw new Error(`Embedded ${name} data differs from data/${name.toLowerCase()}.json.`);
  }
}

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script\s*>/gi)];
if (scripts.length === 0) throw new Error('No inline application script found in workspace HTML.');
for (const [index, match] of scripts.entries()) {
  new Script(match[1], { filename: `public/dungeonkeeper.html:inline-script-${index}` });
}

const jsCheck = spawnSync(process.execPath, ['--check', 'app.js'], { cwd: root, stdio: 'inherit' });
if (jsCheck.status !== 0) process.exit(jsCheck.status ?? 1);

console.log('DungeonKeeper verification passed: required files, JSON, embedded data parity, HTML copies, inline JS syntax, app.js syntax.');
