// The 24-card pool. Effects are plain data so combat.js can resolve any card
// the same way: dmg per hit, hits, block, draw, statuses, energy, exhaust.
// `up` overrides fields for the upgraded (+) version; cost never changes.
const C = (id, name, cost, type, rarity, icon, target, text, fx, upText, up) =>
  ({ id, name, cost, type, rarity, icon, target, text, fx, upText, up });

export const CARD_POOL = [
  C('jab', 'Postmark Jab', 1, 'Attack', 'Common', 'stamp', 'enemy',
    'Deal 6 damage.', { dmg: 6 }, 'Deal 9 damage.', { dmg: 9 }),
  C('seal', 'Wax Seal', 1, 'Skill', 'Common', 'seal', 'self',
    'Gain 5 Block.', { block: 5 }, 'Gain 8 Block.', { block: 8 }),
  C('redstamp', 'Red Stamp', 1, 'Skill', 'Common', 'stamp', 'enemy',
    'Apply Addressed 2 turns. It takes +3 from every hit.', { addressed: 2 },
    'Apply Addressed 3 turns. It takes +3 from every hit.', { addressed: 3 }),
  C('emberslip', 'Ember Slip', 0, 'Attack', 'Common', 'flame', 'enemy',
    'Deal 3 damage. 0-cost: next Attack +4.', { dmg: 3 },
    'Deal 5 damage. 0-cost: next Attack +4.', { dmg: 5 }),
  C('lantern', 'Lantern Swing', 2, 'Attack', 'Common', 'lantern', 'enemy',
    'Deal 11 damage.', { dmg: 11 }, 'Deal 15 damage.', { dmg: 15 }),
  C('triple', 'Triple Franking', 1, 'Attack', 'Common', 'stamp', 'enemy',
    'Deal 3 damage three times.', { dmg: 3, hits: 3 },
    'Deal 4 damage three times.', { dmg: 4 }),
  C('hook', 'Sorting Hook', 1, 'Attack', 'Common', 'hook', 'enemy',
    'Deal 5 damage. Draw 1 card.', { dmg: 5, draw: 1 },
    'Deal 7 damage. Draw 1 card.', { dmg: 7 }),
  C('buckler', 'Brass Buckler', 1, 'Skill', 'Common', 'shield', 'self',
    'Gain 7 Block.', { block: 7 }, 'Gain 10 Block.', { block: 10 }),
  C('kindled', 'Kindled Post', 1, 'Attack', 'Common', 'flame', 'enemy',
    'Deal 4 damage. Apply Smoulder 3.', { dmg: 4, smoulder: 3 },
    'Deal 6 damage. Apply Smoulder 4.', { dmg: 6, smoulder: 4 }),
  C('quick', 'Quick Sort', 0, 'Skill', 'Common', 'letter', 'self',
    'Draw 2 cards, discard 1. 0-cost: next Attack +4.', { draw: 2, discard: 1 },
    'Draw 3 cards, discard 1. 0-cost: next Attack +4.', { draw: 3 }),
  C('parcel', 'Heavy Parcel', 2, 'Attack', 'Common', 'parcel', 'enemy',
    'Deal 14 damage.', { dmg: 14 }, 'Deal 18 damage.', { dmg: 18 }),
  C('return', 'Return to Sender', 1, 'Skill', 'Uncommon', 'letter', 'self',
    'Gain 6 Block. If attacked last turn, draw 1.', { block: 6, returnDraw: 1 },
    'Gain 9 Block. If attacked last turn, draw 1.', { block: 9 }),
  C('stampede', 'Stampede of Stamps', 2, 'Attack', 'Uncommon', 'stamp', 'all',
    'Deal 4 damage to ALL enemies twice.', { dmg: 4, hits: 2, all: true },
    'Deal 5 damage to ALL enemies twice.', { dmg: 5 }),
  C('second', 'Second Delivery', 1, 'Skill', 'Uncommon', 'letter', 'self',
    'Draw 2 cards.', { draw: 2 }, 'Draw 3 cards.', { draw: 3 }),
  C('waxarmour', 'Wax Armour', 2, 'Skill', 'Uncommon', 'seal', 'self',
    'Gain 13 Block.', { block: 13 }, 'Gain 17 Block.', { block: 17 }),
  C('addressbook', 'Address Book', 1, 'Skill', 'Uncommon', 'book', 'all',
    'Apply Addressed 1 turn to ALL enemies.', { addressed: 1, all: true },
    'Apply Addressed 2 turns to ALL enemies.', { addressed: 2 }),
  C('trail', 'Ember Trail', 1, 'Skill', 'Uncommon', 'flame', 'enemy',
    'Apply Smoulder 5. It burns each enemy turn.', { smoulder: 5 },
    'Apply Smoulder 7. It burns each enemy turn.', { smoulder: 7 }),
  C('tailwindletter', 'Tailwind Letter', 0, 'Attack', 'Uncommon', 'letter', 'enemy',
    'Deal 2 damage. Gain 1 Energy.', { dmg: 2, energy: 1 },
    'Deal 4 damage. Gain 1 Energy.', { dmg: 4 }),
  C('sealed', 'Sealed Orders', 1, 'Power', 'Uncommon', 'seal', 'self',
    'Power: at the start of your turn, gain 3 Block.', { power: 'sealed', powerBlock: 3 },
    'Power: at the start of your turn, gain 5 Block.', { powerBlock: 5 }),
  C('longroute', 'The Long Route', 2, 'Power', 'Rare', 'route', 'self',
    'Power: whenever you play a 0-cost card, draw 1.', { power: 'longroute' },
    'Power: 0-cost cards draw 1 and gain 2 Block.', { powerBlockOnZero: 2 }),
  C('dawnflare', 'Dawn Flare', 3, 'Attack', 'Rare', 'lantern', 'enemy',
    'Deal 22 damage. Apply Smoulder 4.', { dmg: 22, smoulder: 4 },
    'Deal 28 damage. Apply Smoulder 6.', { dmg: 28, smoulder: 6 }),
  C('key', "Postmaster's Key", 1, 'Skill', 'Rare', 'key', 'self',
    'Gain 2 Energy. Draw 1. Exhaust.', { energy: 2, draw: 1, exhaust: true },
    'Gain 2 Energy. Draw 2. Exhaust.', { draw: 2 }),
  C('undeliverable', 'Undeliverable', 2, 'Attack', 'Rare', 'parcel', 'enemy',
    "Deal 3x the enemy's Smoulder, then clear it.", { smoulderMult: 3 },
    "Deal 4x the enemy's Smoulder, then clear it.", { smoulderMult: 4 }),
  C('golden', 'Golden Stamp', 0, 'Skill', 'Rare', 'stamp', 'enemy',
    'Apply Addressed 2 turns. Exhaust.', { addressed: 2, exhaust: true },
    'Apply Addressed 3 turns. Exhaust.', { addressed: 3 }),
];

export const STARTER_DECK = [
  'jab', 'jab', 'jab', 'jab', 'seal', 'seal', 'seal',
  'redstamp', 'emberslip', 'lantern',
];

const byId = new Map(CARD_POOL.map((c) => [c.id, c]));
export function cardById(id) { return byId.get(id); }

// A deck entry is {id, up}; fxOf merges the upgrade over the base effect.
export function fxOf(entry) {
  const def = cardById(entry.id);
  return entry.up ? { ...def.fx, ...def.up } : def.fx;
}
export function textOf(entry) {
  const def = cardById(entry.id);
  return entry.up ? def.upText : def.text;
}
export function nameOf(entry) {
  const def = cardById(entry.id);
  return entry.up ? `${def.name}+` : def.name;
}
