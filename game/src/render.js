// Rendering: builds the whole stage as DOM/SVG from state each frame change.
// One innerHTML pass keeps layout honest; CSS carries hover, pulse and float
// animation. Clicks are data-act attributes handled by input.js.
import {
  backgroundSvg, cardIconSvg, enemySvg, intentIconSvg, lighthouseSvg,
  nodeIconSvg, riderSvg,
} from './art.js';
import { cardById, nameOf, textOf } from './cards.js';
import { intentLabel, intentOf } from './enemies.js';
import { isReachable, nodeKey } from './map.js';
import { isMuted } from './audio.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;',
}[c]));

export function cardHtml(entry, opts = {}) {
  const def = cardById(entry.id);
  const cls = ['card', opts.cls || '', entry.up ? 'upgraded' : '',
    opts.selected ? 'selected' : '', opts.unaffordable ? 'unaffordable' : '']
    .join(' ');
  const style = opts.style ? ` style="${opts.style}"` : '';
  const act = opts.act ? ` data-act="${opts.act}" data-idx="${opts.idx}"` : '';
  return `<button class="${cls}"${style}${act} aria-label="${esc(nameOf(entry))}, cost ${def.cost}. ${esc(textOf(entry))}">
    <span class="cost-orb">${def.cost}</span><span class="card-stamp"></span>
    <div class="card-name">${esc(nameOf(entry))}</div>
    <div class="card-art">${cardIconSvg(def.icon)}</div>
    <div class="card-type ${def.type}">${def.type.toUpperCase()}</div>
    <div class="card-text">${esc(textOf(entry))}</div>
  </button>`;
}

function topBar(state) {
  const room = state.current ? state.current.row : 0;
  return `<header class="topbar">
    <div class="logo"><span class="stamp-sq">E</span>EMBERPOST</div>
    <div class="hp-box"><span class="hp-heart">&#9829;</span>HP ${state.hp}/${state.maxHp}
      <span class="hp-bar"><span class="hp-fill" style="display:block;width:${(state.hp / state.maxHp) * 100}%"></span></span>
    </div>
    <div class="room-label">${room ? `ROOM ${room} OF 12` : 'THE LAST LIGHTHOUSE'}</div>
    <div class="top-spacer"></div>
    <div class="shells" title="Shells">&#9673; ${state.shells}</div>
    <button class="icon-btn" data-act="mute" aria-label="Toggle sound">${isMuted() ? '&#128263;' : '&#128266;'}</button>
    <button class="icon-btn" data-act="help" aria-label="How to play">?</button>
  </header>`;
}

function railNodePos(node) {
  const x = [44, 88, 132][node.col];
  const y = 672 - (node.row - 1) * 51.6;
  return { x, y: y - 54 };
}

export function renderMapRail(state) {
  const nodes = state.map.rows.flat();
  let edges = '';
  for (let r = 0; r < 11; r++) {
    for (const a of state.map.rows[r]) {
      for (const b of state.map.rows[r + 1]) {
        if (b.type === 'boss' || Math.abs(a.col - b.col) <= 1) {
          const pa = railNodePos(a); const pb = railNodePos(b);
          edges += `<line x1="${pa.x}" y1="${pa.y}" x2="${pb.x}" y2="${pb.y}" stroke="#f6ebd4" stroke-width="2" opacity=".32"/>`;
        }
      }
    }
  }
  const nodeHtml = nodes.map((node) => {
    const p = railNodePos(node);
    const visited = state.visited.includes(nodeKey(node));
    const current = state.current && nodeKey(state.current) === nodeKey(node);
    const reachable = !current && isReachable(state, node) &&
      (state.screen === 'map' || state.screen === 'draft');
    const cls = ['map-node', node.type === 'boss' ? 'boss-node' : '',
      visited ? 'visited' : '', current ? 'current' : '',
      reachable ? 'reachable' : '', !visited && !current && !reachable ? 'dim' : ''].join(' ');
    return `<button class="${cls}" style="left:${p.x}px;top:${p.y}px" data-act="node"
      data-row="${node.row}" data-col="${node.col}" aria-label="Room ${node.row}, ${node.type}">${nodeIconSvg(node.type)}</button>`;
  }).join('');
  const bossPos = railNodePos({ row: 12, col: 1 });
  return `<aside class="map-rail"><h2>MAP</h2>
    <div class="lighthouse-sil">${lighthouseSvg(100, 600)}</div>
    <svg class="rail-edges" width="176" height="666">${edges}</svg>
    ${nodeHtml}
    <span class="boss-label" style="left:${bossPos.x + 26}px;top:${bossPos.y - 10}px">BOSS</span>
  </aside>`;
}

function statusChips(enemy) {
  let chips = '';
  if (enemy.addressed > 0) {
    chips += `<span class="status-chip addressed">${cardIconSvg('stamp')}x${enemy.addressed}</span>`;
  }
  if (enemy.smoulder > 0) {
    chips += `<span class="status-chip smoulder">${cardIconSvg('flame')}${enemy.smoulder}</span>`;
  }
  if (enemy.braced > 0) {
    chips += `<span class="status-chip braced">${cardIconSvg('shield')}${enemy.braced}</span>`;
  }
  if (enemy.str > 0) {
    chips += `<span class="status-chip braced">STR +${enemy.str}</span>`;
  }
  return `<div class="status-row">${chips}</div>`;
}

export function renderEnemies(state) {
  const c = state.combat;
  const selected = c.selected !== null && c.selected !== undefined;
  return c.enemies.map((enemy, i) => {
    const intent = intentOf(enemy);
    const danger = intent.k === 'attack' && intent.n >= 20;
    const label = intentLabel(intent);
    const split = label.match(/^(.*?)( \+?\d+)?$/);
    const badge = `<div class="intent-badge k-${intent.k}${danger ? ' danger' : ''}">
      ${intentIconSvg(intent.k)}<span>${esc(split[1])}</span>${split[2] ? `<span class="intent-num">${esc(split[2].trim())}</span>` : ''}
    </div>`;
    return `<button class="enemy${enemy.kind === 'boss' ? ' boss' : ''}${enemy.dead ? ' dead' : ''}${selected && !enemy.dead ? ' targetable' : ''}"
      data-act="enemy" data-idx="${i}" aria-label="${esc(enemy.name)}, ${enemy.hp} of ${enemy.maxHp} hit points, intent ${esc(label)}">
      ${enemy.dead ? '' : badge}
      <div class="body">${enemySvg(enemy.kind)}</div>
      <div class="enemy-name">${esc(enemy.name)}</div>
      <div class="enemy-hp"><div class="fill" style="width:${(enemy.hp / enemy.maxHp) * 100}%"></div>
        <span class="hp-text">${enemy.hp}/${enemy.maxHp}</span></div>
      ${enemy.block > 0 ? `<span class="enemy-block">&#128737; ${enemy.block}</span>` : ''}
      ${statusChips(enemy)}
    </button>`;
  }).join('');
}

function playerChips(state) {
  const c = state.combat;
  let chips = '';
  if (c.tailwind) chips += '<span class="chip tailwind">&#10148; TAILWIND +4</span>';
  if (c.damp > 0) chips += `<span class="chip damp">DAMP ${c.damp}: attacks -2</span>`;
  for (const p of c.powers) chips += `<span class="chip power">&#10022; ${esc(nameOf(p))}</span>`;
  return chips ? `<div class="player-chips">${chips}</div>` : '';
}

function floatsHtml(state) {
  // Enemy floats anchor over the enemy column; player floats over the rider.
  const enemies = state.combat ? state.combat.enemies : [];
  return state.floats.map((f, i) => {
    let left; let top = 120;
    if (f.where === 'player') { left = 150; top = 150; } else {
      const idx = Math.max(0, enemies.indexOf(f.where));
      const total = enemies.length;
      left = 1104 - 26 - (total - idx) * 222 + 60;
      top = 96;
    }
    left += (i % 3) * 18;
    return `<span class="float-num ${f.cls}${f.frozen ? ' frozen' : ''}" style="left:${left}px;top:${top}px">${esc(f.text)}</span>`;
  }).join('');
}

function centreHtml(state) {
  const c = state.combat;
  const bossFight = c && c.node.type === 'boss';
  return `<section class="centre${bossFight ? ' boss-bg' : ''}">
    ${backgroundSvg()}
    <div class="sea-strip"></div>
    ${state.banner ? `<div class="turn-banner">${esc(state.banner)}</div>` : ''}
    <div class="rider${state.riderShake ? ' shake' : ''}"><div class="glow"></div>${riderSvg()}</div>
    ${c ? playerChips(state) : ''}
    ${c && c.block > 0 ? `<div class="block-badge">&#128737; ${c.block}</div>` : ''}
    <div class="enemies">${c ? renderEnemies(state) : ''}</div>
    ${floatsHtml(state)}
    ${state.message ? `<div class="message-line">${esc(state.message)}</div>` : ''}
  </section>`;
}

export function renderHand(state) {
  const c = state.combat;
  const hand = c.hand;
  const startX = 150 + Math.max(0, (5 - hand.length) * 80);
  const step = hand.length > 5 ? Math.floor(640 / (hand.length - 1)) : 160;
  const rots = [-4, -2, 0, 2, 4, 5, 6];
  return hand.map((entry, i) => cardHtml(entry, {
    act: 'card', idx: i,
    selected: c.selected === i,
    unaffordable: cardById(entry.id).cost > c.energy,
    style: `left:${startX + i * step - 150}px;top:0;--rot:${rots[i] || 0}deg`,
  })).join('');
}

function handZoneHtml(state) {
  const c = state.combat;
  const affordableLeft = c.hand.some((e) => cardById(e.id).cost <= c.energy);
  return `<section class="hand-zone">
    <div class="energy-wrap">
      <div class="energy-orb">${c.energy}/3</div>
      <div class="energy-label">ENERGY</div>
    </div>
    <button class="pile deck-pile" data-act="deck" aria-label="View your deck, ${c.draw.length} cards in the draw pile">
      <div class="pile-label">DECK</div>
      <div class="stack"><span class="count">${c.draw.length}</span></div>
    </button>
    <div class="hand">${renderHand(state)}</div>
    <button class="end-turn${affordableLeft ? ' muted' : ''}" data-act="endturn">
      END TURN<small>press E</small>${affordableLeft ? '<span class="dot"></span>' : ''}
    </button>
    <div class="pile discard-pile">
      <div class="pile-label">DISCARD</div>
      <div class="stack"><span class="count">${c.discard.length}</span></div>
    </div>
  </section>`;
}

function mapFullHtml(state) {
  const pos = (node) => ({
    x: [440, 640, 840][node.col],
    y: 650 - (node.row - 1) * 48.2 - 54,
  });
  let edges = '';
  for (let r = 0; r < 11; r++) {
    for (const a of state.map.rows[r]) {
      for (const b of state.map.rows[r + 1]) {
        if (b.type === 'boss' || Math.abs(a.col - b.col) <= 1) {
          const pa = pos(a); const pb = pos(b);
          edges += `<line x1="${pa.x}" y1="${pa.y}" x2="${pb.x}" y2="${pb.y}" stroke="#f6ebd4" stroke-width="2.5" opacity=".3"/>`;
        }
      }
    }
  }
  const nodes = state.map.rows.flat().map((node) => {
    const p = pos(node);
    const visited = state.visited.includes(nodeKey(node));
    const current = state.current && nodeKey(state.current) === nodeKey(node);
    const reachable = !current && isReachable(state, node);
    const cls = ['map-node', node.type === 'boss' ? 'boss-node' : '',
      visited ? 'visited' : '', current ? 'current' : '',
      reachable ? 'reachable' : '', !visited && !current && !reachable ? 'dim' : ''].join(' ');
    return `<button class="${cls}" style="left:${p.x}px;top:${p.y}px" data-act="node"
      data-row="${node.row}" data-col="${node.col}" aria-label="Room ${node.row}, ${node.type}">${nodeIconSvg(node.type)}</button>`;
  }).join('');
  const legend = [['fight', 'FIGHT'], ['elite', 'ELITE'], ['rest', 'REST'], ['shop', 'SHOP'], ['boss', 'BOSS']]
    .map(([t, label]) => `<div class="row">${nodeIconSvg(t)} ${label}</div>`).join('');
  return `<section class="map-full">
    <div class="map-lamp">${lighthouseSvg(90, 540)}</div>
    <svg width="1280" height="666" style="position:absolute;left:0;top:0">${edges}</svg>
    ${nodes}
    <div class="map-legend">${legend}</div>
    <div class="hint">Choose your next room</div>
  </section>`;
}

function deckStrip(state) {
  const counts = { Attack: 0, Skill: 0, Power: 0 };
  for (const e of state.deck) counts[cardById(e.id).type] += 1;
  return `<div class="deck-strip">Your deck: ${state.deck.length} cards &middot; ${counts.Attack} Attack &middot; ${counts.Skill} Skill &middot; ${counts.Power} Power</div>`;
}

function draftHtml(state) {
  const slots = state.draft.map((id, i) => {
    const def = cardById(id);
    return `<div class="draft-slot">
      ${cardHtml({ id, up: false }, { cls: 'draft-card', act: 'draft', idx: i })}
      <div class="rarity-label ${def.rarity}">${def.rarity.toUpperCase()}</div>
    </div>`;
  }).join('');
  return `<div class="overlay"><div class="panel">
    <h2>CHOOSE A CARD</h2>
    <p>The room is quiet. Salvage one card for the climb${state.lastPayout ? ` &middot; +${state.lastPayout} shells` : ''}.</p>
    <div class="draft-row">${slots}</div>
    <button class="big-btn ghost" data-act="skip">SKIP +15 SHELLS</button>
    ${deckStrip(state)}
  </div></div>`;
}

function restHtml(state) {
  return `<div class="overlay"><div class="panel">
    <h2>A DRY LANDING</h2>
    <p>Rain on the stairwell glass. Choose one way to use the pause.</p>
    <div class="choice-row">
      <button class="choice-btn" data-act="rest-heal">Heal 22 HP<small>Now ${state.hp}/${state.maxHp}</small></button>
      <button class="choice-btn" data-act="rest-upgrade">Upgrade a card<small>Stronger numbers, same cost</small></button>
      <button class="choice-btn" data-act="rest-remove">Remove a card<small>A thinner deck draws its best</small></button>
    </div>
  </div></div>`;
}

function shopHtml(state) {
  const slots = state.shop.cards.map((item, i) => {
    const def = cardById(item.id);
    return `<div class="draft-slot">
      ${cardHtml({ id: item.id, up: false }, { cls: 'draft-card', act: item.sold ? '' : 'shop-buy', idx: i, unaffordable: item.sold || state.shells < item.price })}
      <div class="price-tag">${item.sold ? 'SOLD' : `&#9673; ${item.price}`}</div>
      <div class="rarity-label ${def.rarity}">${def.rarity.toUpperCase()}</div>
    </div>`;
  }).join('');
  return `<div class="overlay"><div class="panel">
    <h2>THE SHELL STALL</h2>
    <p>A hermit trades in stamps and dry socks. You carry &#9673; ${state.shells}.</p>
    <div class="draft-row">${slots}</div>
    <div class="choice-row">
      <button class="choice-btn" data-act="shop-remove" ${state.shop.removeUsed || state.shells < 60 ? 'disabled' : ''}>Remove a card<small>&#9673; 60</small></button>
      <button class="choice-btn" data-act="shop-heal" ${state.shop.healUsed || state.shells < 40 ? 'disabled' : ''}>Heal 15 HP<small>&#9673; 40</small></button>
      <button class="choice-btn" data-act="leave">Climb on<small>Back to the map</small></button>
    </div>
  </div></div>`;
}

function pickHtml(state) {
  const verb = state.pickMode === 'upgrade' ? 'UPGRADE WHICH CARD?' : 'REMOVE WHICH CARD?';
  const cards = state.deck.map((entry, i) => {
    const disabled = state.pickMode === 'upgrade' && entry.up;
    return cardHtml(entry, {
      cls: 'mini-card', act: disabled ? '' : 'pick', idx: i, unaffordable: disabled,
    });
  }).join('');
  return `<div class="overlay"><div class="panel">
    <h2>${verb}</h2>
    <div class="deck-grid">${cards}</div>
    <button class="big-btn ghost" data-act="pick-cancel">BACK</button>
  </div></div>`;
}

function deckViewHtml(state) {
  const sorted = state.deck.slice().sort((a, b) =>
    cardById(a.id).cost - cardById(b.id).cost || nameOf(a).localeCompare(nameOf(b)));
  const cards = sorted.map((entry) => cardHtml(entry, { cls: 'mini-card' })).join('');
  return `<div class="overlay"><div class="panel">
    <h2>YOUR DECK (${state.deck.length})</h2>
    <div class="deck-grid">${cards}</div>
    <button class="big-btn" data-act="close-overlay">CLOSE</button>
  </div></div>`;
}

function helpHtml() {
  return `<div class="overlay"><div class="panel">
    <h2>HOW TO DELIVER</h2>
    <div class="help-list">
      <p>Climb 12 rooms to the lamp. Each turn you have <b>3 Energy</b> and draw <b>5 cards</b>.
      Click a card, then click an enemy to stamp it. Self cards play on one click.
      <b>E</b> ends the turn, <b>Esc</b> cancels targeting.</p>
      <p><b>Intent badges</b> show exactly what each enemy will do. Block expires each turn,
      so block the big numbers.</p>
      <p><b>Addressed</b> enemies take +3 from every hit: stamp first, then Triple Franking.
      <b>Smoulder</b> burns through block each enemy turn. Playing a <b>0-cost</b> card grants
      <b>Tailwind</b>: your next Attack deals +4.</p>
      <p>After each fight draft 1 of 3 cards or skip for shells. Rest to heal, upgrade or
      thin the deck. Beat the Drowned Postmaster at the top.</p>
    </div>
    <button class="big-btn" data-act="close-overlay">BACK</button>
  </div></div>`;
}

function titleHtml(state) {
  return `<div class="overlay"><div class="panel title-panel">
    <h1>EMBER<span class="red">POST</span></h1>
    <div class="sub">Letters for the Last Lighthouse</div>
    <p>You are the last post-rider of a drowned coast. Climb the flooded
    lighthouse, draft a deck of stamps and flares, read every intent badge,
    and deliver one sealed letter of dawn to the lamp.</p>
    <button class="big-btn" data-act="start">DELIVER THE LETTER</button>
    <button class="big-btn ghost" data-act="help">HOW TO PLAY</button>
    ${deckStrip(state)}
  </div></div>`;
}

function endHtml(state) {
  const won = state.screen === 'victory';
  const stats = won
    ? [['12', 'ROOMS CLIMBED'], [state.stats.drafted, 'CARDS DRAFTED'],
       [`${state.hp}/${state.maxHp}`, 'HP LEFT'], [state.stats.turns, 'TURNS TAKEN']]
    : [[state.current ? state.current.row : 0, 'FLOOR REACHED'],
       [state.stats.drafted, 'CARDS DRAFTED'],
       [state.stats.turns, 'TURNS TAKEN'], [state.deck.length, 'DECK SIZE']];
  return `<div class="overlay full"><div class="panel title-panel">
    <div style="display:flex;justify-content:center">${lighthouseSvg(70, 190)}</div>
    <h2 style="font-size:44px;color:#f6ebd4">${won ? 'THE LETTER IS DELIVERED' : 'THE TIDE TAKES THE POST'}</h2>
    <p>${won
      ? 'Dawn breaks over the water. The lamp burns, and the coast remembers your name.'
      : `The ${esc(state.stats.killer || 'sea')} keeps the letter tonight. The tide always returns it.`}</p>
    <div class="stats-grid">${stats.map(([n, l]) =>
      `<div class="stat"><div class="num">${n}</div><div class="lbl">${l}</div></div>`).join('')}</div>
    <button class="big-btn" data-act="newrun">${won ? 'NEW RUN' : 'TRY AGAIN'}</button>
  </div></div>`;
}

export function renderGame(state, root) {
  let html = topBar(state);
  if (state.screen === 'map') {
    html += mapFullHtml(state);
  } else if (state.screen === 'victory' || state.screen === 'defeat') {
    html += renderMapRail(state) + centreHtml(state) + endHtml(state);
  } else {
    html += renderMapRail(state) + centreHtml(state);
    if (state.combat) html += handZoneHtml(state);
    if (state.screen === 'title') html += titleHtml(state);
    if (state.screen === 'draft' && state.draft) html += draftHtml(state);
    if (state.screen === 'rest') html += restHtml(state);
    if (state.screen === 'shop' && state.shop) html += shopHtml(state);
  }
  if (state.pickMode) html += pickHtml(state);
  else if (state.overlay === 'deck') html += deckViewHtml(state);
  else if (state.overlay === 'help') html += helpHtml();
  root.innerHTML = html;
  const status = document.getElementById('status');
  if (status) status.textContent = state.message || '';
}
