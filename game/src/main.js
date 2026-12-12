// Boot and run flow: read ?seed= / ?shot=, build the run state, wire input
// to combat and rewards, and keep the 1280x720 stage scaled to the window.
import { STARTER_DECK } from './cards.js';
import { startCombat } from './combat.js';
import { bindInput } from './input.js';
import { generateMap, isReachable, nodeKey } from './map.js';
import { makeRng } from './random.js';
import { renderGame } from './render.js';
import {
  draftCard, healPlayer, removeCard, rollDraft, rollShop, upgradeCard,
} from './rewards.js';
import { stageShot } from './shots.js';
import { playCoin, playDefeat, playDraft, playVictory } from './audio.js';

const params = new URLSearchParams(location.search);
const seedParam = params.get('seed');
const shotName = params.get('shot');

export function startRun(seed) {
  const rng = makeRng(seed);
  return {
    seed, rng,
    screen: 'map', overlay: null, pickMode: null, pickFrom: null,
    hp: 72, maxHp: 72, shells: 40,
    deck: STARTER_DECK.map((id) => ({ id, up: false })),
    map: generateMap(rng), current: null, visited: [],
    combat: null, draft: null, shop: null, lastPayout: 0,
    floats: [], floatSeq: 1, banner: '', message: '', riderShake: false,
    stats: { drafted: 0, turns: 0, killer: '' },
  };
}

let state = startRun(seedParam ? Number(seedParam) : Date.now() % 100000000);
const root = document.getElementById('stage');
let floatTimer = null;
let lastHp = state.hp;
let endSoundPlayed = '';

function render() {
  renderGame(state, root);
}

function scheduleFloatClear() {
  if (floatTimer) clearTimeout(floatTimer);
  floatTimer = setTimeout(() => {
    state.floats = state.floats.filter((f) => f.frozen);
    state.banner = '';
    state.riderShake = false;
    if (state.combat) {
      for (const e of state.combat.enemies) e.flash = 0;
    }
    render();
  }, 950);
}

// After any card play or enemy turn: fill the draft offers when a fight was
// won, play end sounds once, and clear floating numbers after they land.
function afterAction() {
  if (state.hp < lastHp) state.riderShake = true;
  lastHp = state.hp;
  if (state.screen === 'draft' && !state.draft) {
    state.draft = rollDraft(state.rng, state.combat.node.type === 'elite');
    playCoin();
  }
  if (state.screen === 'victory' && endSoundPlayed !== 'victory') {
    endSoundPlayed = 'victory';
    playVictory();
  }
  if (state.screen === 'defeat' && endSoundPlayed !== 'defeat') {
    endSoundPlayed = 'defeat';
    playDefeat();
  }
  scheduleFloatClear();
}

function toMap() {
  state.screen = 'map';
  state.draft = null;
  state.shop = null;
  state.message = '';
  render();
}

function enterNode(row, col) {
  if (state.screen !== 'map') return;
  const node = state.map.rows[row - 1].find((n) => n.col === col);
  if (!node || !isReachable(state, node)) return;
  state.current = node;
  if (!state.visited.includes(nodeKey(node))) state.visited.push(nodeKey(node));
  state.floats = [];
  if (node.type === 'fight' || node.type === 'elite' || node.type === 'boss') {
    startCombat(state, node);
  } else if (node.type === 'rest') {
    state.combat = null;
    state.screen = 'rest';
    state.message = '';
  } else if (node.type === 'shop') {
    state.combat = null;
    state.shop = rollShop(state.rng);
    state.screen = 'shop';
    state.message = '';
  }
  render();
}

const ctx = {
  get state() { return state; },
  root,
  render,
  afterAction,
  toMap,
  enterNode,
  startFromTitle() {
    const seed = state.seed;
    state = startRun(seed);
    lastHp = state.hp;
    endSoundPlayed = '';
    render();
  },
  newRun() {
    const seed = seedParam ? Number(seedParam) : Date.now() % 100000000;
    state = startRun(seed);
    lastHp = state.hp;
    endSoundPlayed = '';
    render();
  },
  takeDraft(idx) {
    if (!state.draft || !state.draft[idx]) return;
    draftCard(state, state.draft[idx]);
    playDraft();
    toMap();
  },
  skipDraft() {
    state.shells += 15;
    playCoin();
    toMap();
  },
  restHeal() {
    healPlayer(state, 22);
    lastHp = state.hp;
    toMap();
  },
  shopBuy(idx) {
    const item = state.shop && state.shop.cards[idx];
    if (!item || item.sold || state.shells < item.price) return;
    state.shells -= item.price;
    item.sold = true;
    draftCard(state, item.id);
    playDraft();
    render();
  },
  shopHeal() {
    if (!state.shop || state.shop.healUsed || state.shells < 40) return;
    state.shells -= 40;
    state.shop.healUsed = true;
    healPlayer(state, 15);
    lastHp = state.hp;
    render();
  },
  pickCard(idx) {
    const from = state.pickFrom;
    if (state.pickMode === 'upgrade') {
      if (!upgradeCard(state, idx)) return;
    } else if (state.pickMode === 'remove') {
      if (from === 'shop') {
        if (state.shells < 60 || state.shop.removeUsed) return;
        state.shells -= 60;
        state.shop.removeUsed = true;
      }
      if (!removeCard(state, idx)) return;
    }
    state.pickMode = null;
    state.pickFrom = null;
    playDraft();
    if (from === 'shop') render();
    else toMap();
  },
};

export function boot() {
  if (shotName) {
    stageShot(shotName, state);
  } else {
    // Title over a live first-room layout, so even a stray frame reads as
    // the game: map rail, rider, enemies, hand, energy, deck.
    const first = state.map.rows[0][1];
    state.current = first;
    startCombat(state, first);
    state.screen = 'title';
    state.banner = '';
    state.message = '';
  }
  lastHp = state.hp;
  bindInput(ctx);
  const fit = () => {
    const scale = Math.min(innerWidth / 1280, innerHeight / 720);
    root.style.setProperty('--scale', String(scale));
  };
  addEventListener('resize', fit);
  fit();
  render();
}

boot();
