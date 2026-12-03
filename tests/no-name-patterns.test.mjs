import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Names are calculated by derived definitions (a `handle`), and guidance lives in the type's own text. The name-pattern type and
// the naming pack are retired, so no pack's newest version may ship a name-pattern node or a plane for them.
const packs = new URL('../packs/', import.meta.url).pathname;
const semver = v => v.split('.').map(Number);
const newest = name =>
  readdirSync(join(packs, name))
    .filter(d => /^\d+\.\d+\.\d+$/.test(d))
    .sort((a, b) => {
      const [x, y] = [semver(a), semver(b)];
      return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
    })
    .at(-1);
const files = dir =>
  readdirSync(dir).flatMap(e => {
    const f = join(dir, e);
    return statSync(f).isDirectory() ? files(f) : f.endsWith('.md') ? [f] : [];
  });

for (const name of readdirSync(packs).filter(n => statSync(join(packs, n)).isDirectory() && n !== 'naming')) {
  test(`${name}: no name-pattern nodes and no dependency on the retired naming pack`, () => {
    const dir = join(packs, name, newest(name));
    for (const f of files(dir)) {
      const text = readFileSync(f, 'utf8');
      assert.doesNotMatch(text, /^type: name-pattern$/m, `${f} is a name-pattern node`);
      assert.doesNotMatch(text, /^ {2}- naming(@|$)/m, `${f} depends on the naming pack`);
    }
  });
}
