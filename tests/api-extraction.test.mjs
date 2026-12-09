import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const upstream = path.resolve('workspace/rs2b0t');

test('API extraction reports a public runtime/declaration contract', { skip: !fs.existsSync(upstream) }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'rs2b2t-api-'));
  const out = path.join(dir, 'api.json');
  const result = spawnSync(process.execPath, ['tools/extraction/extract-api.mjs', upstream, out], {
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  const api = JSON.parse(fs.readFileSync(out, 'utf8'));
  assert.equal(api.stats.runtimeExports, api.stats.publicExports);
  assert.equal(api.stats.runtimeDrift, 0);
  assert.ok(api.stats.abiOnly > 0);
  assert.ok(api.exports.some(entry => entry.name === 'defineBot'));
  assert.ok(!api.exports.some(entry => entry.name === 'BUILD_INFO'));
});
