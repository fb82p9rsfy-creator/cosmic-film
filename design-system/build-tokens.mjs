// Builds tokens.css from tokens.json. No dependencies: `node design-system/build-tokens.mjs`
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = dirname(fileURLToPath(import.meta.url));
const t = JSON.parse(readFileSync(join(dir, 'tokens.json'), 'utf8'));
const themes = t.color.themes.map((th) => th.id);
const first = themes[0];

const resolve = (value, theme) => {
  const v = typeof value === 'string' ? value : value[theme] ?? value[first];
  const alias = /^\{(.+)\}$/.exec(v);
  return alias ? `var(--${alias[1]})` : v;
};
const perTheme = (theme, isFirst) =>
  [...t.color.tokens, ...(t.shadow?.tokens ?? [])]
    .filter((tok) => isFirst || typeof tok.value !== 'string')
    .map((tok) => `  --${tok.name}: ${resolve(tok.value, theme)};`)
    .join('\n');

let css = `/* ${t.name} — generated from tokens.json by build-tokens.mjs. Do not edit by hand. */\n\n`;
css += `:root, [data-theme="${first}"] {\n${perTheme(first, true)}\n}\n\n`;
for (const theme of themes.slice(1)) css += `[data-theme="${theme}"] {\n${perTheme(theme, false)}\n}\n\n`;

const flat = ['spacing', 'radius', 'stroke']
  .flatMap((fam) => t[fam]?.tokens ?? [])
  .map((tok) => `  --${tok.name}: ${tok.value};`);
const fonts = Object.entries(t.type.families).map(([k, v]) => `  --font-${k}: ${v};`);
css += `:root {\n${[...flat, ...fonts].join('\n')}\n}\n\n`;

for (const group of t.type.groups) {
  for (const s of group.styles) {
    const decl = [
      `font-family: var(--font-${s.family ?? group.family})`,
      `font-size: ${s.fontSize}`,
      `line-height: ${s.lineHeight}`,
      `font-weight: ${s.fontWeight}`,
      s.letterSpacing && `letter-spacing: ${s.letterSpacing}`,
    ].filter(Boolean);
    css += `.ir-${s.name} { ${decl.join('; ')}; }\n`;
  }
}
writeFileSync(join(dir, 'tokens.css'), css);
console.log('wrote tokens.css');
