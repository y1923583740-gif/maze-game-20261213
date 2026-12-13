// The Last Chorus Maze — entry program.
// The playable game lives in game/index.html (one static file, works offline).
// Running this copies the game and its screenshots into the output folder and
// writes dossier.json there for the judges, using the vendored make.fun helper.
// Local check: MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, type DossierCaps } from './vendor/makefun-game.ts';

const rootDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(rootDir, 'game'), join(outputDir, 'game'), { recursive: true });

const shotsFrom = join(rootDir, 'screenshots');
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(shotsFrom)) {
  cpSync(shotsFrom, join(outputDir, 'screenshots'), { recursive: true });
}

const limits: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossierText = buildDossier(outputDir, limits);
  writeFileSync(join(outputDir, 'dossier.json'), dossierText);
  console.log('The Last Chorus Maze ready: dossier.json ' + dossierText.length + ' bytes in ' + outputDir);
} catch (problem) {
  console.error('Could not build dossier.json: ' + (problem instanceof Error ? problem.message : String(problem)));
  process.exitCode = 1;
}
