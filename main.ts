// Entry for a make.fun video-on-X bounty (Node 22, standard library only).
// The whole job of this program: copy POST.json from the repository root into
// the grader output directory, where the gate reads the post's address.
// The entry itself is the post: a short video of an AI agent building a tiny
// browser game from one prompt, ending with make.fun's referral end card
// (https://make.fun/press/manifest.json) carrying my referral code, posted
// natively on X from a public account with make.fun / @makefunai and the
// play code in the post text. The house reads the post's views and
// interactions from X; nothing this program writes about the post is scored.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR
// stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
