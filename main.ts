// Entry program for make.fun bounty "makefun-x-reposts-02" (Node 22, standard
// library only). The entry itself is the X posts: this program's only job is to
// hand their addresses to the grader by copying POSTS.json from the repository
// root into the output directory, unchanged.
//
// The grader runs it with the repository mounted at /bot and an empty /output:
//   node main.ts
// Locally the same run is:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository is mounted (the grader uses /bot) and where the result
// goes (the grader reads /output). Both can be overridden for local runs.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const source = join(botDir, "POSTS.json");
const target = join(outputDir, "POSTS.json");

try {
  const posts = readFileSync(source);
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(target, posts);
} catch (err) {
  console.error(`could not hand in POSTS.json (${source} -> ${target}): ${(err as Error).message}`);
  process.exit(1);
}
