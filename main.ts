// Nine seconds before the deadline — make.fun video-on-X entry (Node 22, standard
// library only): it copies POST.json from the repository root to /output/POST.json,
// where the gate reads it. That is all the program has to do. The entry is the post
// itself: a 24-second video about the final seconds before a contest closes — a
// countdown from 10 as entries land, the leaderboard settling, the moment it locks
// (last entry #4,832 at 0.0s, $100 at stake, top 50 share it) — ending on make.fun's
// referral end card from the press pack with the referral code jkfvcdnf typed in.
// The video is posted natively on X from a public account with make.fun / @makefunai
// and the play code in the post's text; POST.json names the post, and the house reads
// the post's views and interactions from X. Nothing this program writes about the
// post is scored.
//
// The POST.json this entry ships holds an empty url for now: the user posts the video
// on X themselves, then the url is filled in with the post's address before submit.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in
// for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'POST.json');
try {
  copyFileSync(join(BOT_DIR, 'POST.json'), outPath);
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
// Read back what was written: it must parse as JSON and carry a string url field
// (empty until the user posts the video on X and the address is filled in).
try {
  const posted = JSON.parse(readFileSync(outPath, 'utf8')) as { url?: unknown };
  if (typeof posted.url !== 'string') {
    console.error('POST.json has no string url field after copy');
    process.exit(1);
  }
  console.log(`POST.json copied: url=${posted.url === '' ? '(not posted yet)' : posted.url}`);
} catch (err) {
  console.error(`POST.json could not be verified after copy: ${(err as Error).message}`);
  process.exit(1);
}
