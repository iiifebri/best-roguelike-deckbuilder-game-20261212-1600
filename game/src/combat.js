// Combat rules: turn flow, card plays, damage and status math, enemy turns.
// Pure state transitions plus a float list the renderer animates; the same
// functions drive mouse play and the deterministic screenshot scenes.
import { cardById, fxOf } from './cards.js';
import { encounterForRow, intentOf, makeEnemy } from './enemies.js';
import { shuffleWith } from './random.js';

export function floatText(state, where, text, cls = '', frozen = false) {
  state.floats.push({ where, text, cls, frozen, id: state.floatSeq++ });
}

export function startCombat(state, node) {
  const kinds = encounterForRow(state.rng, node.row, node.type);
  state.combat = {
    node, enemies: kinds.map((k) => makeEnemy(state.rng, k)),
    draw: shuffleWith(state.rng, state.deck.map((c) => ({ ...c }))),
    hand: [], discard: [], exhaust: [], powers: [],
    energy: 3, block: 0, tailwind: false, damp: 0,
    turn: 0, selected: null, attackedLast: false, attackedThis: false,
    over: null,
  };
  state.screen = 'combat';
  state.message = node.type === 'boss'
    ? 'The Drowned Postmaster guards the lamp. Deliver the letter.'
    : 'Read the intent badges, then play your hand.';
  beginPlayerTurn(state, true);
}

export function drawCards(state, n) {
  const c = state.combat;
  for (let i = 0; i < n; i++) {
    if (c.draw.length === 0) {
      if (c.discard.length === 0) return;
      c.draw = shuffleWith(state.rng, c.discard);
      c.discard = [];
      state.message = 'Discard shuffled back into the deck.';
    }
    c.hand.push(c.draw.pop());
  }
}

function beginPlayerTurn(state, first = false) {
  const c = state.combat;
  c.turn += 1;
  state.stats.turns += 1;
  c.block = 0;
  c.energy = 3;
  c.tailwind = false;
  c.selected = null;
  c.attackedLast = c.attackedThis;
  c.attackedThis = false;
  for (const p of c.powers) {
    const fx = fxOf(p);
    if (fx.power === 'sealed') gainBlock(state, fx.powerBlock || 3);
  }
  drawCards(state, 5);
  state.banner = first ? '' : 'YOUR TURN';
}

// One hit on an enemy: Addressed adds 3, Damp subtracts 2, Tailwind adds 4
// to the first hit of an Attack. Block absorbs before hit points.
export function applyDamage(state, enemy, base, opts = {}) {
  const c = state.combat;
  let amount = base;
  if (opts.attack) {
    if (c.tailwind && opts.firstHit) amount += 4;
    if (c.damp > 0) amount -= 2;
  }
  if (enemy.addressed > 0 && !opts.noAddressed) amount += 3;
  amount = Math.max(0, amount);
  const blocked = Math.min(enemy.block, amount);
  enemy.block -= blocked;
  const dealt = amount - blocked;
  enemy.hp = Math.max(0, enemy.hp - dealt);
  enemy.flash = 1;
  floatText(state, enemy, String(amount), '', !!opts.frozen);
  if (enemy.hp <= 0 && !enemy.dead) {
    enemy.dead = true;
    state.message = `${enemy.name} is stamped out.`;
  }
  return dealt;
}

export function gainBlock(state, n) {
  state.combat.block += n;
  floatText(state, 'player', `+${n} BLOCK`, 'block');
}

function hurtPlayer(state, amount, sourceName) {
  const c = state.combat;
  const blocked = Math.min(c.block, amount);
  c.block -= blocked;
  const dealt = amount - blocked;
  state.hp = Math.max(0, state.hp - dealt);
  c.attackedThis = true;
  floatText(state, 'player', dealt > 0 ? `-${dealt}` : 'BLOCKED', dealt > 0 ? '' : 'block');
  if (state.hp <= 0) {
    state.stats.killer = sourceName;
    state.screen = 'defeat';
  }
  return dealt;
}

export function canPlay(state, handIdx) {
  const c = state.combat;
  if (!c || c.over || state.screen !== 'combat') return false;
  const entry = c.hand[handIdx];
  return !!entry && cardById(entry.id).cost <= c.energy;
}

// Play hand[handIdx] at enemies[targetIdx] (target ignored for self/all).
// Returns true when the card was played.
export function playCard(state, handIdx, targetIdx = -1, opts = {}) {
  const c = state.combat;
  if (!canPlay(state, handIdx)) return false;
  const entry = c.hand[handIdx];
  const def = cardById(entry.id);
  const fx = fxOf(entry);
  const targets = fx.all
    ? c.enemies.filter((e) => !e.dead)
    : def.target === 'enemy'
      ? [c.enemies[targetIdx]].filter((e) => e && !e.dead)
      : [];
  if (def.target === 'enemy' && targets.length === 0) return false;

  c.hand.splice(handIdx, 1);
  c.energy -= def.cost;
  c.selected = null;
  const wasTailwind = c.tailwind;

  if (fx.block) gainBlock(state, fx.block);
  if (fx.energy) {
    c.energy += fx.energy;
    floatText(state, 'player', `+${fx.energy} ENERGY`, 'gold');
  }
  const hits = fx.hits || 1;
  for (const enemy of targets) {
    if (fx.smoulderMult) {
      const base = fx.smoulderMult * enemy.smoulder;
      enemy.smoulder = 0;
      applyDamage(state, enemy, base, { attack: true, firstHit: true, frozen: opts.frozen });
    } else if (fx.dmg) {
      for (let h = 0; h < hits; h++) {
        if (enemy.dead) break;
        applyDamage(state, enemy, fx.dmg, {
          attack: def.type === 'Attack', firstHit: h === 0, frozen: opts.frozen && h === 0,
        });
      }
    }
    if (fx.addressed && !enemy.dead) enemy.addressed = Math.max(enemy.addressed, fx.addressed);
    if (fx.smoulder && !enemy.dead) enemy.smoulder += fx.smoulder;
  }
  if (def.type === 'Attack' && wasTailwind) c.tailwind = false;
  if (fx.draw) drawCards(state, fx.draw);
  if (fx.returnDraw && c.attackedLast) drawCards(state, fx.returnDraw);
  if (fx.discard) {
    for (let i = 0; i < fx.discard && c.hand.length > 0; i++) {
      const idx = Math.floor(state.rng() * c.hand.length);
      c.discard.push(c.hand.splice(idx, 1)[0]);
    }
  }
  if (def.cost === 0) {
    c.tailwind = true;
    for (const p of c.powers) {
      const pfx = fxOf(p);
      if (pfx.power === 'longroute') {
        drawCards(state, 1);
        if (pfx.powerBlockOnZero) gainBlock(state, pfx.powerBlockOnZero);
      }
    }
  }
  if (fx.power) c.powers.push(entry);
  else if (fx.exhaust) c.exhaust.push(entry);
  else c.discard.push(entry);

  checkCombatEnd(state);
  return true;
}

export function checkCombatEnd(state) {
  const c = state.combat;
  if (!c || c.over) return;
  if (state.hp <= 0) { c.over = 'defeat'; state.screen = 'defeat'; return; }
  if (c.enemies.every((e) => e.dead)) {
    c.over = 'won';
    if (c.node.type === 'boss') {
      state.screen = 'victory';
    } else {
      const elite = c.node.type === 'elite';
      const payout = elite ? 45 : state.rng.int(18, 26);
      state.shells += payout;
      state.lastPayout = payout;
      state.draft = null; // rewards.rollDraft fills this in main flow
      state.screen = 'draft';
    }
  }
}

// End the player turn: discard the hand, run every enemy intent in order,
// then start the next player turn. Synchronous; floats carry the feedback.
export function endTurn(state) {
  const c = state.combat;
  if (!c || c.over || state.screen !== 'combat') return;
  c.discard.push(...c.hand);
  c.hand = [];
  c.selected = null;
  c.tailwind = false;
  if (c.damp > 0) c.damp -= 1;
  state.banner = 'ENEMY TURN';
  enemyTurn(state);
  if (!c.over && state.hp > 0 && state.screen === 'combat') beginPlayerTurn(state);
}

export function enemyTurn(state) {
  const c = state.combat;
  for (const enemy of c.enemies.slice()) {
    if (enemy.dead || state.hp <= 0) continue;
    // Smoulder burns first and ignores block, then stacks fall by one.
    if (enemy.smoulder > 0) {
      const burn = enemy.smoulder;
      enemy.smoulder -= 1;
      enemy.hp = Math.max(0, enemy.hp - burn);
      floatText(state, enemy, String(burn));
      if (enemy.hp <= 0) { enemy.dead = true; continue; }
    }
    enemy.block = 0;
    if (enemy.braced > 0) enemy.block += 4;
    const intent = intentOf(enemy);
    actIntent(state, enemy, intent);
    if (enemy.addressed > 0) enemy.addressed -= 1;
    if (enemy.braced > 0) enemy.braced -= 1;
    enemy.intentIdx += 1;
    // The Postmaster grows stronger each full cycle of his intents.
    if (enemy.kind === 'boss' && enemy.intentIdx % 6 === 0) enemy.str += 2;
  }
  checkCombatEnd(state);
}

function actIntent(state, enemy, intent) {
  const c = state.combat;
  switch (intent.k) {
    case 'attack':
      hurtPlayer(state, intent.n, enemy.name);
      break;
    case 'block':
      enemy.block += intent.n;
      floatText(state, enemy, `+${intent.n} BLOCK`, 'block');
      break;
    case 'blockbraced':
      enemy.block += intent.n;
      enemy.braced = Math.max(enemy.braced, 2);
      floatText(state, enemy, `+${intent.n} BLOCK`, 'block');
      break;
    case 'buff':
      enemy.str += intent.n;
      floatText(state, enemy, `+${intent.n} STR`, 'gold');
      break;
    case 'damp':
      c.damp = Math.max(c.damp, intent.n);
      floatText(state, 'player', `DAMP ${intent.n}`, 'gold');
      break;
    case 'call': {
      const alive = c.enemies.filter((e) => !e.dead);
      const moths = alive.filter((e) => e.kind === 'moth').length;
      if (enemy.kind === 'boss') {
        if (alive.length < 3 && moths < 2) summon(state, 'moth');
      } else if (alive.length < 3 && enemy.callsUsed < 1) {
        enemy.callsUsed += 1;
        summon(state, 'gull');
      }
      break;
    }
    case 'charge':
      floatText(state, enemy, 'CHARGING', 'gold');
      break;
    default:
      break;
  }
}

function summon(state, kind) {
  const helper = makeEnemy(state.rng, kind);
  helper.summoned = true;
  helper.intentIdx = 0;
  state.combat.enemies.push(helper);
  state.message = `${helper.name} joins the fight.`;
}
