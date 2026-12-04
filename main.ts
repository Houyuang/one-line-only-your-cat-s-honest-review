// main.ts — prints this submission's entry text to stdout, untouched.
// Runs under Node 22 using only the standard library (node: imports).
//
// The review itself is stored in entry.txt, in the same directory as
// this file. The program does three things: work out its own folder
// from its module URL, load the neighbouring entry file as raw bytes,
// and write those bytes straight out. Nothing is added, trimmed, or
// reformatted along the way.

import { readFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor the lookup to this file's location rather than the caller's
// working directory, so the entry is found no matter where the
// process is launched from.
const here = dirname(fileURLToPath(import.meta.url));
const entryPath = join(here, "entry.txt");

let contents;
try {
  // Read as a Buffer (no encoding argument) so the bytes that reach
  // stdout are exactly the bytes stored on disk.
  contents = await readFile(entryPath);
} catch (err) {
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`main.ts: unable to read ${entryPath}: ${reason}`);
  process.exit(1);
}

process.stdout.write(contents);
