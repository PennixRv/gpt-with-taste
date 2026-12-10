// Adapted from gpt-with-taste/src/toml-overlay.mjs (MIT), itself adapted from
// nb-codex-main/src/toml-overlay.mjs (MIT, Copyright (c) 2026 X-T-E-R).
// Change: the single-key scanner is generalized to one string key inside any
// standard table (or the root), so config.toml can be edited line-exactly.
import {parse, TomlError} from './smol-toml/index.js';
import {parseKey} from './smol-toml/struct.js';

function fail(message) { throw new Error(message); }

/** Decode bare and quoted dotted key segments with the bundled TOML parser. */
export function splitKey(text) {
  const source = {s: `${text}=`, p: 0};
  const key = parseKey(source);
  if (source.p !== source.s.length) fail('unsupported TOML key syntax');
  return key;
}
const samePath = (a, b) => a.length === b.length && a.every((part, index) => part === b[index]);

/** Locate a single-line string assignment without reserializing the document. */
export function scanKey(text, table, key) {
  if (text.includes('\0')) fail('TOML contains a NUL byte');
  const newline = text.includes('\r\n') ? '\r\n' : '\n';
  const hasBom = text.startsWith('\uFEFF');
  const lines = text.match(/[^\n]*\n|[^\n]+$/g) ?? [];
  const root = table.length === 0;
  let lineIndex = 0, lineStart = 0;
  let header = root ? null : -1, sectionEnd = root ? lines.length : -1, inTarget = root;
  let assignment = null;
  try {
    parse(text, {onStatement(statement) {
      while (statement.start >= lineStart + lines[lineIndex].length) {
        lineStart += lines[lineIndex++].length;
      }
      if (statement.kind === 'table') {
        if (inTarget) { sectionEnd = lineIndex; inTarget = false; }
        if (!root && !statement.array && samePath(statement.key, table)) {
          if (header !== -1) fail(`duplicate TOML table [${table.join('.')}]`);
          header = lineIndex; sectionEnd = lines.length; inTarget = true;
        }
      } else if (inTarget && statement.key[0] === key) {
        if (statement.key.length !== 1) fail(`ambiguous dotted ${key} key`);
        if (assignment) fail(`duplicate ${key} key`);
        const raw = lines[lineIndex].replace(/\r?\n$/, '');
        const {valueStart, valueEnd} = statement;
        if (!['"', "'"].includes(text[valueStart]) || text.startsWith(text[valueStart].repeat(3), valueStart) ||
            valueEnd > lineStart + raw.length) fail(`${key} must be a single-line string`);
        const bom = hasBom && lineIndex === 0 ? 1 : 0;
        assignment = {index: lineIndex, raw: raw.slice(bom), start: valueStart - lineStart - bom,
          end: valueEnd - lineStart - bom};
      }
    }});
  } catch (error) {
    if (!(error instanceof TomlError)) throw error;
    // Parser diagnostics include surrounding config lines, which may contain credentials.
    const reason = error.message.split('\n', 1)[0];
    fail(`${reason} (line ${error.line}, column ${error.column})`);
  }
  if (hasBom) lines[0] = lines[0].slice(1);
  return {lines, newline, hasBom, header, sectionEnd, assignment};
}

const join = doc => (doc.hasBom ? '\uFEFF' : '') + doc.lines.join('');

/** The exact current line (without newline) for table.key, or null. */
export function readKeyLine(text, table, key) {
  const doc = scanKey(text, table, key);
  return doc.assignment ? doc.assignment.raw : null;
}

/**
 * Replace (or insert) table.key with `line` (no newline), or remove it when
 * line is null. Inserting into an absent table is refused: callers only manage
 * keys of tables the user already defined, plus the root.
 */
export function writeKeyLine(text, table, key, line) {
  const doc = scanKey(text, table, key);
  if (doc.assignment) {
    const a = doc.assignment, ending = doc.lines[a.index].slice(a.raw.length);
    if (line === null) doc.lines.splice(a.index, 1);
    else doc.lines[a.index] = line + (ending || (a.index < doc.lines.length - 1 ? doc.newline : ''));
    return join(doc);
  }
  if (line === null) return text;
  if (doc.header === -1) fail(`TOML table [${table.join('.')}] is not defined; refusing to create it`);
  const at = doc.header === null ? 0 : doc.header + 1;
  doc.lines.splice(at, 0, line + doc.newline);
  return join(doc);
}

export const tomlString = value => JSON.stringify(value);
