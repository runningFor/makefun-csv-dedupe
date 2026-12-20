import { mkdirSync, writeFileSync } from 'node:fs';

// Judged-text entry: writes the main.mjs program below to /output/entry.txt.
const program = `import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const name = readdirSync('/input').find((n) => n.endsWith('.in'));
const lines = readFileSync('/input/' + name, 'utf8').split('\n');
if (lines.at(-1) === '') lines.pop(); // ignore a single trailing empty line

const seen = new Set();
const out = lines.length ? [lines[0]] : []; // header once, unchanged
for (let i = 1; i < lines.length; i++) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    out.push(line);
  }
}
writeFileSync('/output/' + name.replace(/\.in$/, '.out'),
  out.length ? out.join('\n') + '\n' : '');
`;
mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', program);
