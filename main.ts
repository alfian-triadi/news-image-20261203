// Entry for make.fun news-image-20261203: "Sum up 3 December's world news
// in one image". The image is entry.png beside this file (drawn for this
// bounty: six verified stories of Thursday 3 December 2026, with the date
// named in the masthead). The program copies it to /output/entry.png,
// byte for byte, with no network access.
// Run locally with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), dest);

// The gate allows at most 1 MiB and 1024x1024; entry.png is 1024x1024 and
// well under the cap, so a local run reports its size as a sanity check.
const bytes = statSync(dest).size;
if (bytes > 1048576) throw new Error(`entry.png is ${bytes} bytes (max 1048576)`);
console.log(`wrote ${dest} (${bytes} bytes)`);
