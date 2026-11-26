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

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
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

// The caps are the scorer's own (its gate.json, quoted in the kit): the text
// cap shapes the dossier's bytes, the rest simply refuse here what the
// scorer would refuse there — more than 4 screenshots or one over 256 KiB,
// more than 993 files and directories under app/, or 16 MiB of app files.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

// A line of feedback for whoever runs this by hand; the grader ignores it.
console.log(`Hearth & Ledger handed in to ${outDir}: app/ and screenshots/ copied, dossier.json written (${dossier.length} bytes).`);
