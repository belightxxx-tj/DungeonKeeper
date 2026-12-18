import { mkdir, writeFile } from 'node:fs/promises';

const source = 'https://raw.githubusercontent.com/belightxxx-tj/DungeonKeeper/main/public/dungeonkeeper.html';
const response = await fetch(source, {
  headers: { 'user-agent': 'DungeonKeeper-Vercel-Build' },
});

if (!response.ok) {
  throw new Error(`Unable to fetch game workspace: HTTP ${response.status}`);
}

let html = await response.text();
if (!html.includes('DungeonKeeper') || !html.includes('id="nav"')) {
  throw new Error('Fetched game workspace failed integrity checks.');
}

// Ensure dynamically-rendered form controls have accessible names even when
// their visible text is supplied by the surrounding application template.
html = html.replace(/<(input|select|textarea)\b[^>]*>/gi, (tag) => {
  if (/\baria-label\s*=|\baria-labelledby\s*=|\bid\s*=/i.test(tag)) return tag;
  const lower = tag.toLowerCase();
  let label = 'Выбор параметра';
  if (lower.startsWith('<input')) {
    if (lower.includes('onlyconcentration')) label = 'Концентрация';
    else if (lower.includes('onlyritual')) label = 'Ритуал';
    else if (lower.includes('showfavs')) label = 'Только избранное';
    else label = tag.match(/placeholder="([^"]*)"/i)?.[1] || tag.match(/name="([^"]*)"/i)?.[1] || 'Поле ввода';
  } else if (lower.startsWith('<textarea')) {
    label = tag.match(/placeholder="([^"]*)"/i)?.[1] || tag.match(/name="([^"]*)"/i)?.[1] || 'Текстовое поле';
  } else if (lower.includes('monstertype')) label = 'Тип существа';
  else if (lower.includes('monstercr')) label = 'Уровень опасности';
  else if (lower.includes('spellability')) label = 'Характеристика заклинаний';
  else if (lower.includes('inspiration')) label = 'Вдохновение';
  else if (lower.includes('name="class"')) label = 'Класс персонажа';
  return tag.replace(/>$/, ` aria-label="${label.replace(/"/g, '&quot;')}">`);
});

await mkdir('public', { recursive: true });
await writeFile('public/dungeonkeeper.html', html, 'utf8');
console.log(`Prepared DungeonKeeper workspace (${html.length} characters).`);
