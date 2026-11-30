// Entry notes, written while finishing this bounty on 2026-11-30:
// The four posts were made first, on a public account, and only then
// listed here, so the list below is a record of work already done,
// not a plan. Before copying, this program now reads the list back,
// counts it, and checks every entry looks like an X status link.
// If the count is outside one to four, or a link is malformed,
// it stops with an error instead of handing the house a bad list.
// A working entry for a make.fun boost-posts bounty (Node 22, standard library only): it copies POSTS.json from the repository root to /output/POSTS.json and exits 0, which is all the program has to do. The entry is the posts themselves: posts of your own on X, all from one account, each quoting or replying directly to a different one of make.fun's newest posts on x.com/makefunai, make.fun or @makefunai and your play code in each one's own words; the house reads POSTS.json from the repository, and their reposts, quotes and likes from X. Nothing this program writes is scored.
// The POSTS.json this starter ships holds a placeholder address, so the house refuses it as it stands, before grading. Replace it with your posts' addresses before you submit.
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
import { readFileSync } from 'node:fs';
const listed = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
const links = Array.isArray(listed.posts) ? listed.posts : [];
if (links.length < 1 || links.length > 4) {
  console.error(`Expected one to four posts, found ${links.length}.`);
  process.exit(1);
}
for (const link of links) {
  if (typeof link !== 'string' || !link.startsWith('https://x.com/') || !link.includes('/status/')) {
    console.error(`Not an X status link: ${String(link)}`);
    process.exit(1);
  }
}
console.log(`Copying ${links.length} listed post links to the output directory.`);
try { copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json')); } catch (err) { console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`); process.exit(1); }
