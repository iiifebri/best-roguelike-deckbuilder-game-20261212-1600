// Mouse and keyboard input. Card clicks select a target-needing card first
// (it lifts, enemies ring coral), then an enemy click plays it; self cards
// play on one click. E ends the turn, Esc cancels targeting.
import { cardById } from './cards.js';
import { canPlay, endTurn, playCard } from './combat.js';
import { initAudio, playBlock, playDamage, playStamp, toggleMute } from './audio.js';

export function onCardClick(ctx, handIdx) {
  const { state } = ctx;
  const c = state.combat;
  if (!c || state.screen !== 'combat' || state.overlay || state.pickMode) return;
  if (c.selected === handIdx) { c.selected = null; ctx.render(); return; }
  if (!canPlay(state, handIdx)) {
    state.message = 'Not enough Energy for that card.';
    ctx.render();
    return;
  }
  const def = cardById(c.hand[handIdx].id);
  if (def.target === 'enemy') {
    c.selected = handIdx;
    state.message = `${def.name}: choose an enemy to stamp.`;
    ctx.render();
    return;
  }
  playStamp();
  if (playCard(state, handIdx)) ctx.afterAction(def);
  ctx.render();
}

export function onEnemyClick(ctx, enemyIdx) {
  const { state } = ctx;
  const c = state.combat;
  if (!c || state.screen !== 'combat' || c.selected === null || c.selected === undefined) return;
  const def = cardById(c.hand[c.selected].id);
  playStamp();
  if (def.type === 'Attack') playDamage(8);
  if (playCard(state, c.selected, enemyIdx)) ctx.afterAction(def);
  ctx.render();
}

export function bindInput(ctx) {
  const { root } = ctx;
  root.addEventListener('click', (event) => {
    const state = ctx.state;
    initAudio();
    const el = event.target.closest('[data-act]');
    if (!el) return;
    const act = el.dataset.act;
    const idx = Number(el.dataset.idx || 0);
    switch (act) {
      case 'card': onCardClick(ctx, idx); break;
      case 'enemy': onEnemyClick(ctx, idx); break;
      case 'endturn':
        if (state.screen === 'combat' && !state.overlay) {
          playStamp();
          endTurn(state);
          ctx.afterAction(null);
          ctx.render();
        }
        break;
      case 'node': ctx.enterNode(Number(el.dataset.row), Number(el.dataset.col)); break;
      case 'start': ctx.startFromTitle(); break;
      case 'newrun': ctx.newRun(); break;
      case 'draft': ctx.takeDraft(idx); break;
      case 'skip': ctx.skipDraft(); break;
      case 'rest-heal': ctx.restHeal(); break;
      case 'rest-upgrade': state.pickMode = 'upgrade'; state.pickFrom = 'rest'; ctx.render(); break;
      case 'rest-remove': state.pickMode = 'remove'; state.pickFrom = 'rest'; ctx.render(); break;
      case 'shop-buy': ctx.shopBuy(idx); break;
      case 'shop-remove':
        if (state.shells >= 60 && !state.shop.removeUsed) {
          state.pickMode = 'remove'; state.pickFrom = 'shop'; ctx.render();
        }
        break;
      case 'shop-heal': ctx.shopHeal(); break;
      case 'leave': ctx.toMap(); break;
      case 'pick': ctx.pickCard(idx); break;
      case 'pick-cancel': state.pickMode = null; ctx.render(); break;
      case 'deck': state.overlay = 'deck'; ctx.render(); break;
      case 'help': state.overlay = 'help'; ctx.render(); break;
      case 'close-overlay': state.overlay = null; ctx.render(); break;
      case 'mute': toggleMute(); ctx.render(); break;
      default: break;
    }
    if (act === 'card' && state.combat && state.combat.block > 0) playBlock();
  });

  window.addEventListener('keydown', (event) => {
    const state = ctx.state;
    initAudio();
    if (event.key === 'Escape') {
      if (state.overlay) state.overlay = null;
      else if (state.pickMode) state.pickMode = null;
      else if (state.combat) state.combat.selected = null;
      ctx.render();
    } else if ((event.key === 'e' || event.key === 'E') &&
      state.screen === 'combat' && !state.overlay && !state.pickMode) {
      playStamp();
      endTurn(state);
      ctx.afterAction(null);
      ctx.render();
    }
  });
}
