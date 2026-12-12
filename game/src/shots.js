// Deterministic screenshot scenes behind ?shot=cover|draft|boss|map.
// Each scene builds a seeded run, walks it up the lighthouse, then plays
// real cards through combat.playCard so the frame is a state legal play
// reaches. The cover freezes its damage number mid-rise.
import { playCard, startCombat } from './combat.js';
import { makeEnemy } from './enemies.js';
import { nodeKey } from './map.js';

function climbTo(state, row, col = 1) {
  state.visited = [];
  for (let r = 1; r < row; r++) {
    const node = state.map.rows[r - 1][col] || state.map.rows[r - 1][0];
    state.visited.push(nodeKey(node));
  }
  const node = state.map.rows[row - 1].find((n) => n.col === col) ||
    state.map.rows[row - 1][0];
  state.current = node;
  state.visited.push(nodeKey(node));
  return node;
}

function addCards(state, ids) {
  for (const id of ids) {
    if (id.endsWith('+')) state.deck.push({ id: id.slice(0, -1), up: true });
    else state.deck.push({ id, up: false });
  }
  state.stats.drafted += ids.length;
}

// Re-deal the combat piles so the hand holds `handIds` in order and the next
// draw is `nextDrawId`; every other deck card stays in the draw pile.
function arrangeHand(state, handIds, nextDrawId) {
  const c = state.combat;
  const pool = [...c.draw, ...c.hand, ...c.discard];
  const take = (id) => {
    const i = pool.findIndex((e) => e.id === id);
    return i >= 0 ? pool.splice(i, 1)[0] : { id, up: false };
  };
  c.hand = handIds.map(take);
  const next = nextDrawId ? take(nextDrawId) : null;
  c.draw = pool;
  if (next) c.draw.push(next);
  c.discard = [];
}

function coverScene(state) {
  addCards(state, ['triple', 'longroute', 'kindled']);
  const node = climbTo(state, 4, 1);
  node.type = 'fight';
  state.hp = 58;
  state.shells = 86;
  startCombat(state, node);
  const crab = makeEnemy(state.rng, 'crab');
  Object.assign(crab, { hp: 26, maxHp: 26, intentIdx: 1, addressed: 2 });
  const gull = makeEnemy(state.rng, 'gull');
  Object.assign(gull, { hp: 14, maxHp: 14, intentIdx: 2, smoulder: 3 });
  state.combat.enemies = [crab, gull];
  // The Long Route is already in play, so the 0-cost Ember Slip draws.
  state.combat.powers = [{ id: 'longroute', up: false }];
  for (const pile of [state.combat.draw, state.combat.hand, state.combat.discard]) {
    const routeIdx = pile.findIndex((e) => e.id === 'longroute');
    if (routeIdx >= 0) pile.splice(routeIdx, 1);
  }
  arrangeHand(state, ['emberslip', 'jab', 'triple', 'redstamp', 'seal'], 'lantern');
  state.combat.turn = 2;
  playCard(state, 0, 1); // Ember Slip on the gull: Tailwind, draw Lantern Swing
  state.floats = [];
  playCard(state, 0, 0, { frozen: true }); // Jab: 6 + 4 Tailwind + 3 Addressed = 13
  state.combat.selected = 0; // Triple Franking lifted, ready to combo
  state.banner = '';
  state.message = 'Crab is Addressed: Triple Franking would hit three times.';
}

function draftScene(state) {
  addCards(state, ['triple', 'longroute', 'kindled']);
  const node = climbTo(state, 4, 1);
  node.type = 'fight';
  state.hp = 58;
  state.shells = 86;
  startCombat(state, node);
  state.screen = 'draft';
  state.draft = ['triple', 'addressbook', 'dawnflare'];
  state.lastPayout = 22;
  state.banner = '';
  state.message = '';
}

function bossScene(state) {
  addCards(state, ['triple+', 'golden', 'kindled', 'waxarmour', 'second']);
  const node = climbTo(state, 12, 1);
  state.hp = 41;
  state.shells = 112;
  startCombat(state, node);
  const boss = state.combat.enemies[0];
  Object.assign(boss, { hp: 74, maxHp: 120, intentIdx: 4, addressed: 2 });
  const moth = makeEnemy(state.rng, 'moth');
  Object.assign(moth, { hp: 16, maxHp: 16, intentIdx: 0 });
  state.combat.enemies = [boss, moth];
  arrangeHand(state, ['triple', 'golden', 'seal', 'jab', 'lantern'], null);
  const triple = state.combat.hand[0];
  triple.up = true;
  state.combat.turn = 3;
  state.banner = '';
  state.message = 'ATTACK 24 is coming. Stamp him, then block.';
}

function mapScene(state) {
  addCards(state, ['triple', 'kindled', 'buckler', 'second']);
  climbTo(state, 7, 1);
  state.hp = 49;
  state.shells = 112;
  state.combat = null;
  state.screen = 'map';
  state.message = '';
}

export function stageShot(name, state) {
  if (name === 'draft') draftScene(state);
  else if (name === 'boss') bossScene(state);
  else if (name === 'map') mapScene(state);
  else coverScene(state);
  return state;
}
