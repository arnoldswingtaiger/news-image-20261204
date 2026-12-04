// news-image-20261204 — front-page image for 4 December 2026.
//
// The entry image (entry.png, sitting next to this file in the repo) is
// the finished front page. This program's only job is to hand those exact
// bytes to the grader: read the file from the repository root and copy it,
// unchanged, to <MAKEFUN_OUTPUT_DIR>/entry.png. No network, no drawing,
// no randomness — the same input always produces the same output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_NAME = "entry.png";
const SOURCE_NAME = "entry.png";

function repoRoot(): string {
  // main.ts lives at the repository root, so its own directory is the root.
  return dirname(fileURLToPath(import.meta.url));
}

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return resolve(fromEnv && fromEnv.length > 0 ? fromEnv : "/output");
}

function main(): void {
  const root = repoRoot();
  const sourcePath = join(root, SOURCE_NAME);
  const destinationDir = outputDir();
  const destinationPath = join(destinationDir, OUTPUT_NAME);

  mkdirSync(destinationDir, { recursive: true });

  // Copy through a buffer so the bytes land exactly as stored in the repo.
// An empty source would mean the image is missing or corrupt, so refuse
// to emit an empty file rather than silently passing the gate a blank.
  const imageBytes = readFileSync(sourcePath);
  if (imageBytes.length === 0) {
    throw new Error(`empty source image: ${sourcePath}`);
  }
  writeFileSync(destinationPath, imageBytes);

  // A final read-back confirms the copy landed intact before we exit.
  const written = readFileSync(destinationPath);
  if (!written.equals(imageBytes)) {
    throw new Error(`copy mismatch: ${destinationPath} differs from ${sourcePath}`);
  }
}

main();
