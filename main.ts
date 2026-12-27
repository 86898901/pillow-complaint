const { randomUUID } = require('node:crypto');
const { mkdirSync, renameSync, rmSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const entry = 'You drool on me for four hours, then flip me so I marinate evenly.\n';
const outputDir = process.env.OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
const temporary = join(outputDir, `.entry-${randomUUID()}.tmp`);
try {
  writeFileSync(temporary, entry, { flag: 'wx' });
  renameSync(temporary, join(outputDir, 'entry.txt'));
} finally {
  rmSync(temporary, { force: true });
}
process.stdout.write(entry);
