// Adapted from nb-codex-main/src/toml-overlay.mjs (MIT).
// Copyright (c) 2026 X-T-E-R. See ../LICENSE.
// This slice manages only top-level model_instructions_file.
import {scanKey} from '../vendor/recipe-switch/src/vendor/toml-key.mjs';

export function scanToml(text) {
  const {lines, newline, hasBom, sectionEnd, assignment} = scanKey(text, [], 'model_instructions_file');
  return {lines, newline, hasBom, firstHeader: sectionEnd, assignment};
}

export function keyLine(text) {
  const doc = scanToml(text);
  return doc.assignment ? doc.lines[doc.assignment.index] : null;
}
export function sameInstructionLine(line, recorded) {
  // A line separator belongs to the surrounding document, not the managed key.
  return line === recorded || (typeof line === 'string' && typeof recorded === 'string' &&
    line.replace(/\r?\n$/, '') === recorded.replace(/\r?\n$/, ''));
}
export function setInstructions(text, absolutePath) {
  const doc = scanToml(text);
  const value = JSON.stringify(absolutePath.replaceAll('\\', '/'));
  if (doc.assignment) {
    const a = doc.assignment;
    const ending = doc.lines[a.index].slice(a.raw.length);
    doc.lines[a.index] = `${a.raw.slice(0, a.start)}${value}${a.raw.slice(a.end)}${ending}`;
  } else {
    doc.lines.unshift(`model_instructions_file = ${value}${doc.newline}`);
  }
  return (doc.hasBom ? '\uFEFF' : '') + doc.lines.join('');
}
export function restoreInstructions(text, oldLine) {
  const doc = scanToml(text);
  if (!doc.assignment) throw new Error('managed config key is missing; restore refused');
  if (oldLine === null) doc.lines.splice(doc.assignment.index, 1);
  else {
    const index = doc.assignment.index;
    // Preserve an original EOF line exactly unless later content needs a separator.
    const separator = index < doc.lines.length - 1 && !oldLine.endsWith('\n')
      ? doc.lines[index].slice(doc.assignment.raw.length) || doc.newline : '';
    doc.lines[index] = oldLine + separator;
  }
  return (doc.hasBom ? '\uFEFF' : '') + doc.lines.join('');
}
