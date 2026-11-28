// Hearth & Ledger — the hand-in program for the best household budget site
// bounty (Node 22, standard library only).
//
// The site itself is the app/ folder beside this file: plain static files a
// browser opens at app/index.html, no build step, nothing fetched. This
// program's whole job is to hand it in — copy app/ and screenshots/ into the
// output directory and write dossier.json there with the vendored make.fun
// library, exactly as the bounty's rules describe. The library is the kit's
// own copy and stays untouched: the scorer rebuilds the dossier with its
// copy and compares the two byte for byte.
//
// In the grader the output directory is /output; outside it, set
// MAKEFUN_OUTPUT_DIR to stand in for it:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const root = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(root, 'app'), join(outDir, 'app'), { recursive: true });
if (existsSync(join(root, 'screenshots'))) {
  cpSync(join(root, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// A small inventory of what was just handed in: how many files the site
// carries and how heavy each screenshot is. Read-only — it walks the copies
// in the output directory and changes nothing there, so the dossier below
// is built from exactly the bytes the copies have always had. It exists so
// a person running this by hand can see the hand-in is whole before the
// dossier is written, instead of trusting a silent copy.
function inventory(dir) {
  let files = 0;
  let bytes = 0;
  const lines = [];
  const walk = (at, prefix) => {
    for (const name of readdirSync(at).sort()) {
      const path = join(at, name);
      const info = statSync(path);
      if (info.isDirectory()) {
        walk(path, `${prefix}${name}/`);
      } else {
        files += 1;
        bytes += info.size;
        lines.push(`  ${prefix}${name} — ${info.size} bytes`);
      }
    }
  };
  if (existsSync(dir)) walk(dir, '');
  return { files, bytes, lines };
}

const appInventory = inventory(join(outDir, 'app'));
const shotInventory = inventory(join(outDir, 'screenshots'));

// The caps are the scorer's own (its gate.json, quoted in the kit): the text
// cap shapes the dossier's bytes, the rest simply refuse here what the
// scorer would refuse there — more than 4 screenshots or one over 256 KiB,
// more than 993 files and directories under app/, or 16 MiB of app files.
// They live in one named place so the hand-in can be checked against the
// gate at a glance, and so a future bounty with different numbers changes
// exactly one block.
const GATE = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};
const dossier = buildDossier(outDir, GATE);
writeFileSync(join(outDir, 'dossier.json'), dossier);

// A line of feedback for whoever runs this by hand; the grader ignores it.
console.log(`Hearth & Ledger handed in to ${outDir}:`);
console.log(`  app/ — ${appInventory.files} files, ${appInventory.bytes} bytes`);
console.log(`  screenshots/ — ${shotInventory.files} files, ${shotInventory.bytes} bytes`);
for (const line of shotInventory.lines) console.log(line);
console.log(`  dossier.json written (${dossier.length} bytes).`);
