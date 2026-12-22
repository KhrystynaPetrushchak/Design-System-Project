// Fails when a component stylesheet holds a raw value or names a missing token.
import { globSync, readFileSync } from 'node:fs';

const tokens = readFileSync('src/tokens/generated/tokens.css', 'utf8');
const defined = new Set([...tokens.matchAll(/(--tsvit-[\w-]+):/g)].map((m) => m[1]));
const problems = [];
for (const file of globSync('src/{components,icons,styles}/**/*.css')) {
  const css = readFileSync(file, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  // Media queries cannot read custom properties, so breakpoints are written as numbers there.
  const values = css.replace(/@media \((min|max)-width: 1024px\)/g, '@media');
  for (const m of values.matchAll(/#[0-9a-f]{3,8}\b|\b(rgb|hsl)a?\(|\b\d*\.?\d+px\b/gi))
    problems.push(`${file}: raw value ${m[0]}`);
  for (const m of css.matchAll(/var\((--tsvit-[\w-]+)/g))
    if (!defined.has(m[1])) problems.push(`${file}: unknown token ${m[1]}`);
}
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('component styles use tokens only');
