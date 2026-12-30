import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {plan} from './pennix-plan.mjs';
import {pluginBundle, MARKET_ROOT} from '../src/codex-plugin.mjs';
import {ROUTES} from '../src/hooks-overlay.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
test('read-only plan reuses the complete native bundle and keeps upstream installer identity separate', async () => {
  const first = await plan(root);
  assert.deepEqual(await plan(root), first);
  assert.equal(first.plugin.id, 'gpt-with-taste@pennix-gpt-with-taste');
  assert.equal(first.plugin.version, JSON.parse(await fs.readFile(path.join(root, 'plugin/plugin.json'), 'utf8')).version);
  assert.equal(first.files.length, 11);
  assert.equal(new Set(first.files.map(file => file.path)).size, 11);
  const files = new Map(first.files.map(file => [file.path, file]));
  for (const file of first.files) {
    assert.ok(!path.isAbsolute(file.path) && !file.path.split('/').includes('..'));
    assert.equal(createHash('sha256').update(file.content).digest('hex'), file.sha256);
  }
  const upstream = await pluginBundle(root);
  const market = `${MARKET_ROOT}/.agents/plugins/marketplace.json`;
  assert.equal(JSON.parse(upstream.get(market)).name, 'gpt-with-taste-local');
  assert.equal(JSON.parse(files.get(market).content).name, first.plugin.marketplace);
  for (const [name, bytes] of upstream)
    if (name !== market) assert.equal(files.get(name).content, bytes.toString('utf8'));
  const hooks = JSON.parse(files.get(`${MARKET_ROOT}/plugins/gpt-with-taste/hooks/hooks.json`).content).hooks;
  assert.deepEqual(Object.keys(hooks), ROUTES.map(route => route.event));
  assert.equal(hooks.PostToolUse[0].matcher, ROUTES[2].matcher);
  for (const name of ['main', 'sub'])
    assert.equal(files.get(first[name]).content, await fs.readFile(path.join(root, `prompts/${name}.md`), 'utf8'));
  assert.equal(files.get('gpt-with-taste/LICENSE').content, await fs.readFile(path.join(root, 'LICENSE'), 'utf8'));
});

test('CLI produces only data and rejects install-like arguments without writing a receipt', async () => {
  const receipt = path.join(root, '.gpt-with-taste/install-receipt.json');
  const before = await fs.readFile(receipt).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  const args = [path.join(root, 'scripts/pennix-plan.mjs')];
  const result = spawnSync(process.execPath, args, {cwd: root, encoding: 'utf8'});
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), await plan(root));
  const rejected = spawnSync(process.execPath, [...args, '--install'], {cwd: root, encoding: 'utf8'});
  assert.equal(rejected.status, 2);
  assert.equal(rejected.stdout, '');
  const after = await fs.readFile(receipt).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return null;
  });
  assert.deepEqual(after, before);
});
