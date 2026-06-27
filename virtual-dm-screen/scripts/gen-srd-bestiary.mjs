// ---------------------------------------------------------------------------
// Generate src/data/srdBestiary.js from the canonical creatures.json.
//
// The 335 SRD creatures are authored/maintained in the solryn-vtt project as
// data/creatures.json. This script transforms that file into the DM-screen's
// V1.3 registry schema so the two never drift by hand — re-run it whenever
// creatures.json changes.
//
//   npm run gen:srd                 # uses the default source path
//   node scripts/gen-srd-bestiary.mjs /path/to/creatures.json
//   CREATURES_JSON=/path/to/creatures.json npm run gen:srd
//
// Default source search order (first that exists wins):
//   $CREATURES_JSON
//   ../solryn-vtt/data/creatures.json          (sibling clone)
//   ../../solryn-vtt/data/creatures.json
// ---------------------------------------------------------------------------

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(here, '..');
const outFile = resolve(repoRoot, 'src/data/srdBestiary.js');

const candidates = [
  process.argv[2],
  process.env.CREATURES_JSON,
  resolve(repoRoot, '../solryn-vtt/data/creatures.json'),
  resolve(repoRoot, '../../solryn-vtt/data/creatures.json'),
].filter(Boolean);

const src = candidates.find((p) => existsSync(p));
if (!src) {
  console.error(
    'Could not find creatures.json. Pass a path:\n' +
      '  node scripts/gen-srd-bestiary.mjs /path/to/creatures.json\n' +
      'Looked in:\n  ' + candidates.join('\n  ')
  );
  process.exit(1);
}

const creatures = JSON.parse(readFileSync(src, 'utf8'));

// creatures.json (solryn-vtt) -> V1.3 registry entry.
function toV13(e) {
  const speeds = [e.speed];
  if (e.speedSecondary) speeds.push(e.speedSecondary);
  const o = {
    id: e.id,
    slug: e.id,
    name: e.name,
    category: 'combatant',
    type: e.type,
    threatTier: e.threatTier,
    tierRating: e.tierRating,
    hp: e.hp,
    dr: e.dr,
    speeds,
    attacks: e.attacks,
    abilities: e.abilities,
  };
  if (e.spells) o.spells = e.spells;
  o.soulCore = e.soulCore;
  o.native = e.native;
  o.notes = `${e.threatTier} (TR ${e.tierRating}), ${e.type}. D&D 5e SRD conversion.`;
  return o;
}

const entries = creatures.map(toV13);

const header = `// ---------------------------------------------------------------------------
// SRD bestiary registry — Solryn V1.3 schema
//
// GENERATED FILE — do not edit by hand. Produced by
// scripts/gen-srd-bestiary.mjs from the canonical solryn-vtt creatures.json.
// Re-run \`npm run gen:srd\` after changing the source.
//
// The 334 D&D 5e SRD monsters (plus Goblin Warrior) in the same V1.3 schema as
// solrynBestiary.js / eriborBestiary.js. All entries are combatants.
// ---------------------------------------------------------------------------

`;

const js =
  header +
  'export const srdBestiary = ' +
  JSON.stringify(entries, null, 2) +
  ';\n\n' +
  "export const srdCombatants = srdBestiary.filter((e) => e.category === 'combatant');\n";

writeFileSync(outFile, js);
console.log(`Wrote ${entries.length} creatures -> ${outFile}\n  source: ${src}`);
