#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {pluginBundle, MARKET_ROOT, PLUGIN} from '../src/codex-plugin.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const MARKETPLACE = 'pennix-gpt-with-taste';

// Reuse the upstream assembler; installation, trust and recovery belong to Lifecycle.
export async function plan(root = ROOT) {
  const source = JSON.parse(await fs.readFile(path.join(root, 'pennix-source.json'), 'utf8'));
  const files = await pluginBundle(root);
  const marketplacePath = `${MARKET_ROOT}/.agents/plugins/marketplace.json`;
  const marketplace = JSON.parse(files.get(marketplacePath).toString('utf8'));
  marketplace.name = MARKETPLACE;
  files.set(marketplacePath, Buffer.from(JSON.stringify(marketplace, null, 2) + '\n'));
  for (const name of ['main', 'sub'])
    files.set(`prompts/gpt-with-taste/${name}.md`, await fs.readFile(path.join(root, `prompts/${name}.md`)));
  files.set('gpt-with-taste/LICENSE', await fs.readFile(path.join(root, 'LICENSE')));
  const manifest = JSON.parse(files.get(`${MARKET_ROOT}/plugins/${PLUGIN}/.codex-plugin/plugin.json`));
  return {
    schemaVersion: 1, component: 'gpt-with-taste', source,
    main: 'prompts/gpt-with-taste/main.md', sub: 'prompts/gpt-with-taste/sub.md',
    plugin: {id: `${PLUGIN}@${MARKETPLACE}`, marketplace: MARKETPLACE,
      root: MARKET_ROOT, version: manifest.version},
    files: [...files].sort(([a], [b]) => a.localeCompare(b)).map(([target, bytes]) => ({
      path: target, content: bytes.toString('utf8'),
      sha256: createHash('sha256').update(bytes).digest('hex'),
    })),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  if (process.argv.length !== 2) {
    console.error('Usage: node scripts/pennix-plan.mjs (read-only JSON; no installer actions)');
    process.exitCode = 2;
  } else {
    plan().then(value => console.log(JSON.stringify(value))).catch(error => {
      console.error(`Taste plan: ${error.message}`);
      process.exitCode = 1;
    });
  }
}
