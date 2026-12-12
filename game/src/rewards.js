// Deckbuilding choices between rooms: the 1-of-3 draft, shop stock, and the
// upgrade / remove operations that reshape the deck during a run.
import { CARD_POOL } from './cards.js';

const PRICES = { Common: 45, Uncommon: 70, Rare: 110 };

function rollRarity(rng, elite) {
  const roll = rng() * 100;
  if (elite) return roll < 20 ? 'Common' : roll < 65 ? 'Uncommon' : 'Rare';
  return roll < 60 ? 'Common' : roll < 90 ? 'Uncommon' : 'Rare';
}

function rollCard(rng, elite, taken) {
  for (let tries = 0; tries < 40; tries++) {
    const rarity = rollRarity(rng, elite);
    const pool = CARD_POOL.filter(
      (c) => c.rarity === rarity && !taken.has(c.id) &&
        // Starter commons stay draftable; nothing is excluded by ownership.
        true,
    );
    if (pool.length === 0) continue;
    const card = rng.pick(pool);
    taken.add(card.id);
    return card.id;
  }
  return 'jab';
}

// Three distinct offers; elite drafts lean hard into Uncommon and Rare.
export function rollDraft(rng, elite = false) {
  const taken = new Set();
  return [rollCard(rng, elite, taken), rollCard(rng, elite, taken), rollCard(rng, elite, taken)];
}

export function rollShop(rng) {
  const taken = new Set();
  const cards = [0, 1, 2].map(() => {
    const id = rollCard(rng, false, taken);
    const def = CARD_POOL.find((c) => c.id === id);
    return { id, price: PRICES[def.rarity], sold: false };
  });
  return { cards, removeUsed: false, healUsed: false };
}

export function draftCard(state, cardId) {
  state.deck.push({ id: cardId, up: false });
  state.stats.drafted += 1;
}

export function upgradeCard(state, deckIdx) {
  const entry = state.deck[deckIdx];
  if (!entry || entry.up) return false;
  entry.up = true;
  return true;
}

export function removeCard(state, deckIdx) {
  if (deckIdx < 0 || deckIdx >= state.deck.length) return false;
  state.deck.splice(deckIdx, 1);
  return true;
}

export function healPlayer(state, amount) {
  state.hp = Math.min(state.maxHp, state.hp + amount);
}
