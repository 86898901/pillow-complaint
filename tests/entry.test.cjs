const assert = require('node:assert/strict');
const { promisify } = require('node:util');
const execFile = promisify(require('node:child_process').execFile);
const { mkdtempSync, readFileSync, rmSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

const root = join(__dirname, '..');

async function run(t) {
  const temp = mkdtempSync(join(__dirname, 'run-'));
  t.after(() => rmSync(temp, { recursive: true, force: true }));
  const output = join(temp, 'nested', 'out');
  const { stdout } = await execFile(process.execPath, [join(root, 'main.ts')], {
    env: { ...process.env, OUTPUT_DIR: output },
    encoding: 'utf8',
  });
  return { stdout, file: readFileSync(join(output, 'entry.txt'), 'utf8') };
}

test('creates the output directory and writes exactly what it prints', async (t) => {
  const { stdout, file } = await run(t);
  assert.equal(file, stdout);
  assert.ok(file.length > 0);
});

test('entry is one sentence on one line without links or handles', async (t) => {
  const { file } = await run(t);
  assert.match(file, /^[A-Z][^.?!\r\n\u2028\u2029]*[.?!]\n?$/u);
  assert.doesNotMatch(file, /@|:\/\/|www\.|\b[\w-]+\.[a-z]{2,}\b/i);
});

test('README quotes the submitted line', async (t) => {
  const { file } = await run(t);
  const lines = readFileSync(join(root, 'README.md'), 'utf8').split('\n');
  assert.ok(lines.includes('> ' + file.trimEnd()));
});
