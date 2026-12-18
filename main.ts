// Ember Pairs — chain-matching card game.
// Entrypoint for the make.fun grader (Node 22, standard library only).
//
// What it does, in order:
//   1. copies game/ (the playable single-file card game) into the output
//      directory — $MAKEFUN_OUTPUT_DIR, or /output when graded;
//   2. copies screenshots/ alongside it when present;
//   3. writes dossier.json using the vendored make.fun library, so the
//      dossier this produces matches the gate's rebuild byte for byte;
//   4. normalises output permissions to 0644 on a best-effort basis.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: open game/index.html (self-contained, no server needed)

import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });

const screenshotsDir = join(repoRoot, 'screenshots');
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(screenshotsDir)) {
  cpSync(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

// Caps the bounty scorer passes to buildDossier. Only text_max_bytes
// shapes the dossier bytes; the rest simply refuse an oversized entry.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

let dossierBytes = 0;
try {
  const dossier = buildDossier(outputDir, caps);
  dossierBytes = Buffer.byteLength(dossier);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: buildDossier refused this entry: ${err.message}`);
  process.exitCode = 1;
}

// Count what was copied, purely so the run log says something checkable.
// (No timestamps anywhere: two runs must produce identical output bytes.)
function countFiles(dir: string): number {
  let total = 0;
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    total += statSync(path).isDirectory() ? countFiles(path) : 1;
  }
  return total;
}
const copiedFiles =
  countFiles(join(outputDir, 'game')) + countFiles(join(outputDir, 'screenshots'));

// The output directory may belong to another user when graded, so a
// failed chmod must never fail the run — permissions are best effort.
function chmodTree(dir: string): void {
  let names: string[];
  try {
    names = readdirSync(dir);
  } catch {
    return;
  }
  for (const name of names) {
    const path = join(dir, name);
    try {
      if (statSync(path).isDirectory()) chmodTree(path);
      else chmodSync(path, 0o644);
    } catch {
      // ignore: see note above
    }
  }
}
chmodTree(outputDir);

console.log(
  `Ember Pairs written to ${outputDir}: ${copiedFiles} game/screenshot file(s), ` +
    `dossier.json ${dossierBytes} byte(s)`,
);
