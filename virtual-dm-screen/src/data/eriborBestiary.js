// ---------------------------------------------------------------------------
// Eribor bestiary registry — Solryn V1.3 schema
//
// Converted from the "Monsters of Eribor" canon doc (5e-style stat blocks)
// via the CR-to-TR pipeline (Master Doc 7.7): CR->TR, HP x0.55 (floor 16,
// ceiling 70 / 105 Legendary), DR = (AC-10)/2 clamped to the TR band, damage
// scaled into the TR damage band, resist/vuln/immune folded into flavor
// abilities, Soul Cores gated to notable/elite creatures (DC 12 + TR).
//
// Same V1.3 schema as solrynBestiary.js (kebab ids, category, speeds[],
// attacks[], soulCore, native). All entries are combatants (no traps in the
// source). See eribor_conversion_log.md for per-creature judgment notes.
// ---------------------------------------------------------------------------

export const eriborBestiary = [
  {
    "id": "acid-fly",
    "slug": "acid-fly",
    "name": "Acid Fly",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Easy",
    "tierRating": 1,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 10,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Acid Bite",
        "diceExpr": "2d4",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Acidic Glow",
        "description": "The Acid Fly emits a faint bioluminescent green glow from its thorax, dimly illuminating a 5-foot radius. The glow intensifies when it is agitated or ready to explode."
      },
      {
        "name": "Rotting Attraction",
        "description": "The Acid Fly is naturally drawn to the scent of rotting meat or fresh blood within 60 feet. If such material is present, it prioritizes flying toward it unless directly threatened."
      },
      {
        "name": "Swarm Instinct",
        "description": "Acid Flies tend to gather in large numbers. If at least three Acid Flies are within 5 feet of each other, they all gain Advantage on attack rolls against the same target."
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Fire Frailty",
        "description": "Takes double damage from Fire attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Easy (TR 1), Monstrosity. From Monsters of Eribor (5e CR 0.25)."
  },
  {
    "id": "queen-acid-fly",
    "slug": "queen-acid-fly",
    "name": "Queen Acid Fly",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 50,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Acid Spit",
        "diceExpr": "4d6",
        "damageType": "Acid",
        "note": ""
      },
      {
        "name": "Ravenous Bite",
        "diceExpr": "3d8",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Hive Mother",
        "description": "The Queen Acid Fly is surrounded by a constant swarm of Acid Flies. At the start of her turn, 1d6 Acid Flies (use Swarm of Insects stats, but deal acid damage instead of piercing) emerge from her bloated abdomen. She can control up to 10…"
      },
      {
        "name": "Acidward",
        "description": "Immune to Acid damage"
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, poisoned."
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 17
    },
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Monstrosity. From Monsters of Eribor (5e CR 10)."
  },
  {
    "id": "vulturis",
    "slug": "vulturis",
    "name": "Vulturis",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 41,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Beak",
        "diceExpr": "1d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Talons",
        "diceExpr": "2d6",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Glide",
        "description": "The Vulturis can extend its wings to slow its descent, traveling 10 feet forward for every 5 feet it falls. It takes no damage from falling and can move up to its speed horizontally while gliding. Carrion Ambusher. The Vulturis is a…"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be poisoned, diseased."
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns",
      "Crypts",
      "Frozen Wastes"
    ],
    "notes": "Tough (TR 3), Monstrosity. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "vulturis-bone-shaman",
    "slug": "vulturis-bone-shaman",
    "name": "Vulturis Bone Shaman",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 62,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Bone Staff",
        "diceExpr": "4d6",
        "damageType": "Bludgeoning",
        "note": ""
      },
      {
        "name": "Rotting Beak",
        "diceExpr": "1d8+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Glide",
        "description": "The Bone Shaman can extend its wings to slow its descent, moving 10 feet forward for every 5 feet it falls. It takes no damage from falling. Speaker of the Dead. The Bone Shaman can cast *speak with dead* once per short rest. It requires…"
      },
      {
        "name": "Rotting Beak",
        "description": "Rotting Beak. *Melee Weapon Attack:* +6 to hit, reach 5 ft., one target. Hit: 9 (1d8 + 3) piercing damage and the target must make a DC 15 Constitution saving throw or become poisoned for 1 minute. The target repeats…"
      },
      {
        "name": "Raise the Fallen",
        "description": "Raise the Fallen. The Bone Shaman animates a skeletal vulturis (use ghoul stats) from the remains of a fallen creature within 10 feet. Blackened Feather Swarm (once per encounter). The Bone Shaman flutters its wings,…"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be poisoned, diseased."
      }
    ],
    "soulCore": null,
    "native": [
      "Coastal Waters",
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Monstrosity. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "vulturis-deathlord",
    "slug": "vulturis-deathlord",
    "name": "Vulturis Deathlord",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Beak",
        "diceExpr": "3d10",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Talon Swipe",
        "diceExpr": "3d8",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Glide",
        "description": "The Deathlord can glide, moving 20 feet forward for every 5 feet it falls. It takes no damage from falling. Aura of Dread. Any creature that starts its turn within 10 feet of the Deathlord must make a DC 16 Wisdom saving throw or be…"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Bludgeoning from non-magical weapons-Hardened",
        "description": "Takes half damage from Bludgeoning from non-magical weapons attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be frightened, poisoned."
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 17
    },
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Monstrosity. From Monsters of Eribor (5e CR 9)."
  },
  {
    "id": "drakein-warrior",
    "slug": "drakein-warrior",
    "name": "Drakein Warrior",
    "category": "combatant",
    "type": "Humanoid",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 25,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Claw",
        "diceExpr": "1d8+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Drakeblade",
        "diceExpr": "2d6",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Pack Tactics",
        "description": "The Drakekin Warrior has advantage on attack rolls against a creature if at least one of the Drakekin's allies is within 5 feet of the creature and not incapacitated. Draconic Resilience. The Drakekin’s thick, scaled hide grants it a…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Humanoid. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "drakein-warlord",
    "slug": "drakein-warlord",
    "name": "Drakein Warlord",
    "category": "combatant",
    "type": "Humanoid",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Drakefang Greatsword",
        "diceExpr": "5d10",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Draconic Commander",
        "description": "All allied Drakekin within 30 feet gain advantage on melee attack rolls and saving throws against being frightened. Pack Tactics. The Warlord has advantage on attack rolls against a creature if at least one of the Warlord's allies is…"
      },
      {
        "name": "Multiattack",
        "description": "Multiattack. The Warlord makes three melee attacks with its Drakefang Greatsword. Drakefang Greatsword. *Melee Weapon Attack:* +9 to hit, reach 5 ft., one target. Hit: 15 (2d10 + 5) slashing damage plus 7 (2d6) fire…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Humanoid. From Monsters of Eribor (5e CR 8)."
  },
  {
    "id": "drakein-fire-priest",
    "slug": "drakein-fire-priest",
    "name": "Drakein Fire Priest",
    "category": "combatant",
    "type": "Humanoid",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 41,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Drakeflame Staff",
        "diceExpr": "5d6+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Fiery Devotion",
        "description": "Whenever the Fire Priest casts a spell that deals fire damage, it can choose one ally within 30 feet to gain 10 temporary hit points. Blessing of the Flame. All allied Drakekin within 30 feet deal an additional 4 (1d8) fire damage with…"
      },
      {
        "name": "Spellcasting",
        "description": "The Fire Priest is a 9th-level spellcaster. Its spellcasting ability is Wisdom (spell save DC 15, +7 to hit with spell attacks). It has the following spells prepared: Cantrips (At Will): Sacred Flame, Thaumaturgy, Fire Bolt 1st Level (4…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Humanoid. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "hydra",
    "slug": "hydra",
    "name": "Hydra",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 105,
    "dr": 6,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "swim"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "6d10",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Red Head",
        "description": "Immune to fire, vulnerable to cold"
      },
      {
        "name": "Blue Head",
        "description": "Immune to lightning, vulnerable to psychic"
      },
      {
        "name": "Green Head",
        "description": "Immune to poison, vulnerable to radiant"
      },
      {
        "name": "White Head",
        "description": "Immune to cold, vulnerable to fire"
      },
      {
        "name": "Black Head",
        "description": "Immune to acid, vulnerable to thunder"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Bludgeoning)-Hardened",
        "description": "Takes half damage from Bludgeoning) attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, stunned."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 18
    },
    "native": [
      "Wilderness"
    ],
    "notes": "Legendary (TR 6), Monstrosity. From Monsters of Eribor (5e CR 14)."
  },
  {
    "id": "hyena-gnoll",
    "slug": "hyena-gnoll",
    "name": "Hyena Gnoll",
    "category": "combatant",
    "type": "Humanoid",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 32,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "2d8",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Spear",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Pack Tactics",
        "description": "The hyena gnoll has advantage on an attack roll against a creature if at least one of its allies is within 5 feet of the creature and the ally isn’t incapacitated."
      },
      {
        "name": "Rampage",
        "description": "When the hyena gnoll reduces a creature to 0 hit points with a melee attack on its turn, it can take a bonus action to move up to half its speed and make a bite attack."
      },
      {
        "name": "Hyena Companion (Optional)",
        "description": "The hyena gnoll is often accompanied by a trained hyena, which acts independently but follows its commands. The hyena has the statistics of a regular hyena."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Humanoid. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "hyena-gnoll-barbarian-warlord",
    "slug": "hyena-gnoll-barbarian-warlord",
    "name": "Hyena Gnoll Barbarian Warlord",
    "category": "combatant",
    "type": "Humanoid",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 47,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Strike",
        "diceExpr": "4d8+1",
        "damageType": "Bludgeoning",
        "note": "scaled to TR band (source attack unparsed)"
      }
    ],
    "abilities": [
      {
        "name": "Pack Tactics",
        "description": "The warlord has advantage on an attack roll against a creature if at least one of its allies is within 5 feet of the creature and the ally isn’t incapacitated."
      },
      {
        "name": "Rage (Recharges after a Long Rest)",
        "description": "As a bonus action, the warlord enters a rage for 1 minute. While raging:"
      },
      {
        "name": "Reckless Attack",
        "description": "At the start of its turn, the warlord can make all melee attacks this turn with advantage, but attack rolls against it also have advantage until the start of its next turn."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Humanoid. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "hyena-gnoll-shaman",
    "slug": "hyena-gnoll-shaman",
    "name": "Hyena Gnoll Shaman",
    "category": "combatant",
    "type": "Humanoid",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 25,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Quarterstaff",
        "diceExpr": "2d6",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Pack Tactics",
        "description": "The hyena gnoll shaman has advantage on an attack roll against a creature if at least one of the shaman's allies is within 5 feet of the creature and the ally isn’t incapacitated. Spellcasting: The hyena gnoll shaman is a 4th-level…"
      },
      {
        "name": "Cantrips (at will)",
        "description": "*Druidcraft, Produce Flame, Thorn Whip*"
      }
    ],
    "soulCore": null,
    "native": [
      "The Abyss",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Humanoid. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "abyssal-maw",
    "slug": "abyssal-maw",
    "name": "Abyssal Maw",
    "category": "combatant",
    "type": "Aberration",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 50,
        "unit": "ft",
        "mode": "swim"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "3d12+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Tentacle Slam",
        "diceExpr": "2d10+3",
        "damageType": "Bludgeoning",
        "note": ""
      },
      {
        "name": "Tail Swipe",
        "diceExpr": "1d10",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Legendary Hunger",
        "description": "If the Abyssal Maw reduces a creature to 0 HP with a bite, it regains HP equal to half the creature’s maximum HP. Abyssal Regeneration: The Abyssal Maw regains 20 HP at the start of its turn unless it takes radiant or force damage.…"
      },
      {
        "name": "Hardened Vitality",
        "description": "Immune to Poison damage; cannot be poisoned."
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Infernal Core",
      "dc": 19
    },
    "native": [
      "The Abyss",
      "The Underdark"
    ],
    "notes": "Legendary (TR 7), Aberration. From Monsters of Eribor (5e CR 20)."
  },
  {
    "id": "thorned-spider",
    "slug": "thorned-spider",
    "name": "Thorned Spider",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 47,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d8+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Thorned Body",
        "description": "The thorned spider's body is covered in sharp thorns. A creature that touches the spider or hits it with a melee attack while within 5 feet of it takes 5 (1d10) piercing damage."
      },
      {
        "name": "Web Walker",
        "description": "The thorned spider can move across its own webs and other webs without being hindered by difficult terrain."
      },
      {
        "name": "Poison Resistance",
        "description": "The thorned spider has resistance to poison damage."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "shield-spider",
    "slug": "shield-spider",
    "name": "Shield Spider",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 41,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Boney Carapace",
        "description": "The Shield Spider’s AC is 16 due to its boney carapace, providing natural armor."
      },
      {
        "name": "Underground Ambusher",
        "description": "The Shield Spider has advantage on attack rolls against creatures that have not yet acted in combat when it ambushes from its underground nest."
      },
      {
        "name": "Spider Climb",
        "description": "The Shield Spider can climb difficult surfaces, including upside down on ceilings, without needing to make an ability check."
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Monstrosity. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "phase-spider",
    "slug": "phase-spider",
    "name": "Phase Spider",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 33,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "3d10+2",
        "damageType": "Lightning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Always Elusive",
        "description": "Attacks against the Phase Spider are always made at disadvantage."
      },
      {
        "name": "Lightning Bite",
        "description": "The Phase Spider’s bite deals lightning damage instead of poison."
      },
      {
        "name": "Phase Step (At Will)",
        "description": "As a bonus action, the Phase Spider magically teleports up to 10 feet to an unoccupied space it can see."
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Monstrosity. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "skull-spider",
    "slug": "skull-spider",
    "name": "Skull Spider",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 50,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d8+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Skull Carapace",
        "description": "The Skull Spider’s AC is 14 due to its hardened exoskeleton, providing natural armor."
      },
      {
        "name": "Undead Nature",
        "description": "The Skull Spider does not require air, food, drink, or sleep."
      },
      {
        "name": "Deathly Stealth",
        "description": "The Skull Spider has advantage on Dexterity (Stealth) checks made to hide in dark or dimly lit areas."
      },
      {
        "name": "Spider Climb",
        "description": "The Skull Spider can climb difficult surfaces, including upside down on ceilings, without needing to make an ability check."
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be poisoned."
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 16
    },
    "native": [
      "Shadowlands",
      "Crypts",
      "Ruins"
    ],
    "notes": "Deadly (TR 4), Undead. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "arachnid-horror",
    "slug": "arachnid-horror",
    "name": "Arachnid Horror",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 41,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d8+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Web Trap",
        "description": "The arachnid horror can use its web to create a trap on the ground or in the air. As an action, the arachnid horror can create a 10-foot cube of webbing. The area becomes difficult terrain, and a creature entering or starting its turn in…"
      },
      {
        "name": "Venomous Bite",
        "description": "A creature that takes damage from the arachnid horror's bite attack must succeed on a DC 15 Constitution saving throw or be poisoned for 1 minute. While poisoned in this way, the creature is also paralyzed. The creature can repeat the…"
      },
      {
        "name": "Wall Climb",
        "description": "The arachnid horror can climb difficult surfaces, including upside down on ceilings, without needing to make an ability check."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "bone-naga",
    "slug": "bone-naga",
    "name": "Bone Naga",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 47,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "swim"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "5d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "2d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Undead Nature",
        "description": "The Bone Naga does not require air, food, drink, or sleep."
      },
      {
        "name": "Rejuvenation",
        "description": "If destroyed, the Bone Naga regains all its hit points in 24 hours unless holy water is sprinkled on its remains or a Remove Curse, Greater Restoration, or Wish spell is cast on them."
      },
      {
        "name": "Spellcasting",
        "description": "The Bone Naga is a 10th-level spellcaster. Its spellcasting ability is Intelligence (spell save DC 15, +7 to hit with spell attacks). It has the following spells prepared: Cantrips (at will): *Chill Touch, Mage Hand, Minor Illusion"
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be poisoned."
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 17
    },
    "native": [
      "The Abyss",
      "Crypts",
      "Ruins"
    ],
    "notes": "Deadly (TR 5), Undead. From Monsters of Eribor (5e CR 8)."
  },
  {
    "id": "bloated-zombie",
    "slug": "bloated-zombie",
    "name": "Bloated Zombie",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "2d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Undead Fortitude",
        "description": "If damage reduces the Bloated Zombie to 0 hit points, it must make a DC 5 + the damage taken Constitution saving throw, unless the damage is radiant or from a critical hit. On a success, it drops to 1 HP instead."
      },
      {
        "name": "Slow Movement",
        "description": "Due to its bloated and decayed form, the Bloated Zombie's speed is 20 feet."
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": null,
    "native": [
      "Crypts",
      "Ruins"
    ],
    "notes": "Tough (TR 2), Undead. From Monsters of Eribor (5e CR 2)."
  },
  {
    "id": "swift-zombie",
    "slug": "swift-zombie",
    "name": "Swift Zombie",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 19,
    "dr": 3,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Claw",
        "diceExpr": "1d6",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Bite",
        "diceExpr": "2d4",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Slam",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Undead Fortitude",
        "description": "If damage reduces the Swift Zombie to 0 HP, it must make a DC 5 + the damage taken Constitution saving throw, unless the damage is radiant or from a critical hit. On a success, it drops to 1 HP instead."
      },
      {
        "name": "Accelerated Speed",
        "description": "The Swift Zombie’s unnaturally enhanced agility grants it a speed of 40 feet."
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": null,
    "native": [
      "Coastal Waters",
      "Crypts",
      "Ruins"
    ],
    "notes": "Tough (TR 3), Undead. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "spectral-knight",
    "slug": "spectral-knight",
    "name": "Spectral Knight",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 58,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Ethereal Sword",
        "diceExpr": "4d8+1",
        "damageType": "Force",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Ethereal Sight",
        "description": "The Spectral Knight can see 60 ft. into the Ethereal Plane when it is on the Material Plane, and vice versa."
      },
      {
        "name": "Incorporeal Movement",
        "description": "The Spectral Knight can move through other creatures and objects as if they were difficult terrain. It takes 5 (1d10) force damage if it ends its turn inside an object."
      },
      {
        "name": "Undead Nature",
        "description": "The Spectral Knight does not require air, food, drink, or sleep."
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, prone, restrained."
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 16
    },
    "native": [
      "The Abyss",
      "Frozen Wastes",
      "Crypts"
    ],
    "notes": "Deadly (TR 4), Undead. From Monsters of Eribor (5e CR 7)."
  },
  {
    "id": "spectral-sorcerer",
    "slug": "spectral-sorcerer",
    "name": "Spectral Sorcerer",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 50,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Spectral Touch",
        "diceExpr": "5d6",
        "damageType": "Necrotic",
        "note": ""
      },
      {
        "name": "Necrotic Bolt",
        "diceExpr": "3d6",
        "damageType": "Necrotic",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Incorporeal Movement",
        "description": "The Spectral Sorcerer can move through other creatures and objects as if they were difficult terrain. It takes 5 (1d10) force damage if it ends its turn inside an object."
      },
      {
        "name": "Undead Nature",
        "description": "The Spectral Sorcerer does not require air, food, drink, or sleep."
      },
      {
        "name": "Spellcasting",
        "description": "The Spectral Sorcerer is a 12th-level spellcaster. Its spellcasting ability is Charisma (spell save DC 16, +8 to hit with spell attacks). It has the following spells prepared:"
      },
      {
        "name": "Cantrips (at will)",
        "description": "*Chill Touch, Mage Hand, Minor Illusion, Prestidigitation*"
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, prone, restrained."
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 17
    },
    "native": [
      "Crypts",
      "Ruins"
    ],
    "notes": "Deadly (TR 5), Undead. From Monsters of Eribor (5e CR 8)."
  },
  {
    "id": "shadow-specter",
    "slug": "shadow-specter",
    "name": "Shadow Specter",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 25,
    "dr": 4,
    "speeds": [
      {
        "value": 0,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Life Drain",
        "diceExpr": "3d6",
        "damageType": "Necrotic",
        "note": ""
      },
      {
        "name": "Shadow Bolt",
        "diceExpr": "2d6+1",
        "damageType": "Necrotic",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Incorporeal Movement",
        "description": "The Shadow Specter can move through other creatures and objects as if they were difficult terrain. It takes 5 (1d10) force damage if it ends its turn inside an object."
      },
      {
        "name": "Shadowy Form",
        "description": "While in dim light or darkness, the Shadow Specter has advantage on Dexterity (Stealth) checks and is invisible to creatures with darkvision."
      },
      {
        "name": "Weakness to Bright Light",
        "description": "When exposed to bright light, the Shadow Specter takes 10 (3d6) radiant damage at the start of each of its turns and has disadvantage on attack rolls and ability checks. If it takes damage from bright light, it must succeed on a DC 13…"
      },
      {
        "name": "Possess Shadow",
        "description": "The Shadow Specter can attempt to possess a creature’s shadow. As an action, the Specter targets one creature it can see within 30 feet. The target must succeed on a DC 15 Charisma saving throw or be possessed for 1 hour. While possessed:"
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Necroticward",
        "description": "Immune to Necrotic damage"
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Thunder-Hardened",
        "description": "Takes half damage from Thunder attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, grappled, paralyzed, petrified, prone, restrained, unconscious."
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 16
    },
    "native": [
      "Shadowlands",
      "Crypts",
      "Ruins"
    ],
    "notes": "Deadly (TR 4), Undead. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "ghost",
    "slug": "ghost",
    "name": "Ghost",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 25,
    "dr": 3,
    "speeds": [
      {
        "value": 0,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Withering Touch",
        "diceExpr": "4d6",
        "damageType": "Necrotic",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Ethereal Sight",
        "description": "The ghost can see 60 feet into the Ethereal Plane when it is on the Material Plane, and vice versa."
      },
      {
        "name": "Incorporeal Movement",
        "description": "The ghost can move through other creatures and objects as if they were difficult terrain. It takes 5 (1d10) force damage if it ends its turn inside an object."
      },
      {
        "name": "Mournful Task",
        "description": "Upon encountering the players, there is a 50% chance (1d20; 1-10 = hostile, 11-20 = non-hostile) that the ghost is non-hostile. If non-hostile, the ghost offers the players a task related to its unfinished business."
      },
      {
        "name": "Etherealness",
        "description": "The ghost can move into the Ethereal Plane as an action. While on the Ethereal Plane, the ghost is invisible and cannot be attacked or affect the Material Plane."
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Necroticward",
        "description": "Immune to Necrotic damage"
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Thunder-Hardened",
        "description": "Takes half damage from Thunder attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, grappled, paralyzed, petrified, prone, restrained, unconscious."
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Crypts",
      "Ruins"
    ],
    "notes": "Tough (TR 3), Undead. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "soul-bound-lich",
    "slug": "soul-bound-lich",
    "name": "Soul-Bound Lich",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 74,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Paralyzing Touch",
        "diceExpr": "10d6",
        "damageType": "Cold",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Rejuvenation",
        "description": "If the Soul-Bound Lich is destroyed, it regains all its hit points in 1d10 days unless a Remove Curse, Greater Restoration, or Wish spell is cast on its remains."
      },
      {
        "name": "Disguise Self",
        "description": "The Soul-Bound Lich can cast Disguise Self at will without expending a spell slot. It uses this ability to appear as a kind older traveler."
      },
      {
        "name": "Soul Bound",
        "description": "The Soul-Bound Lich can bind its soul to a child's body. When it does so, the child falls ill within 1d4 days after the lich leaves the village. The child must make a DC 18 Constitution saving throw or be possessed by the lich. If the…"
      },
      {
        "name": "Spellcasting",
        "description": "The Soul-Bound Lich is an 18th-level spellcaster. Its spellcasting ability is Intelligence (spell save DC 18, +10 to hit with spell attacks). It has the following spells prepared:"
      },
      {
        "name": "Cantrips (at will)",
        "description": "Chill Touch, Mage Hand, Minor Illusion, Prestidigitation"
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Necroticward",
        "description": "Immune to Necrotic damage"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 18
    },
    "native": [
      "Crypts",
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Undead. From Monsters of Eribor (5e CR 12)."
  },
  {
    "id": "aether-wraith",
    "slug": "aether-wraith",
    "name": "Aether Wraith",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 74,
    "dr": 6,
    "speeds": [
      {
        "value": 0,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Spectral Claw",
        "diceExpr": "10d6",
        "damageType": "Necrotic",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Incorporeal Movement",
        "description": "The Aether Wraith can move through other creatures and objects as if they were difficult terrain. It takes 5 (1d10) force damage if it ends its turn inside an object. Mana Nullification Aura. Creatures within 30 feet of the Aether Wraith…"
      },
      {
        "name": "Hit",
        "description": "Hit:* 21 (6d6) necrotic damage. If the target is a spellcaster, they lose one spell slot of the highest level they have available. Envelop (once per encounter). The Aether Wraith attempts to envelop a creature within 30…"
      },
      {
        "name": "Undying Husk",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Necroticward",
        "description": "Immune to Necrotic damage"
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Thunder-Hardened",
        "description": "Takes half damage from Thunder attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, grappled, paralyzed, petrified, prone, restrained, stunned."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 18
    },
    "native": [
      "Crypts",
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Undead. From Monsters of Eribor (5e CR 12)."
  },
  {
    "id": "magical-ooze",
    "slug": "magical-ooze",
    "name": "Magical Ooze",
    "category": "combatant",
    "type": "Ooze",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 28,
    "dr": 4,
    "speeds": [
      {
        "value": 10,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Pseudopod",
        "diceExpr": "4d8+1",
        "damageType": "Acid",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Amorphous",
        "description": "The Magical Ooze can move through a space as narrow as 1 inch wide without squeezing."
      },
      {
        "name": "Split",
        "description": "When the Magical Ooze reaches 0 hit points, it splits into two identical oozes, each with full hit points. Each clone is capable of splitting again if its hit points reach 0, following the same rules."
      },
      {
        "name": "Resilient",
        "description": "The Magical Ooze has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be blinded, charmed, deafened, frightened, prone."
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns"
    ],
    "notes": "Deadly (TR 4), Ooze. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "brontosaurus",
    "slug": "brontosaurus",
    "name": "Brontosaurus",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 67,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Stomp",
        "diceExpr": "2d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "2d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Trampling Charge",
        "description": "If the Brontosaurus moves at least 20 feet straight toward a creature and then hits it with a stomp attack on the same turn, the target must succeed on a DC 16 Strength saving throw or be knocked prone. If the target is prone, the…"
      },
      {
        "name": "None-Hardened",
        "description": "Takes half damage from None attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be none."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "velociraptor",
    "slug": "velociraptor",
    "name": "Velociraptor",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Easy",
    "tierRating": 1,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "1d4",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claws",
        "diceExpr": "1d4",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Pack Tactics",
        "description": "The velociraptor has advantage on an attack roll against a creature if at least one of the velociraptor’s allies is within 5 feet of the creature and the ally isn’t incapacitated. Pounce. If the velociraptor moves at least 20 feet straight…"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Easy (TR 1), Beast. From Monsters of Eribor (5e CR 0.25)."
  },
  {
    "id": "tyrannosaurus-rex",
    "slug": "tyrannosaurus-rex",
    "name": "Tyrannosaurus Rex",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 50,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "3d12",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "2d8+1",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Beast. From Monsters of Eribor (5e CR 8)."
  },
  {
    "id": "triceratops",
    "slug": "triceratops",
    "name": "Triceratops",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 52,
    "dr": 4,
    "speeds": [
      {
        "value": 50,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Gore",
        "diceExpr": "2d8+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Stomp",
        "diceExpr": "2d10",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "pteranodon",
    "slug": "pteranodon",
    "name": "Pteranodon",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Easy",
    "tierRating": 1,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 10,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Beak",
        "diceExpr": "1d4",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Talons",
        "diceExpr": "1d4",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Keen Sight",
        "description": "The pteranodon has advantage on Wisdom (Perception) checks that rely on sight."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Easy (TR 1), Beast. From Monsters of Eribor (5e CR 0.25)."
  },
  {
    "id": "stone-golem",
    "slug": "stone-golem",
    "name": "Stone Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "6d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are considered magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      }
    ],
    "soulCore": null,
    "native": [
      "Ruins"
    ],
    "notes": "Deadly (TR 5), Construct. From Monsters of Eribor (5e CR 10)."
  },
  {
    "id": "iron-golem",
    "slug": "iron-golem",
    "name": "Iron Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 105,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "7d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are considered magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Fireward",
        "description": "Immune to Fire damage"
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 16)."
  },
  {
    "id": "clay-golem",
    "slug": "clay-golem",
    "name": "Clay Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "5d10",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Berserk",
        "description": "When the golem starts its turn with 60 HP or fewer, roll a d6. On a 6, the golem goes berserk. While berserk, it attacks the nearest creature. If no creature is nearby, it attacks an object smaller than itself. The golem remains berserk…"
      },
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Acidward",
        "description": "Immune to Acid damage"
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      }
    ],
    "soulCore": null,
    "native": [
      "Ruins"
    ],
    "notes": "Deadly (TR 5), Construct. From Monsters of Eribor (5e CR 9)."
  },
  {
    "id": "flesh-golem",
    "slug": "flesh-golem",
    "name": "Flesh Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 51,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "4d8+1",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Berserk",
        "description": "When the golem starts its turn with 40 HP or fewer, roll a d6. On a 6, the golem goes berserk. While berserk, it attacks the nearest creature. If no creature is nearby, it attacks an object smaller than itself. The golem remains berserk…"
      },
      {
        "name": "Aversion to Fire",
        "description": "If the golem takes fire damage, it has disadvantage on attack rolls and ability checks until the end of its next turn."
      },
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Lightning Absorption",
        "description": "If the golem takes lightning damage, it regains HP equal to the damage dealt instead of taking damage."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Lightningward",
        "description": "Immune to Lightning damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      }
    ],
    "soulCore": null,
    "native": [
      "Ruins"
    ],
    "notes": "Deadly (TR 4), Construct. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "glass-golem",
    "slug": "glass-golem",
    "name": "Glass Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 62,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "3d10+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Reflective Surface",
        "description": "When the golem is targeted by a spell that requires a ranged attack roll, roll a d6. On a 4 or higher, the spell is reflected back at the caster as though it originated from the golem, turning the caster into the target."
      },
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Thunder Frailty",
        "description": "Takes double damage from Thunder attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      }
    ],
    "soulCore": null,
    "native": [
      "Ruins"
    ],
    "notes": "Deadly (TR 4), Construct. From Monsters of Eribor (5e CR 7)."
  },
  {
    "id": "wood-golem",
    "slug": "wood-golem",
    "name": "Wood Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "6d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Fire Frailty",
        "description": "Takes double damage from Fire attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Ruins"
    ],
    "notes": "Deadly (TR 5), Construct. From Monsters of Eribor (5e CR 8)."
  },
  {
    "id": "ice-golem",
    "slug": "ice-golem",
    "name": "Ice Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 92,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "7d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Coldward",
        "description": "Immune to Cold damage"
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Fire Frailty",
        "description": "Takes double damage from Fire attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Frozen Wastes",
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 11)."
  },
  {
    "id": "fire-golem",
    "slug": "fire-golem",
    "name": "Fire Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 103,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "7d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Heated Body",
        "description": "A creature that touches the golem or hits it with a melee attack while within 5 feet of it takes 10 (3d6) fire damage."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Fireward",
        "description": "Immune to Fire damage"
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Cold Frailty",
        "description": "Takes double damage from Cold attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 12)."
  },
  {
    "id": "lightning-golem",
    "slug": "lightning-golem",
    "name": "Lightning Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 98,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "7d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Charged Body",
        "description": "A creature that touches the golem or hits it with a melee attack while within 5 feet of it takes 10 (3d6) lightning damage."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Lightningward",
        "description": "Immune to Lightning damage"
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Cold Frailty",
        "description": "Takes double damage from Cold attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 12)."
  },
  {
    "id": "crystal-golem",
    "slug": "crystal-golem",
    "name": "Crystal Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 105,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "6d10",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form."
      },
      {
        "name": "Magic Resistance",
        "description": "The golem has advantage on saving throws against spells and other magical effects."
      },
      {
        "name": "Magic Weapons",
        "description": "The golem's weapon attacks are magical."
      },
      {
        "name": "Reflective Body",
        "description": "When the golem is hit by a ranged spell attack that targets only the golem, roll a d6. On a 4 or higher, the spell is reflected back at the caster, as if it originated from the golem."
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Thunder Frailty",
        "description": "Takes double damage from Thunder attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Shadowlands",
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 13)."
  },
  {
    "id": "shadow-golem",
    "slug": "shadow-golem",
    "name": "Shadow Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 92,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "4d8+1",
        "damageType": "Bludgeoning",
        "note": ""
      },
      {
        "name": "Shadowy Grasp",
        "diceExpr": "3d8+1",
        "damageType": "Necrotic",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form. Magic Resistance. The golem has advantage on saving throws against spells and other magical effects. Magic Weapons. The golem’s weapon attacks are magical. Shadow…"
      },
      {
        "name": "Multiattack",
        "description": "Multiattack. The golem makes two slam or shadowy grasp attacks. Slam. *Melee Weapon Attack:* +10 to hit, reach 5 ft., one target. *Hit:* 18 (3d8 + 5) bludgeoning damage. Shadowy Grasp. *Melee Weapon Attack:* +10 to hit,…"
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Necroticward",
        "description": "Immune to Necrotic damage"
      },
      {
        "name": "Bludgeoningward",
        "description": "Immune to Bludgeoning damage"
      },
      {
        "name": "Piercingward",
        "description": "Immune to Piercing damage"
      },
      {
        "name": "Spectral Resilience",
        "description": "Immune to nonmagical weapon damage"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Deserts",
      "Shadowlands",
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 11)."
  },
  {
    "id": "sand-golem",
    "slug": "sand-golem",
    "name": "Sand Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 105,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "7d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form. Magic Resistance. The golem has advantage on saving throws against spells and other magical effects. Magic Weapons. The golem’s weapon attacks are magical. Sand Cloak.…"
      },
      {
        "name": "Multiattack",
        "description": "Multiattack. The golem makes two slam attacks. Slam. *Melee Weapon Attack:* +10 to hit, reach 5 ft., one target. *Hit:* 19 (3d8 + 6) bludgeoning damage. Sandstorm Blast (once per encounter). The golem releases a…"
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Deserts",
      "Storm Coasts",
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 11)."
  },
  {
    "id": "earth-golem",
    "slug": "earth-golem",
    "name": "Earth Golem",
    "category": "combatant",
    "type": "Construct",
    "threatTier": "Legendary",
    "tierRating": 6,
    "hp": 105,
    "dr": 6,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Slam",
        "diceExpr": "4d10",
        "damageType": "Bludgeoning",
        "note": ""
      },
      {
        "name": "Rock Throw",
        "diceExpr": "2d10+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Immutable Form",
        "description": "The golem is immune to any spell or effect that would alter its form. Magic Resistance. The golem has advantage on saving throws against spells and other magical effects. Magic Weapons. The golem’s weapon attacks are magical. Earth Glide.…"
      },
      {
        "name": "Multiattack",
        "description": "Multiattack. The golem makes two slam attacks. Slam. *Melee Weapon Attack:* +12 to hit, reach 5 ft., one target. *Hit:* 21 (3d10 + 7) bludgeoning damage. Rock Throw. *Ranged Weapon Attack:* +12 to hit, range 30/60 ft.,…"
      },
      {
        "name": "Lifeless Frame",
        "description": "Immune to Poison damage; cannot be exhausted or poisoned."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, petrified."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR6 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Earthen Core",
      "dc": 18
    },
    "native": [
      "Ruins"
    ],
    "notes": "Legendary (TR 6), Construct. From Monsters of Eribor (5e CR 12)."
  },
  {
    "id": "insectoids",
    "slug": "insectoids",
    "name": "Insectoids",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Easy",
    "tierRating": 1,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Claw Attack",
        "diceExpr": "1d6+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Perfect Camouflage",
        "description": "When the small rock crab is not moving, it is indistinguishable from a boulder. It has advantage on Dexterity (Stealth) checks made to hide in rocky terrain. Creatures that fail a DC 13 Wisdom (Perception) check cannot discern that the…"
      },
      {
        "name": "Amphibious",
        "description": "The small rock crab can breathe air and water."
      },
      {
        "name": "Sneak Attack",
        "description": "The small rock crab deals an extra 1d6 damage to one creature it hits with an attack if it has advantage on the attack roll."
      }
    ],
    "soulCore": null,
    "native": [
      "The Nine Hells",
      "Caverns",
      "Frozen Wastes"
    ],
    "notes": "Easy (TR 1), Beast. From Monsters of Eribor (5e CR 0.5)."
  },
  {
    "id": "rock-crab",
    "slug": "rock-crab",
    "name": "Rock Crab",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 18,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Claw Attack",
        "diceExpr": "2d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Perfect Camouflage",
        "description": "When the rock crab is not moving, it is indistinguishable from a boulder. It has advantage on Dexterity (Stealth) checks made to hide in rocky terrain. Creatures that fail a DC 15 Wisdom (Perception) check cannot discern that the rock crab…"
      },
      {
        "name": "Amphibious",
        "description": "The rock crab can breathe air and water."
      },
      {
        "name": "Sneak Attack",
        "description": "The rock crab deals an extra 2d6 damage to one creature it hits with an attack if it has advantage on the attack roll."
      }
    ],
    "soulCore": null,
    "native": [
      "The Nine Hells",
      "Wilderness"
    ],
    "notes": "Tough (TR 2), Beast. From Monsters of Eribor (5e CR 1)."
  },
  {
    "id": "giant-rock-crab",
    "slug": "giant-rock-crab",
    "name": "Giant Rock Crab",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 37,
    "dr": 4,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Claw Attack",
        "diceExpr": "4d6",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Perfect Camouflage",
        "description": "When the giant rock crab is not moving, it is indistinguishable from a boulder. It has advantage on Dexterity (Stealth) checks made to hide in rocky terrain. Creatures that fail a DC 17 Wisdom (Perception) check cannot discern that the…"
      },
      {
        "name": "Amphibious",
        "description": "The giant rock crab can breathe air and water."
      },
      {
        "name": "Sneak Attack",
        "description": "The giant rock crab deals an extra 3d6 damage to one creature it hits with an attack if it has advantage on the attack roll."
      }
    ],
    "soulCore": null,
    "native": [
      "The Nine Hells",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "giant-praying-mantis",
    "slug": "giant-praying-mantis",
    "name": "Giant Praying Mantis",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 29,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Scythe Attack",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Mandibles",
        "diceExpr": "1d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Ambusher",
        "description": "The giant praying mantis has advantage on attack rolls against creatures it has surprised."
      },
      {
        "name": "Camouflage",
        "description": "The giant praying mantis can use its natural coloration to blend into its surroundings. While motionless, it is indistinguishable from the surrounding vegetation. It has advantage on Dexterity (Stealth) checks made to hide."
      },
      {
        "name": "Keen Senses",
        "description": "The giant praying mantis has advantage on Wisdom (Perception) checks that rely on sight."
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "frostbite-mantis",
    "slug": "frostbite-mantis",
    "name": "Frostbite Mantis",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 51,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Claws",
        "diceExpr": "2d8+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Bite",
        "diceExpr": "2d10",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Icy Aura",
        "description": "At the start of each of the frostbite mantis's turns, each creature within 10 feet of it takes 5 (1d10) cold damage, and any nonmagical liquid within the area freezes."
      },
      {
        "name": "Frostbite",
        "description": "When the frostbite mantis hits a creature with its claw attack, the target must succeed on a DC 15 Constitution saving throw or take 14 (4d6) cold damage and have its speed reduced by 10 feet until the end of its next turn."
      },
      {
        "name": "Camouflage",
        "description": "The frostbite mantis has advantage on Dexterity (Stealth) checks made to hide in snowy or icy terrain. While motionless, it is indistinguishable from its surroundings."
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "magma-mantis",
    "slug": "magma-mantis",
    "name": "Magma Mantis",
    "category": "combatant",
    "type": "Elemental",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 52,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Claws",
        "diceExpr": "2d8+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Bite",
        "diceExpr": "2d10",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Lava Blood",
        "description": "When the magma mantis takes damage from a melee attack, its lava-like blood splashes on the attacker. The attacker must succeed on a DC 15 Dexterity saving throw or take 14 (4d6) fire damage."
      },
      {
        "name": "Fiery Strike",
        "description": "When the magma mantis hits a creature with its claws, the target takes an additional 10 (3d6) fire damage. If the target is a flammable object, it ignites and continues to burn until extinguished."
      },
      {
        "name": "Heat Immunity",
        "description": "The magma mantis is immune to fire damage and can withstand extreme heat without harm."
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 16
    },
    "native": [
      "Volcanic Wastes",
      "Elemental Planes"
    ],
    "notes": "Deadly (TR 4), Elemental. From Monsters of Eribor (5e CR 7)."
  },
  {
    "id": "venomous-swarm",
    "slug": "venomous-swarm",
    "name": "Venomous Swarm",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 20,
    "dr": 2,
    "speeds": [
      {
        "value": 10,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bites",
        "diceExpr": "2d6+2",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Swarm",
        "description": "The swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny insect. The swarm can't regain hit points or gain temporary hit points."
      },
      {
        "name": "Venomous Sting",
        "description": "A creature that starts its turn in the swarm's space must make a DC 13 Constitution saving throw, taking 7 (2d6) poison damage on a failed save, or half as much damage on a successful one."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Slashing-Hardened",
        "description": "Takes half damage from Slashing attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, petrified, prone, restrained, stunned."
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Tough (TR 2), Beast. From Monsters of Eribor (5e CR 2)."
  },
  {
    "id": "burrowing-beetle",
    "slug": "burrowing-beetle",
    "name": "Burrowing Beetle",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 36,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Mandibles",
        "diceExpr": "1d10+3",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Acidic Spit",
        "diceExpr": "1d8",
        "damageType": "Acid",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Burrower",
        "description": "The burrowing beetle can burrow through earth and unworked stone at a speed of 20 feet. When it burrows into unprotected flesh, it deals additional damage."
      },
      {
        "name": "Armor Plating",
        "description": "The burrowing beetle's thick exoskeleton provides it with enhanced protection, granting it a higher armor class."
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "fire-ant-colossus",
    "slug": "fire-ant-colossus",
    "name": "Fire Ant Colossus",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 66,
    "dr": 5,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Mandible Crush",
        "diceExpr": "5d10",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Fire Aura",
        "description": "At the start of each of the fire ant colossus's turns, each creature within 10 feet of it takes 10 (3d6) fire damage, and flammable objects in the area that aren't being worn or carried ignite. A creature that touches the fire ant colossus…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 17
    },
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Beast. From Monsters of Eribor (5e CR 10)."
  },
  {
    "id": "summoned-fire-ants",
    "slug": "summoned-fire-ants",
    "name": "Summoned Fire Ants",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bites",
        "diceExpr": "3d4+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Swarm",
        "description": "The swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny fire ant. The swarm can't regain hit points or gain temporary hit points."
      },
      {
        "name": "Fire Aura",
        "description": "At the start of each of the swarm's turns, each creature in the swarm's space takes 3 (1d6) fire damage, and flammable objects in the area that aren't being worn or carried ignite. A creature that touches the swarm or hits it with a melee…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, petrified, prone, restrained, stunned."
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Tough (TR 2), Beast. From Monsters of Eribor (5e CR 1)."
  },
  {
    "id": "necrotic-scarab",
    "slug": "necrotic-scarab",
    "name": "Necrotic Scarab",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 37,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Claw Attack",
        "diceExpr": "5d6+2",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Necrotic Touch",
        "description": "When the necrotic scarab hits a creature with its claw attack, the target must succeed on a DC 15 Constitution saving throw or take 14 (4d6) necrotic damage and have its hit point maximum reduced by the same amount. The reduction lasts…"
      },
      {
        "name": "Corpse Reanimation",
        "description": "As an action, the necrotic scarab can touch a corpse within 5 feet and reanimate it as a zombie under its control. The zombie acts on the necrotic scarab's initiative and obeys its mental commands. The necrotic scarab can control up to…"
      },
      {
        "name": "Carapace Shield",
        "description": "The necrotic scarab's tough exoskeleton grants it resistance to bludgeoning, piercing, and slashing damage from nonmagical attacks. Once per day, the necrotic scarab can use its carapace to shield itself from harm, gaining temporary hit…"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, paralyzed, poisoned."
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 16
    },
    "native": [
      "Crypts",
      "Ruins"
    ],
    "notes": "Deadly (TR 4), Undead. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "chimeric-insectoid",
    "slug": "chimeric-insectoid",
    "name": "Chimeric Insectoid",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 47,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Claw Attack",
        "diceExpr": "1d8+2",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Stinger Attack",
        "diceExpr": "3d8",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Adaptive Morphing",
        "description": "The chimeric insectoid can adapt its abilities based on the situation. As a bonus action, it can choose one of the following adaptations:"
      },
      {
        "name": "Ant Strength",
        "description": "Gain advantage on Strength checks and saving throws for 1 minute."
      },
      {
        "name": "Beetle Armor",
        "description": "Gain a +2 bonus to AC for 1 minute."
      },
      {
        "name": "Wasp Agility",
        "description": "Gain advantage on Dexterity checks and saving throws for 1 minute."
      },
      {
        "name": "Multi-Strike",
        "description": "The chimeric insectoid can make multiple attacks in a single turn. It can make three attacks: two with its claws and one with its stinger."
      },
      {
        "name": "Toxic Spray",
        "description": "The chimeric insectoid can expel a spray of toxic venom. As an action, it can release a 30-foot cone of toxic spray. Each creature in that area must make a DC 15 Constitution saving throw, taking 28 (8d6) poison damage on a failed save, or…"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Monstrosity. From Monsters of Eribor (5e CR 7)."
  },
  {
    "id": "lightning-bug-leviathan",
    "slug": "lightning-bug-leviathan",
    "name": "Lightning Bug Leviathan",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Tail Attack",
        "diceExpr": "3d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Blinding Flash",
        "description": "As a bonus action, the lightning bug leviathan can emit a blinding flash of light in a 30-foot radius. Each creature in that area must succeed on a DC 17 Constitution saving throw or be blinded until the end of their next turn."
      },
      {
        "name": "Electric Shock",
        "description": "When the lightning bug leviathan hits a creature with its bite or tail attack, the target must succeed on a DC 17 Constitution saving throw or take an additional 22 (4d10) lightning damage and be stunned until the end of their next turn."
      },
      {
        "name": "Flight",
        "description": "The lightning bug leviathan can fly at a speed of 80 feet. It can hover in place and maneuver with great agility."
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 17
    },
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Monstrosity. From Monsters of Eribor (5e CR 10)."
  },
  {
    "id": "hive-mind-queen",
    "slug": "hive-mind-queen",
    "name": "Hive Mind Queen",
    "category": "combatant",
    "type": "Monstrosity",
    "threatTier": "Deadly",
    "tierRating": 5,
    "hp": 70,
    "dr": 5,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 50,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Sting",
        "diceExpr": "4d8",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claws",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Hive Control",
        "description": "The hive mind queen can telepathically communicate with and command any insect within 1 mile of her. These insects obey her commands without question and act on her initiative."
      },
      {
        "name": "Pheromone Manipulation",
        "description": "The hive mind queen can release pheromones to influence the behavior of other creatures. As an action, she can choose one of the following effects:"
      },
      {
        "name": "Calm",
        "description": "All creatures within 30 feet of the queen must succeed on a DC 18 Wisdom saving throw or be charmed for 1 minute."
      },
      {
        "name": "Fear",
        "description": "All creatures within 30 feet of the queen must succeed on a DC 18 Wisdom saving throw or be frightened for 1 minute."
      },
      {
        "name": "Rage",
        "description": "All insects within 30 feet of the queen gain advantage on attack rolls and deal an extra 1d6 damage for 1 minute."
      },
      {
        "name": "Royal Guard",
        "description": "The hive mind queen is always accompanied by 1d4 + 2 royal guard insects. These loyal protectors have an AC of 16, 50 hit points, and can make one attack per turn with a +6 to hit, dealing 12 (2d8 + 3) piercing damage. They act on the…"
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 17
    },
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 5), Monstrosity. From Monsters of Eribor (5e CR 10)."
  },
  {
    "id": "royal-swarm",
    "slug": "royal-swarm",
    "name": "Royal Swarm",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 28,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bites",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Venomous Sting",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Swarm",
        "description": "The royal swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny insect. The swarm can't regain hit points or gain temporary hit points."
      },
      {
        "name": "Hive Loyalty",
        "description": "The royal swarm has advantage on attack rolls when it is within 30 feet of the Hive Mind Queen and has at least one ally within 5 feet of the target that isn't incapacitated."
      },
      {
        "name": "Protect the Queen",
        "description": "When a creature makes an attack against the Hive Mind Queen and is within 5 feet of the royal swarm, the swarm can use its reaction to impose disadvantage on the attack roll."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Slashing-Hardened",
        "description": "Takes half damage from Slashing attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, petrified, prone, restrained, stunned."
      }
    ],
    "soulCore": null,
    "native": [
      "Swamps",
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "swamp-leech",
    "slug": "swamp-leech",
    "name": "Swamp Leech",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 36,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "swim"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "2d6+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Constrict",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Life Drain",
        "description": "When the swamp leech hits a creature with its bite attack, the target must succeed on a DC 15 Constitution saving throw or take 14 (4d6) necrotic damage and have its hit point maximum reduced by the same amount. The reduction lasts until…"
      },
      {
        "name": "Camouflage",
        "description": "The swamp leech has advantage on Dexterity (Stealth) checks made to hide in swampy terrain. While motionless, it is indistinguishable from its surroundings."
      },
      {
        "name": "Regeneration",
        "description": "The swamp leech regains 10 hit points at the start of its turn if it has at least 1 hit point. If the swamp leech takes fire or acid damage, this trait doesn’t function at the start of the swamp leech’s next turn."
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "And slashing-Hardened",
        "description": "Takes half damage from And slashing attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Swamps",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "stinging-nettle-hornet",
    "slug": "stinging-nettle-hornet",
    "name": "Stinging Nettle Hornet",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 29,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Sting",
        "diceExpr": "2d6+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Bite",
        "diceExpr": "1d8",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Paralyzing Sting",
        "description": "When the stinging nettle hornet hits a creature with its sting attack, the target must succeed on a DC 14 Constitution saving throw or be paralyzed for 1 minute. The paralyzed target can repeat the saving throw at the end of each of its…"
      },
      {
        "name": "Aerial Agility",
        "description": "The stinging nettle hornet can take the Disengage or Dash action as a bonus action on each of its turns."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "carrion-beetle",
    "slug": "carrion-beetle",
    "name": "Carrion Beetle",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 37,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Rotting Bite",
        "diceExpr": "1d8+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "2d6",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Foul Stench",
        "description": "The carrion beetle emits a nauseating odor in a 10-foot radius. Creatures that start their turn within this area must succeed on a DC 14 Constitution saving throw or be poisoned until the start of their next turn. While poisoned in this…"
      },
      {
        "name": "Scavenger Instinct",
        "description": "The carrion beetle has advantage on Wisdom (Perception) checks to detect dead or dying creatures within 60 feet."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns",
      "Crypts",
      "Coastal Waters"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "juvenile-carrion-beetles",
    "slug": "juvenile-carrion-beetles",
    "name": "Juvenile Carrion Beetles",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Easy",
    "tierRating": 1,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "1d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "1d4",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Foul Stench",
        "description": "The juvenile carrion beetle emits a nauseating odor in a 5-foot radius. Creatures that start their turn within this area must succeed on a DC 12 Constitution saving throw or be poisoned until the start of their next turn. While poisoned in…"
      },
      {
        "name": "Scavenger Instinct",
        "description": "The juvenile carrion beetle has advantage on Wisdom (Perception) checks to detect dead or dying creatures within 30 feet."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns",
      "Coastal Waters",
      "Wilderness"
    ],
    "notes": "Easy (TR 1), Beast. From Monsters of Eribor (5e CR 0.5)."
  },
  {
    "id": "juvenile-carrion-beetle-swarm",
    "slug": "juvenile-carrion-beetle-swarm",
    "name": "Juvenile Carrion Beetle Swarm",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 24,
    "dr": 2,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 10,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Bites",
        "diceExpr": "2d6+2",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Swarm",
        "description": "The swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny beetle. The swarm can't regain hit points or gain temporary hit points."
      },
      {
        "name": "Foul Stench",
        "description": "The juvenile carrion beetle swarm emits a nauseating odor in a 10-foot radius. Creatures that start their turn within this area must succeed on a DC 12 Constitution saving throw or be poisoned until the start of their next turn. While…"
      },
      {
        "name": "Scavenger Instinct",
        "description": "The juvenile carrion beetle swarm has advantage on Wisdom (Perception) checks to detect dead or dying creatures within 30 feet."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, petrified, prone, restrained, stunned."
      }
    ],
    "soulCore": null,
    "native": [
      "Caverns",
      "Frozen Wastes",
      "Coastal Waters"
    ],
    "notes": "Tough (TR 2), Beast. From Monsters of Eribor (5e CR 2)."
  },
  {
    "id": "crystal-moth",
    "slug": "crystal-moth",
    "name": "Crystal Moth",
    "category": "combatant",
    "type": "Fey",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 30,
    "dr": 4,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Proboscis",
        "diceExpr": "3d6+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Wing Buffet",
        "diceExpr": "2d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Mesmerizing Wings",
        "description": "As an action, the crystal moth can cause its wings to shimmer and glow, mesmerizing creatures within 30 feet of it. Each creature in that area must succeed on a DC 16 Wisdom saving throw or be charmed for 1 minute. While charmed in this…"
      },
      {
        "name": "Energy Drain",
        "description": "When the crystal moth hits a creature with its proboscis attack, the target must succeed on a DC 16 Constitution saving throw or take 14 (4d6) necrotic damage and have its hit point maximum reduced by the same amount. The reduction lasts…"
      },
      {
        "name": "Radiant-Hardened",
        "description": "Takes half damage from Radiant attacks"
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": {
      "type": "Naturebound Core",
      "dc": 16
    },
    "native": [
      "Deserts",
      "Forests",
      "Ruins"
    ],
    "notes": "Deadly (TR 4), Fey. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "sand-scorpion",
    "slug": "sand-scorpion",
    "name": "Sand Scorpion",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 42,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Claw",
        "diceExpr": "1d6+1",
        "damageType": "Bludgeoning",
        "note": ""
      },
      {
        "name": "Sting",
        "diceExpr": "3d8+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Sand Burrow",
        "description": "The sand scorpion can burrow through sand and loose earth at a speed of 30 feet. While burrowing, it leaves no tunnel or hole behind and is effectively hidden from view."
      },
      {
        "name": "Venomous Sting",
        "description": "When the sand scorpion hits a creature with its sting attack, the target must succeed on a DC 15 Constitution saving throw or take 21 (6d6) poison damage and be poisoned for 1 minute. The poisoned target can repeat the saving throw at the…"
      },
      {
        "name": "Heat Resistance",
        "description": "The sand scorpion has resistance to fire damage due to its adaptation to the harsh desert environment."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Deserts",
      "Shadowlands",
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "shadow-wasp",
    "slug": "shadow-wasp",
    "name": "Shadow Wasp",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 36,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Sting",
        "diceExpr": "2d6+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Bite",
        "diceExpr": "1d8",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Shadow Clones",
        "description": "The shadow wasp can create up to three illusory duplicates of itself as a bonus action. These duplicates last for 1 minute or until destroyed. Each duplicate has an AC of 14 and 1 hit point. When an attacker targets the shadow wasp with an…"
      },
      {
        "name": "Poison Sting",
        "description": "When the shadow wasp hits a creature with its sting attack, the target must succeed on a DC 14 Constitution saving throw or take 21 (6d6) poison damage and be poisoned for 1 minute. The poisoned target can repeat the saving throw at the…"
      },
      {
        "name": "Stealth",
        "description": "The shadow wasp has advantage on Dexterity (Stealth) checks made in dim light or darkness."
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Shadowlands",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "rock-hopper",
    "slug": "rock-hopper",
    "name": "Rock Hopper",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 28,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Claws",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Bite",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Rock Smash",
        "description": "The rock hopper can use its powerful legs to leap and smash into rocky terrain or structures. As an action, it can make a melee attack against a rock or structure within 5 feet of it. On a hit, the rock hopper deals 18 (4d8) bludgeoning…"
      },
      {
        "name": "Powerful Leap",
        "description": "The rock hopper can jump long distances with ease. It can long jump up to 60 feet and high jump up to 30 feet, with or without a running start."
      },
      {
        "name": "Earth Tremor",
        "description": "When the rock hopper lands from a jump, it can create a small tremor in the ground. Each creature within 10 feet of where the rock hopper lands must succeed on a DC 14 Dexterity saving throw or be knocked prone."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "emberfly",
    "slug": "emberfly",
    "name": "Emberfly",
    "category": "combatant",
    "type": "Elemental",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 21,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "2d8",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Firebolt",
        "diceExpr": "2d6",
        "damageType": "Fire",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Ember Aura",
        "description": "At the start of each of the emberfly's turns, each creature within 5 feet of it takes 5 (1d10) fire damage, and flammable objects in the area that aren’t being worn or carried ignite. A creature that touches the emberfly or hits it with a…"
      },
      {
        "name": "Fiery Wings",
        "description": "When the emberfly uses its wings to fly, it leaves a trail of sparks and embers in its wake. Creatures that follow the path of the emberfly's flight take 5 (1d10) fire damage for each 10 feet of the path they enter."
      },
      {
        "name": "Flame Resistance",
        "description": "The emberfly has resistance to fire damage."
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened."
      }
    ],
    "soulCore": null,
    "native": [
      "Elemental Planes"
    ],
    "notes": "Tough (TR 3), Elemental. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "acidic-silk-spinner",
    "slug": "acidic-silk-spinner",
    "name": "Acidic Silk Spinner",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 33,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Acidic Silk",
        "description": "The acidic silk spinner can produce silk that is coated with a potent acid. When a creature touches or is restrained by the acidic silk, it takes 7 (2d6) acid damage at the start of each of its turns."
      },
      {
        "name": "Web Walker",
        "description": "The acidic silk spinner can move across its own webs and other webs without being hindered by difficult terrain."
      },
      {
        "name": "Climbing Agility",
        "description": "The acidic silk spinner has advantage on Dexterity (Stealth) checks made to hide in web-covered areas."
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "larval-swarm-of-acidic-silk-spinners",
    "slug": "larval-swarm-of-acidic-silk-spinners",
    "name": "Larval Swarm of Acidic Silk Spinners",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 25,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bites",
        "diceExpr": "4d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Swarm",
        "description": "The larval swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny larva. The swarm can't regain hit points or gain temporary hit points."
      },
      {
        "name": "Acidic Silk",
        "description": "The larval swarm produces silk that is coated with a potent acid. When a creature touches or is restrained by the acidic silk, it takes 5 (1d10) acid damage at the start of each of its turns."
      },
      {
        "name": "Acid-Hardened",
        "description": "Takes half damage from Acid attacks"
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, frightened, grappled, paralyzed, petrified, prone, restrained, stunned."
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "pyrocricket",
    "slug": "pyrocricket",
    "name": "Pyrocricket",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 20,
    "dr": 3,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "1d8+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Fiery Claws",
        "diceExpr": "2d6",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Ignite",
        "description": "At the start of each of the pyrocricket's turns, each creature within 5 feet of it takes 5 (1d10) fire damage, and flammable objects in the area that aren’t being worn or carried ignite."
      },
      {
        "name": "Fire Leap",
        "description": "The pyrocricket can leap up to 20 feet as a bonus action, leaving a trail of fire in its wake. Each creature in the path must succeed on a DC 14 Dexterity saving throw or take 7 (2d6) fire damage."
      },
      {
        "name": "Fire Resistance",
        "description": "The pyrocricket has resistance to fire damage."
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "bloodsucker-mosquito",
    "slug": "bloodsucker-mosquito",
    "name": "Bloodsucker Mosquito",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 24,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "1d4",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Proboscis",
        "diceExpr": "3d6",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Coastal Waters",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "frost-beetle",
    "slug": "frost-beetle",
    "name": "Frost Beetle",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 37,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "burrow"
      }
    ],
    "attacks": [
      {
        "name": "Mandibles",
        "diceExpr": "2d8+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Icy Claws",
        "diceExpr": "3d6",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Ice Armor",
        "description": "The frost beetle's carapace is coated in a layer of ice, granting it resistance to cold damage and a +2 bonus to AC against melee attacks."
      },
      {
        "name": "Cold Resistance",
        "description": "The frost beetle has resistance to cold damage."
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "bladed-dragonfly",
    "slug": "bladed-dragonfly",
    "name": "Bladed Dragonfly",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 29,
    "dr": 3,
    "speeds": [
      {
        "value": 10,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Wing Slash",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Wing Slash",
        "description": "The bladed dragonfly's wings are razor-sharp, allowing it to make slashing attacks as it flies by its foes. When it hits a creature with its wing slash attack, the target takes an additional 7 (2d6) slashing damage and must succeed on a DC…"
      },
      {
        "name": "High-Speed Flight",
        "description": "The bladed dragonfly can fly at incredible speeds, granting it advantage on Dexterity (Stealth) checks made to avoid detection while flying and advantage on Dexterity saving throws to avoid area effects."
      },
      {
        "name": "Aerial Acrobatics",
        "description": "The bladed dragonfly is highly agile in the air, allowing it to take the Disengage or Dash action as a bonus action on each of its turns."
      },
      {
        "name": "Slashing-Hardened",
        "description": "Takes half damage from Slashing attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 15
    },
    "native": [
      "The Void",
      "Mountains"
    ],
    "notes": "Tough (TR 3), Dragon. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "ironclad-beetle",
    "slug": "ironclad-beetle",
    "name": "Ironclad Beetle",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 56,
    "dr": 4,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Mandibles",
        "diceExpr": "1d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Charge",
        "diceExpr": "2d8+2",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Iron Defense",
        "description": "The ironclad beetle's tough exoskeleton grants it resistance to all damage except for psychic damage."
      },
      {
        "name": "Siege Monster",
        "description": "The ironclad beetle deals double damage to objects and structures."
      },
      {
        "name": "Relentless",
        "description": "If the ironclad beetle takes 20 damage or less that would reduce it to 0 hit points, it is reduced to 1 hit point instead."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "glowing-firefly",
    "slug": "glowing-firefly",
    "name": "Glowing Firefly",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 50,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "1d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Light Flash",
        "diceExpr": "1d6+2",
        "damageType": "Radiant",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Bioluminescence",
        "description": "The glowing firefly can emit bright, colorful light from its abdomen. As a bonus action, it can choose to shed bright light in a 20-foot radius and dim light for an additional 20 feet. The light lasts until the firefly dismisses it (no…"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 2), Beast. From Monsters of Eribor (5e CR 2)."
  },
  {
    "id": "swarm-of-glowing-fireflies",
    "slug": "swarm-of-glowing-fireflies",
    "name": "Swarm of Glowing Fireflies",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 30,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 50,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bites",
        "diceExpr": "3d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Light Flash",
        "diceExpr": "1d6",
        "damageType": "Radiant",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Swarm",
        "description": "The swarm can occupy another creature's space and vice versa, and the swarm can move through any opening large enough for a Tiny firefly. The swarm can't regain hit points or gain temporary hit points."
      },
      {
        "name": "Bioluminescence",
        "description": "The swarm of glowing fireflies can emit bright, colorful light from their abdomens. As a bonus action, the swarm can choose to shed bright light in a 20-foot radius and dim light for an additional 20 feet. The light lasts until the swarm…"
      }
    ],
    "soulCore": null,
    "native": [
      "Frozen Wastes",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "horned-rhinoceros-beetle",
    "slug": "horned-rhinoceros-beetle",
    "name": "Horned Rhinoceros Beetle",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 63,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      }
    ],
    "attacks": [
      {
        "name": "Horn",
        "diceExpr": "2d10",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Mandibles",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Horn Charge",
        "description": "If the horned rhinoceros beetle moves at least 20 feet straight toward a target and then hits it with a horn attack on the same turn, the target takes an extra 14 (4d6) piercing damage. If the target is a creature, it must succeed on a DC…"
      },
      {
        "name": "Heavy Armor",
        "description": "The horned rhinoceros beetle's tough exoskeleton grants it resistance to bludgeoning, piercing, and slashing damage from nonmagical attacks."
      },
      {
        "name": "Trample",
        "description": "When the horned rhinoceros beetle moves through the space of a prone creature, that creature must succeed on a DC 16 Strength saving throw or take 14 (4d6) bludgeoning damage and be pushed 10 feet away."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 6)."
  },
  {
    "id": "sonic-cicada",
    "slug": "sonic-cicada",
    "name": "Sonic Cicada",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 22,
    "dr": 3,
    "speeds": [
      {
        "value": 20,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 60,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "1d6+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Sonic Screech",
        "diceExpr": "2d6+1",
        "damageType": "Thunder",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Wing Buzz",
        "description": "As an action, the sonic cicada can create a continuous buzzing sound with its wings. Each creature within 30 feet of the cicada that can hear the sound must succeed on a DC 14 Wisdom saving throw or be incapacitated for 1 minute. The…"
      },
      {
        "name": "Sound Manipulation",
        "description": "The sonic cicada can use sound to create simple auditory illusions. As an action, it can mimic the sounds of other creatures, create phantom noises, or amplify or mute existing sounds within a 30-foot radius. These effects last for 1…"
      },
      {
        "name": "Thunder-Hardened",
        "description": "Takes half damage from Thunder attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 3)."
  },
  {
    "id": "wasteland-roach",
    "slug": "wasteland-roach",
    "name": "Wasteland Roach",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Tough",
    "tierRating": 3,
    "hp": 33,
    "dr": 3,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 20,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "2d6",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claws",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Regeneration",
        "description": "The wasteland roach regains 10 hit points at the start of its turn if it has at least 1 hit point. If the roach takes fire or acid damage, this trait doesn't function at the start of its next turn."
      },
      {
        "name": "Poison Resistance",
        "description": "The wasteland roach has resistance to poison damage and advantage on saving throws against poison."
      },
      {
        "name": "Survival Instinct",
        "description": "The wasteland roach has advantage on Wisdom (Perception) checks to detect threats and traps within 60 feet."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "Swamps",
      "Wilderness"
    ],
    "notes": "Tough (TR 3), Beast. From Monsters of Eribor (5e CR 4)."
  },
  {
    "id": "swamp-centipede",
    "slug": "swamp-centipede",
    "name": "Swamp Centipede",
    "category": "combatant",
    "type": "Beast",
    "threatTier": "Deadly",
    "tierRating": 4,
    "hp": 40,
    "dr": 4,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "climb"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "3d8",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claws",
        "diceExpr": "2d8",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Venomous Bite",
        "description": "When the swamp centipede hits a creature with its bite attack, the target must succeed on a DC 15 Constitution saving throw or take 18 (4d8) poison damage and be poisoned for 1 minute. The poisoned target can repeat the saving throw at the…"
      },
      {
        "name": "Rapid Movement",
        "description": "The swamp centipede can use the Dash action as a bonus action on each of its turns, allowing it to move swiftly through swampy terrain."
      },
      {
        "name": "Swamp Camouflage",
        "description": "The swamp centipede has advantage on Dexterity (Stealth) checks made to hide in swampy or marshy terrain. While motionless, it is indistinguishable from its surroundings."
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      }
    ],
    "soulCore": null,
    "native": [
      "The Void",
      "Swamps",
      "Wilderness"
    ],
    "notes": "Deadly (TR 4), Beast. From Monsters of Eribor (5e CR 5)."
  },
  {
    "id": "void-dragon",
    "slug": "void-dragon",
    "name": "Void Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+2",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Void Step",
        "description": "As a bonus action, the void dragon can teleport to an unoccupied space it can see within 60 feet."
      },
      {
        "name": "Temporal Shift",
        "description": "The void dragon can manipulate time, giving it advantage on attack rolls, ability checks, and saving throws until the end of its next turn. It can use this ability once per short or long rest."
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "The Void",
      "Astral Plane",
      "Storm Coasts"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 18)."
  },
  {
    "id": "storm-dragon",
    "slug": "storm-dragon",
    "name": "Storm Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+2",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Storm Aura",
        "description": "At the start of each of the storm dragon's turns, each creature within 10 feet of it takes 10 (3d6) lightning or thunder damage (dragon's choice)."
      },
      {
        "name": "Storm Control",
        "description": "The storm dragon can create and control stormy weather in a 1-mile radius around its lair. It can use its action to summon a storm, causing heavy rain, strong winds, lightning, and thunder."
      },
      {
        "name": "Lightning-Hardened",
        "description": "Takes half damage from Lightning attacks"
      },
      {
        "name": "Thunder-Hardened",
        "description": "Takes half damage from Thunder attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Frozen Wastes",
      "Storm Coasts",
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 20)."
  },
  {
    "id": "crystal-dragon",
    "slug": "crystal-dragon",
    "name": "Crystal Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Crystalline Aura",
        "description": "The crystal dragon emits a radiant light from its body. Each creature within 10 feet of the dragon that starts its turn there must make a DC 21 Constitution saving throw or be blinded until the end of its next turn."
      },
      {
        "name": "Radiant Resonance",
        "description": "When the crystal dragon takes radiant damage, it can use its reaction to emit a burst of radiant energy. Each creature within 10 feet of the dragon must make a DC 21 Dexterity saving throw, taking 18 (4d8) radiant damage on a failed save,…"
      },
      {
        "name": "Radiant-Hardened",
        "description": "Takes half damage from Radiant attacks"
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Deserts",
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 21)."
  },
  {
    "id": "sand-dragon",
    "slug": "sand-dragon",
    "name": "Sand Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 30,
        "unit": "ft",
        "mode": "burrow"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+2",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Sand Burrow",
        "description": "The sand dragon can burrow through sand and loose earth at a speed of 30 feet, leaving no tunnel or hole behind and remaining hidden from view."
      },
      {
        "name": "Sandstorm",
        "description": "The sand dragon can use its action to create a sandstorm in a 30-foot radius centered on itself. The sandstorm lasts for 1 minute or until the dragon dismisses it (no action required). The area is heavily obscured, and each creature other…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Deserts",
      "Storm Coasts",
      "Shadowlands"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 19)."
  },
  {
    "id": "shadow-dragon",
    "slug": "shadow-dragon",
    "name": "Shadow Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Shadow Stealth",
        "description": "While in dim light or darkness, the shadow dragon can take the Hide action as a bonus action."
      },
      {
        "name": "Shadow Aura",
        "description": "At the start of each of the shadow dragon's turns, each creature within 10 feet of it takes 10 (3d6) necrotic damage."
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Volcanic Wastes",
      "Shadowlands",
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 20)."
  },
  {
    "id": "lava-dragon",
    "slug": "lava-dragon",
    "name": "Lava Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+2",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Magma Body",
        "description": "When a creature touches the lava dragon or hits it with a melee attack while within 5 feet of it, the creature takes 10 (3d6) fire damage."
      },
      {
        "name": "Lava Flow",
        "description": "The lava dragon can use its action to create a river of lava in a 30-foot line that is 5 feet wide. Each creature in that line must make a DC 22 Dexterity saving throw, taking 28 (8d6) fire damage on a failed save, or half as much damage…"
      },
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Frozen Wastes",
      "Volcanic Wastes",
      "Rivers"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 21)."
  },
  {
    "id": "frost-dragon",
    "slug": "frost-dragon",
    "name": "Frost Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Icy Body",
        "description": "When a creature touches the frost dragon or hits it with a melee attack while within 5 feet of it, the creature takes 10 (3d6) cold damage."
      },
      {
        "name": "Freezing Presence",
        "description": "The frost dragon can use its action to create a freezing aura in a 30-foot radius centered on itself. The area is heavily obscured by icy mist, and each creature other than the dragon that starts its turn in the area must make a DC 22…"
      },
      {
        "name": "Cold-Hardened",
        "description": "Takes half damage from Cold attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Frozen Wastes",
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 21)."
  },
  {
    "id": "ghost-dragon",
    "slug": "ghost-dragon",
    "name": "Ghost Dragon",
    "category": "combatant",
    "type": "Undead",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Incorporeal Movement",
        "description": "The ghost dragon can move through other creatures and objects as if they were difficult terrain. It takes 5 (1d10) force damage if it ends its turn inside an object."
      },
      {
        "name": "Ethereal Sight",
        "description": "The ghost dragon can see 60 feet into the Ethereal Plane when it is on the Material Plane, and vice versa."
      },
      {
        "name": "Coldward",
        "description": "Immune to Cold damage"
      },
      {
        "name": "Psychicward",
        "description": "Immune to Psychic damage"
      },
      {
        "name": "Necrotic-Hardened",
        "description": "Takes half damage from Necrotic attacks"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed, exhausted, frightened, paralyzed, poisoned."
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Shadow Core",
      "dc": 19
    },
    "native": [
      "Forests",
      "Frozen Wastes",
      "Crypts"
    ],
    "notes": "Legendary (TR 7), Undead. From Monsters of Eribor (5e CR 21)."
  },
  {
    "id": "forest-dragon",
    "slug": "forest-dragon",
    "name": "Forest Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Forest Camouflage",
        "description": "The forest dragon has advantage on Dexterity (Stealth) checks made to hide in forest terrain."
      },
      {
        "name": "Forest Control",
        "description": "The forest dragon can use its action to control plant life in a 60-foot radius centered on itself. It can create difficult terrain, entangle creatures, and manipulate plants to attack foes. Each creature in the area must make a DC 21…"
      },
      {
        "name": "Poison-Hardened",
        "description": "Takes half damage from Poison attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Forests",
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 19)."
  },
  {
    "id": "dream-dragon",
    "slug": "dream-dragon",
    "name": "Dream Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Dream Sight",
        "description": "The dream dragon can see into the dreams of creatures within 120 feet of it, even while the creatures are awake."
      },
      {
        "name": "Illusionary Aura",
        "description": "The dream dragon can use its action to create an aura of illusions in a 30-foot radius centered on itself. Each creature in that area must make a DC 21 Wisdom saving throw. On a failed save, the creature is charmed and experiences vivid…"
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 20)."
  },
  {
    "id": "iron-dragon",
    "slug": "iron-dragon",
    "name": "Iron Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 105,
    "dr": 7,
    "speeds": [
      {
        "value": 40,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 80,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d10+2",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "3d6+2",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Tail",
        "diceExpr": "1d8",
        "damageType": "Bludgeoning",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Magnetic Field",
        "description": "The iron dragon can use its action to create a magnetic field in a 30-foot radius centered on itself. Each creature in that area that is wearing or carrying metal objects must make a DC 22 Strength saving throw, taking 18 (4d8) bludgeoning…"
      },
      {
        "name": "Iron Defense",
        "description": "The iron dragon's metallic body grants it resistance to bludgeoning, piercing, and slashing damage from nonmagical attacks."
      },
      {
        "name": "Bludgeoning-Hardened",
        "description": "Takes half damage from Bludgeoning attacks"
      },
      {
        "name": "Piercing-Hardened",
        "description": "Takes half damage from Piercing attacks"
      },
      {
        "name": "Mundane Ward",
        "description": "Takes half damage from nonmagical weapons"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 22)."
  },
  {
    "id": "crystal-dragonfly-dragon",
    "slug": "crystal-dragonfly-dragon",
    "name": "Crystal Dragonfly Dragon",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Legendary",
    "tierRating": 7,
    "hp": 82,
    "dr": 7,
    "speeds": [
      {
        "value": 30,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 90,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "4d8+1",
        "damageType": "Piercing",
        "note": ""
      },
      {
        "name": "Claw",
        "diceExpr": "4d6+1",
        "damageType": "Slashing",
        "note": ""
      },
      {
        "name": "Wing Slash",
        "diceExpr": "1d10+1",
        "damageType": "Slashing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Mesmerizing Wings",
        "description": "The crystal dragonfly dragon's wings shimmer and refract light. Each creature within 30 feet of the dragon that can see its wings must succeed on a DC 19 Wisdom saving throw or be charmed for 1 minute. While charmed in this way, a creature…"
      },
      {
        "name": "Energy Drain",
        "description": "When the crystal dragonfly dragon hits a creature with its bite or claw attack, the target must succeed on a DC 19 Constitution saving throw or take 14 (4d6) radiant damage and have its energy drained. The drained target has its speed…"
      },
      {
        "name": "Radiant-Hardened",
        "description": "Takes half damage from Radiant attacks"
      },
      {
        "name": "Psychic-Hardened",
        "description": "Takes half damage from Psychic attacks"
      },
      {
        "name": "Legendary Trait",
        "description": "Acts twice between each player's turn (bonus minor actions). Unshakeable 3/long rest (negate a failed save or a critical hit against it). [Extrapolated TR7 band — unplaytested.]"
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 19
    },
    "native": [
      "Mountains"
    ],
    "notes": "Legendary (TR 7), Dragon. From Monsters of Eribor (5e CR 18)."
  },
  {
    "id": "flutterdrake",
    "slug": "flutterdrake",
    "name": "Flutterdrake",
    "category": "combatant",
    "type": "Dragon",
    "threatTier": "Tough",
    "tierRating": 2,
    "hp": 16,
    "dr": 2,
    "speeds": [
      {
        "value": 10,
        "unit": "ft",
        "mode": "walk"
      },
      {
        "value": 40,
        "unit": "ft",
        "mode": "fly"
      }
    ],
    "attacks": [
      {
        "name": "Bite",
        "diceExpr": "3d4+1",
        "damageType": "Piercing",
        "note": ""
      }
    ],
    "abilities": [
      {
        "name": "Fire-Hardened",
        "description": "Takes half damage from Fire attacks"
      },
      {
        "name": "Steadfast Form",
        "description": "Cannot be charmed."
      }
    ],
    "soulCore": {
      "type": "Storm Core",
      "dc": 14
    },
    "native": [
      "Forests",
      "Mountains"
    ],
    "notes": "Tough (TR 2), Dragon. From Monsters of Eribor (5e CR 1)."
  }
];

export const eriborCombatants = eriborBestiary.filter((e) => e.category === 'combatant');
export const eriborHazards = eriborBestiary.filter((e) => e.category === 'hazard');
