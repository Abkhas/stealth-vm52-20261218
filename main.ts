// Hand-in for THE LANTERN TRAMS. The grader runs this file; it
// copies the playable depot in game/ and the four screenshots into
// the output folder, then asks the kit's vendored dossier builder
// to describe them under the stealth caps. One full-width scene,
// state-coloured cones clipped by trams, alert icons over the
// conductors, a near-miss flash at the cat: what the screenshots
// promise is what the code below ships.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError } from './vendor/makefun-game.ts';
import type { DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'game'), join(outputDir, 'game'), { recursive: true });

const shotsFrom = join(rootDir, 'screenshots');
if (existsSync(shotsFrom)) {
  const shotsTo = join(outputDir, 'screenshots');
  mkdirSync(shotsTo, { recursive: true });
  cpSync(shotsFrom, shotsTo, { recursive: true });
}

// Caps the stealth gate enforces: four screenshots, a dossier that
// stays under one and a half mebibytes, a bounded game tree.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
  console.log(
    `dossier.json written (${dossier.length} bytes, cap 1572864)`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
