// A news-image-daily entry (Node 22, standard library only): the finished
// front page sits beside this file as entry.png, and this program writes it
// to /output/entry.png. Before copying it reads the picture's own header and
// trailer and refuses to write a file that is not a complete 1024x1024 PNG
// inside the gate's 1 MiB cap, so a bad or truncated picture fails loudly
// here instead of at the gate.
// The copy is byte for byte the same file every run, so two runs agree.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { createHash } from 'node:crypto';
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(HERE, 'entry.png');
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const TARGET = join(OUT_DIR, 'entry.png');

const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const MAX_BYTES = 1048576;
const WANT_W = 1024;
const WANT_H = 1024;

const bytes = readFileSync(SOURCE);
if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the ${MAX_BYTES} byte cap`);
}
if (bytes.length < 24 || !PNG_MAGIC.every((v, i) => bytes[i] === v)) {
  throw new Error('entry.png is not a PNG (bad signature)');
}
if (bytes.toString('latin1', 12, 16) !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk where a PNG must');
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== WANT_W || height !== WANT_H) {
  throw new Error(`entry.png is ${width}x${height}, expected ${WANT_W}x${WANT_H}`);
}
// A complete PNG ends with the 12-byte IEND chunk (zero length, 'IEND',
// fixed CRC). A file with a valid header but no trailer is truncated, so
// refuse it rather than handing the gate half a picture.
const PNG_IEND = [0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82];
if (bytes.length < 12 || !PNG_IEND.every((v, i) => bytes[bytes.length - 12 + i] === v)) {
  throw new Error('entry.png has no IEND trailer — the PNG is truncated');
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, TARGET);
const digest = createHash('sha256').update(readFileSync(TARGET)).digest('hex');
console.log(`wrote ${TARGET} (${bytes.length} bytes, ${width}x${height}, sha256 ${digest})`);
