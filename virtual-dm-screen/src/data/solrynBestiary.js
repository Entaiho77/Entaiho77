// ---------------------------------------------------------------------------
// Solryn bestiary registry — V1.3 schema
//
// Source of truth for the Solryn Master Design Doc V1.3 (Master Instruction
// Set, Parts 1-3). This registry holds BOTH combatants and hazards so the
// V1.3 combat engine can branch on a single `category` field.
//
// ENTITY TYPING (Master Instruction Set, Part 2)
//   category: 'combatant'  → living/undead/construct; has hp + dr + speed and
//                            runs the auto-hit loop. Eligible for the
//                            initiative tracker.
//   category: 'hazard'     → traps / environmental dangers. NO hp, NO dr.
//                            Resolved purely by saving throws + skill checks.
//                            A passive board token; never rolls initiative.
//
// NAMING (Part 1): every `id`/`slug` is strictly lowercase kebab-case.
//
// STATE (Part 3 / engine): this registry is immutable design data. Mid-combat
//   state (current hp, conditions, hostile/passive status, board position)
//   lives on the encounter/board instances, NOT here.
//
// CONSUMERS: this is pure structured data. The Library's generic saved-creature
//   shape ({ maxHp, stats, notes }) is derived on demand via `toLibraryCreature`
//   below — the one bridge between this schema and the app's storage model — so
//   nothing here carries a redundant display projection.
// ---------------------------------------------------------------------------

// --- Combatants -------------------------------------------------------------
// The 10 statted creatures from the Solryn Master Reference, Chapter 7.

const combatants = [
  {
    id: 'mossback-hare',
    slug: 'mossback-hare',
    name: 'Mossback Hare',
    category: 'combatant',
    type: 'Beast',
    threatTier: 'Non-combatant',
    tierRating: 0,
    hp: 8,
    dr: 0,
    speeds: [{ value: 35, unit: 'ft', mode: 'walk' }],
    attacks: [],
    abilities: [
      { name: 'Burrow Dodge', description: '' },
      { name: 'Lichen Blend', description: 'Natural camouflage.' },
      { name: 'Harvestable', description: 'Sleeproot moss (healing ingredient).' },
    ],
    soulCore: null,
    native: ['Highland meadows'],
    notes:
      'Non-combatant, Beast.\nSpecial: Burrow Dodge, Lichen Blend (natural camouflage).\nHarvestable: Sleeproot moss (healing ingredient).\nNative: Highland meadows.',
  },
  {
    id: 'duskwatcher-owlcat',
    slug: 'duskwatcher-owlcat',
    name: 'Duskwatcher Owlcat',
    category: 'combatant',
    type: 'Predator',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 22,
    dr: 1,
    speeds: [
      { value: 30, unit: 'ft', mode: 'walk' },
      { value: 40, unit: 'ft', mode: 'glide' },
    ],
    attacks: [{ name: 'Claws', diceExpr: '1d6+3', damageType: 'Slashing', note: 'pounce +1d4' }],
    abilities: [
      { name: 'Silent Descent', description: '' },
      { name: 'Twilight Tracker', description: '' },
      { name: 'Hiss-Screech', description: '' },
    ],
    soulCore: null,
    native: ['Highland woods', 'Canopy trails'],
    notes:
      'Easy, Predator.\nSpecial: Silent Descent, Twilight Tracker, Hiss-Screech.\nSoul Core: none.\nNative: Highland woods, canopy trails.',
  },
  {
    id: 'bramble-boar',
    slug: 'bramble-boar',
    name: 'Bramble Boar',
    category: 'combatant',
    type: 'Beast',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 28,
    dr: 2,
    speeds: [{ value: 30, unit: 'ft', mode: 'walk' }],
    attacks: [{ name: 'Gore', diceExpr: '1d6+4', damageType: 'Piercing', note: 'charge +1d4' }],
    abilities: [
      { name: 'Thornshake', description: 'Area-of-effect.' },
      { name: 'Brushbreaker', description: '' },
      { name: 'Pain-Fueled Rage', description: '' },
    ],
    soulCore: null,
    native: ['Highland thickets', 'Brambles'],
    notes:
      'Easy, Beast.\nSpecial: Thornshake (AoE), Brushbreaker, Pain-Fueled Rage.\nSoul Core: none.\nNative: Highland thickets, brambles.',
  },
  {
    id: 'crag-hound',
    slug: 'crag-hound',
    name: 'Crag Hound',
    category: 'combatant',
    type: 'Shadow Beast',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 24,
    dr: 2,
    speeds: [{ value: 35, unit: 'ft', mode: 'walk' }],
    attacks: [{ name: 'Bite', diceExpr: '1d6+3', damageType: 'Piercing', note: '' }],
    abilities: [
      { name: 'Mountain Ghost', description: '' },
      { name: 'Death-Stalker', description: '' },
      { name: 'Shadowmeld', description: '' },
    ],
    soulCore: { type: 'Shadowbound', dc: 14 },
    native: ['Mountain passes', 'Cliff trails'],
    notes:
      'Easy, Shadow Beast.\nSpecial: Mountain Ghost, Death-Stalker, Shadowmeld.\nNative: Mountain passes, cliff trails.',
  },
  {
    id: 'knockerkin',
    slug: 'knockerkin',
    name: 'Knockerkin',
    category: 'combatant',
    type: 'Fey',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 18,
    dr: 1,
    speeds: [
      { value: 25, unit: 'ft', mode: 'walk' },
      { value: 20, unit: 'ft', mode: 'climb' },
    ],
    attacks: [{ name: 'Stab', diceExpr: '1d4+2', damageType: 'Piercing', note: '' }],
    abilities: [
      { name: 'False Echo', description: '' },
      { name: 'Tunnel Slinker', description: '' },
      { name: 'Greed Sense', description: '' },
    ],
    soulCore: null,
    native: ['Abandoned mines', 'Caves'],
    notes:
      'Easy, Fey.\nSpecial: False Echo, Tunnel Slinker, Greed Sense.\nSoul Core: none (can be captured alive).\nNative: Abandoned mines, caves.',
  },
  {
    id: 'lantern-wraith',
    slug: 'lantern-wraith',
    name: 'Lantern Wraith',
    category: 'combatant',
    type: 'Spirit',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 18,
    dr: 1,
    speeds: [{ value: 20, unit: 'ft', mode: 'float' }],
    attacks: [{ name: 'Lurelight', diceExpr: '1d6', damageType: 'Arcane', note: '' }],
    abilities: [
      { name: 'Lurelight Pulse', description: '' },
      { name: 'Misty Allure', description: '' },
      { name: 'Ethereal Drift', description: '' },
    ],
    soulCore: { type: 'Arcane/Spirit', dc: 14 },
    native: ['Misty forests', 'Old roads'],
    notes:
      'Easy, Spirit.\nSpecial: Lurelight Pulse, Misty Allure, Ethereal Drift.\nNative: Misty forests, old roads.',
  },
  {
    id: 'hollow-man',
    slug: 'hollow-man',
    name: 'Hollow Man',
    category: 'combatant',
    type: 'Construct',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 22,
    dr: 2,
    speeds: [{ value: 25, unit: 'ft', mode: 'walk' }],
    attacks: [{ name: 'Claw', diceExpr: '1d6+1', damageType: 'Slashing', note: '' }],
    abilities: [
      { name: 'Effigy Stillness', description: '' },
      { name: 'Silent Lurch', description: '' },
      { name: 'Restraining Thorns', description: '' },
    ],
    soulCore: null,
    native: ['Deep woods', 'Abandoned farmland'],
    notes:
      'Easy, Construct.\nSpecial: Effigy Stillness, Silent Lurch, Restraining thorns.\nSoul Core: none.\nNative: Deep woods, abandoned farmland.',
  },
  {
    id: 'whippoorwail',
    slug: 'whippoorwail',
    name: 'Whippoorwail',
    category: 'combatant',
    type: 'Spirit Beast',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 16,
    dr: 1,
    speeds: [{ value: 30, unit: 'ft', mode: 'fly' }],
    attacks: [{ name: 'Talon', diceExpr: '1d4+2', damageType: 'Piercing', note: '+1 Arcane' }],
    abilities: [
      { name: 'Death-Linked', description: '' },
      { name: 'Cry of the Dying', description: '' },
      { name: 'Wail of Loss', description: 'Blocks Luck recovery.' },
    ],
    soulCore: { type: 'Fading Core', dc: 13, note: 'Destroyed by Radiant damage.' },
    native: ['Forest edges', 'Burial grounds'],
    notes:
      'Easy, Spirit Beast.\nSpecial: Death-Linked, Cry of the Dying, blocks Luck recovery.\nNative: Forest edges, burial grounds.',
  },
  {
    id: 'hollowkin',
    slug: 'hollowkin',
    name: 'Hollowkin',
    category: 'combatant',
    type: 'Spirit',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 28,
    dr: 2,
    speeds: [
      { value: 30, unit: 'ft', mode: 'walk' },
      { value: 20, unit: 'ft', mode: 'hover' },
    ],
    attacks: [{ name: 'Soul Touch', diceExpr: '1d8', damageType: 'Psychic', note: '+1d4 Arcane' }],
    abilities: [
      { name: 'Misty Veil', description: '' },
      { name: 'Fade Step', description: '' },
      { name: 'Test of the Soul', description: '' },
      { name: 'Mirror Echo', description: '' },
    ],
    soulCore: { type: 'Ethereal Core', dc: 14 },
    native: ['Highland ridges', 'Misty ruins'],
    notes:
      'Easy, Spirit.\nSpecial: Misty Veil, Fade Step, Test of the Soul, Mirror Echo.\nNative: Highland ridges, misty ruins.',
  },
  {
    id: 'trellin-shaman',
    slug: 'trellin-shaman',
    name: "T'rellin Shaman",
    category: 'combatant',
    type: 'Insectoid Caster',
    threatTier: 'Easy',
    tierRating: 1,
    hp: 22,
    dr: 1,
    speeds: [
      { value: 30, unit: 'ft', mode: 'walk' },
      { value: 30, unit: 'ft', mode: 'climb' },
    ],
    attacks: [{ name: 'Staff', diceExpr: '1d6', damageType: 'Bludgeoning', note: '' }],
    abilities: [{ name: 'Spellcaster', description: 'Nature magic.' }],
    spells: [
      { name: 'Entangle', usage: '1/rest' },
      { name: 'Sporeblind', usage: '1/rest' },
      { name: 'Chitin Shield', usage: '1/rest' },
    ],
    soulCore: { type: 'Naturebound Core', dc: 14 },
    native: ['Canopy sanctuaries', 'Oak groves'],
    notes:
      "Easy, Insectoid Caster.\nSpells (1/rest each): Entangle, Sporeblind, Chitin Shield.\nSpecial: Spellcaster, nature magic.\nNative: Canopy sanctuaries, oak groves.",
  },
];

// --- Hazards ----------------------------------------------------------------
// Traps / environmental dangers (Master Instruction Set, Part 2). No hp, no dr.
// Resolved by a saving throw + situational skill checks; passive board tokens
// that never enter initiative. Authored starter set — not 5e conversions.

const hazards = [
  {
    id: 'concealed-pit',
    slug: 'concealed-pit',
    name: 'Concealed Pit',
    category: 'hazard',
    type: 'Trap',
    save: { ability: 'Nimbleness', dc: 14, onSuccess: 'Catches the edge — no fall.' },
    effect: '2d6 Bludgeoning (10 ft fall)',
    detect: { skill: 'Perception (Wisdom)', dc: 13 },
    disarm: { skill: 'Thievery (Nimbleness)', dc: 14 },
    native: ['Caves', 'Ruins', 'Mountain passes'],
    notes:
      'Hazard, Trap.\nCovered pit. Nimbleness save DC 14 or fall for 2d6 Bludgeoning.\nDetect: Perception (Wisdom) DC 13. Disarm/cover: Thievery DC 14.\nPassive board token — does not roll initiative.',
  },
  {
    id: 'poison-dart-rune',
    slug: 'poison-dart-rune',
    name: 'Poison Dart Rune',
    category: 'hazard',
    type: 'Trap',
    save: { ability: 'Nimbleness', dc: 13, onSuccess: 'Half damage, no poison.' },
    effect: '1d6 Piercing + 1d4 Poison',
    detect: { skill: 'Perception (Wisdom)', dc: 14 },
    disarm: { skill: 'Arcana', dc: 14 },
    native: ['Ruins', 'Old roads'],
    notes:
      'Hazard, Trap.\nPressure glyph fires darts. Nimbleness save DC 13 (success = half, no poison).\nDetect: Perception (Wisdom) DC 14. Disarm: Arcana DC 14 to unbind the glyph.\nPassive board token — does not roll initiative.',
  },
  {
    id: 'collapsing-ceiling',
    slug: 'collapsing-ceiling',
    name: 'Collapsing Ceiling',
    category: 'hazard',
    type: 'Trap',
    save: { ability: 'Nimbleness', dc: 15, onSuccess: 'Dives clear — half damage.' },
    effect: '2d8 Bludgeoning (falling rock)',
    detect: { skill: 'Perception (Wisdom)', dc: 15 },
    disarm: { skill: '—', dc: null, note: 'Cannot be disarmed; avoid the trigger plate.' },
    native: ['Abandoned mines', 'Caves'],
    notes:
      'Hazard, Trap.\nTrigger plate drops the ceiling. Nimbleness save DC 15 (success = half).\nDetect: Perception (Wisdom) DC 15. Cannot be disarmed — avoid the plate.\nPassive board token — does not roll initiative.',
  },
  {
    id: 'lurelight-snare',
    slug: 'lurelight-snare',
    name: 'Lurelight Snare',
    category: 'hazard',
    type: 'Trap',
    save: { ability: 'Wisdom', dc: 14, onSuccess: 'Resists the pull.' },
    effect: 'Charmed (drawn 10 ft toward the light); 1d6 Arcane on contact',
    detect: { skill: 'Arcana', dc: 13 },
    disarm: { skill: 'Arcana', dc: 14 },
    native: ['Misty forests', 'Old roads'],
    notes:
      'Hazard, Trap (arcane anomaly).\nAn untended lurelight. Wisdom save DC 14 or be Charmed and drawn 10 ft toward it; 1d6 Arcane on contact.\nDetect/Disarm: Arcana DC 13 / DC 14.\nPassive board token — does not roll initiative.',
  },
];

// Full registry: combatants + hazards. Consumers that only want one kind can
// filter on `category` (or use the named exports below).
export const solrynBestiary = [...combatants, ...hazards];
export const solrynCombatants = combatants;
export const solrynHazards = hazards;

// --- Display projection -----------------------------------------------------
// Format structured fields into the short strings used by the Solryn preset's
// statFields (systems.js: dr, speed, damage, soulcore).

function formatSpeeds(speeds = []) {
  return speeds
    .map((s, i) =>
      i === 0 && s.mode === 'walk'
        ? `${s.value} ${s.unit}`
        : i === 0
          ? `${s.value} ${s.unit} ${s.mode}`
          : `${s.mode} ${s.value} ${s.unit}`
    )
    .join(', ');
}

function formatAttacks(attacks = []) {
  if (attacks.length === 0) return '—';
  return attacks
    .map((a) => `${a.diceExpr} ${a.damageType}${a.note ? ` (${a.note})` : ''}`)
    .join(' / ');
}

function formatSoulCore(sc) {
  return sc ? `${sc.type} (DC ${sc.dc})` : '';
}

// Bridge a V1.3 combatant entry to the app's generic saved-creature shape.
// (Caller assigns the instance `id`.) Hazards are not creatures and are not
// passed through here — they live on the board, not the creature library.
export function toLibraryCreature(entry) {
  return {
    name: entry.name,
    systemId: 'solryn',
    maxHp: entry.hp ?? null,
    stats: {
      dr: String(entry.dr ?? ''),
      speed: formatSpeeds(entry.speeds),
      damage: formatAttacks(entry.attacks),
      soulcore: formatSoulCore(entry.soulCore),
    },
    notes: entry.notes,
  };
}
