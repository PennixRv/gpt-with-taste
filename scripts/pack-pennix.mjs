#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = JSON.parse(await fs.readFile(path.join(root, 'pennix-source.json'), 'utf8'));
if (process.argv.length !== 2 || !/^\d+\.\d+\.\d+-pennix\.\d+$/.test(source.release))
  throw new Error('Run the fixed Linux release packager without arguments');
const git = (...args) => execFileSync('git', ['-C', root, ...args], {encoding: 'utf8', timeout: 30000}).trim();
const commit = git('rev-parse', 'HEAD');
if (!/^[a-f0-9]{40}$/.test(commit) || git('status', '--porcelain', '--untracked-files=all'))
  throw new Error('Release packaging requires a clean committed source');
const output = path.join(root, '.tmp/pennix-release');
await fs.mkdir(output, {recursive: true, mode: 0o700});
const staging = await fs.mkdtemp(path.join(output, 'stage-'));
const name = `gpt-with-taste-${source.release}`;
const target = path.join(staging, name);
const archive = path.join(output, `${name}.tar.gz`);
const members = [
  'LICENSE', 'package.json', 'pennix-source.json', 'scripts/pennix-plan.mjs',
  'src/codex-plugin.mjs', 'src/hooks-overlay.mjs',
  'hooks/steer.mjs', 'hooks/local-tools.mjs',
  'plugin/plugin.json', 'plugin/marketplace.json',
  ...['main', 'sub', 'user-steer', 'sub-steer', 'agent-steer'].map(name => `prompts/${name}.md`),
];
try {
  for (const member of members) {
    const from = path.join(root, member), to = path.join(target, member);
    if (!(await fs.lstat(from)).isFile()) throw new Error(`Release source must be a regular file: ${member}`);
    await fs.mkdir(path.dirname(to), {recursive: true, mode: 0o700});
    await fs.copyFile(from, to);
    await fs.chmod(to, 0o600);
  }
  await fs.writeFile(path.join(target, 'SOURCE.json'), JSON.stringify({
    ...source, repository: 'PennixRv/gpt-with-taste', commit,
  }, null, 2) + '\n', {mode: 0o600});
  execFileSync('tar', ['--sort=name', '--mtime=@0', '--owner=0', '--group=0', '--numeric-owner',
    '-czf', archive, '-C', staging, name], {timeout: 30000});
  const sha256 = createHash('sha256').update(await fs.readFile(archive)).digest('hex');
  const checksum = `${archive}.sha256`;
  await fs.writeFile(checksum, `${sha256}  ${path.basename(archive)}\n`);
  console.log(JSON.stringify({release: source.release, commit, archive, checksum, sha256}));
} finally {
  await fs.rm(staging, {recursive: true, force: true});
}
