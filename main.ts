// Sunfield Strikers — make.fun dossier builder. Copies the offline Canvas game
// and inspected match captures, then applies the kit's original submission caps.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const source = fileURLToPath(new URL('.', import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(output, { recursive: true });
cpSync(join(source, 'game'), join(output, 'game'), { recursive: true });
if (existsSync(join(source, 'screenshots'))) {
  cpSync(join(source, 'screenshots'), join(output, 'screenshots'), { recursive: true });
}
try {
  writeFileSync(join(output, 'dossier.json'), buildDossier(output, caps));
  console.log('Sunfield Strikers: game, screenshots and dossier ready.');
} catch (error) {
  if (!(error instanceof DossierError)) throw error;
  console.error(`Sunfield Strikers dossier refused: ${error.message}`);
  process.exitCode = 1;
}
