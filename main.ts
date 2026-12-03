// Entry for make.fun news-image-20261203: "Sum up 3 December's world news
// in one image". The image is entry.png beside this file (drawn for this
// bounty: six verified stories of Thursday 3 December 2026, with the date
// named in the masthead). The program copies it to /output/entry.png,
// byte for byte, with no network access.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = new URL('./entry.png', import.meta.url);
const dest = join(outDir, 'entry.png');
copyFileSync(src, dest);

// Verify the copy byte for byte: re-read source and destination and compare,
// so a truncated or corrupted write fails loudly instead of shipping silently.
const srcBytes = readFileSync(src);
const destBytes = readFileSync(dest);
if (!srcBytes.equals(destBytes)) {
  throw new Error(`entry.png copy mismatch: source ${srcBytes.length} bytes, dest ${destBytes.length} bytes`);
}

// The gate allows at most 1 MiB and 1024x1024; entry.png is 1024x1024 and
// well under the cap, so a local run reports its size as a sanity check.
const bytes = destBytes.length;
if (bytes > 1048576) throw new Error(`entry.png is ${bytes} bytes (max 1048576)`);
console.log(`wrote ${dest} (${bytes} bytes, verified byte-identical)`);
