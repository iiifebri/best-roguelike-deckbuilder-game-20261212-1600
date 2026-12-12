// Enemy definitions: hit-point ranges and fixed intent cycles. An intent is
// {k, n}: attack / block / buff / damp / call / charge / blockbraced.
// Cycles are learnable on purpose: the badge always tells the truth.
export const ENEMIES = {
  gull: {
    name: 'Soot Gull', hp: [12, 16],
    cycle: [{ k: 'attack', n: 6 }, { k: 'attack', n: 6 }, { k: 'block', n: 5 }],
  },
  crab: {
    name: 'Mailbag Crab', hp: [20, 26],
    cycle: [{ k: 'block', n: 8 }, { k: 'attack', n: 9 }, { k: 'attack', n: 9 }],
  },
  eel: {
    name: 'Letterbox Eel', hp: [16, 22],
    cycle: [
      { k: 'damp', n: 2 }, { k: 'attack', n: 7 },
      { k: 'attack', n: 7 }, { k: 'charge' }, { k: 'attack', n: 14 },
    ],
  },
  golem: {
    name: 'Buoy Golem', hp: [34, 42],
    cycle: [
      { k: 'buff', n: 2 }, { k: 'attack', n: 8 },
      { k: 'attack', n: 8 }, { k: 'block', n: 10 },
    ],
  },
  moth: {
    name: 'Lamp Moth', hp: [14, 18],
    cycle: [{ k: 'attack', n: 5 }, { k: 'attack', n: 5 }, { k: 'damp', n: 1 }],
  },
  octopus: {
    name: 'Sorting Octopus', hp: [48, 56], elite: true,
    cycle: [
      { k: 'call' }, { k: 'attack', n: 11 }, { k: 'block', n: 12 },
      { k: 'attack', n: 11 }, { k: 'buff', n: 2 },
    ],
  },
};

export const BOSS = {
  name: 'The Drowned Postmaster', hp: [120, 120], boss: true,
  cycle: [
    { k: 'attack', n: 16 }, { k: 'damp', n: 2 }, { k: 'blockbraced', n: 14 },
    { k: 'charge' }, { k: 'attack', n: 24 }, { k: 'call' },
  ],
};

// Encounter tables by lighthouse row; elite nodes always hold the octopus.
export function encounterForRow(rng, row, type) {
  if (type === 'boss') return ['boss'];
  if (type === 'elite') return ['octopus'];
  let table;
  if (row <= 3) table = [['gull'], ['gull', 'gull'], ['crab']];
  else if (row <= 6) table = [['crab', 'gull'], ['eel'], ['moth', 'moth'], ['golem']];
  else table = [['golem', 'gull'], ['eel', 'moth'], ['crab', 'eel'], ['moth', 'moth', 'gull']];
  return rng.pick(table).slice();
}

export function makeEnemy(rng, kind) {
  const def = kind === 'boss' ? BOSS : ENEMIES[kind];
  const hp = rng.int(def.hp[0], def.hp[1]);
  const start = kind === 'boss' || kind === 'octopus'
    ? 0 : rng.int(0, def.cycle.length - 1);
  return {
    kind, name: def.name, hp, maxHp: hp, block: 0, str: 0,
    addressed: 0, smoulder: 0, braced: 0, intentIdx: start,
    summoned: false, callsUsed: 0, dead: false, flash: 0,
  };
}

export function intentOf(enemy) {
  const def = enemy.kind === 'boss' ? BOSS : ENEMIES[enemy.kind];
  const raw = def.cycle[enemy.intentIdx % def.cycle.length];
  const n = raw.k === 'attack' ? raw.n + enemy.str : raw.n;
  return { k: raw.k, n };
}

export function intentLabel(intent) {
  switch (intent.k) {
    case 'attack': return `ATTACK ${intent.n}`;
    case 'block': case 'blockbraced': return `BLOCK ${intent.n}`;
    case 'buff': return `BUFF +${intent.n} STR`;
    case 'damp': return `DAMP ${intent.n}`;
    case 'call': return 'CALL';
    case 'charge': return 'CHARGE';
    default: return intent.k.toUpperCase();
  }
}
