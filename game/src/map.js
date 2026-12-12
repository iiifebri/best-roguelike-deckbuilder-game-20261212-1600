// The lighthouse map: 12 rows, 3 columns, one BOSS node at the lamp.
// Node types follow fixed row rules with seeded column placement, so every
// run offers the same kinds of choices in a different order.
import { shuffleWith } from './random.js';

export const ROWS = 12;

function rowTypes(rng, row, lastEliteCol) {
  if (row === 12) return ['boss'];
  if (row <= 3) return ['fight', 'fight', 'fight'];
  if (row === 11) return ['rest', 'rest', 'rest'];
  if (row === 4 || row === 7 || row === 10) {
    return shuffleWith(rng, ['rest', 'shop', 'fight']);
  }
  // Rows 5, 6, 8, 9: two fights and an elite, never the same elite column
  // two of these rows in a row.
  for (let tries = 0; tries < 12; tries++) {
    const types = shuffleWith(rng, ['fight', 'fight', 'elite']);
    if (types.indexOf('elite') !== lastEliteCol) return types;
  }
  return ['elite', 'fight', 'fight'];
}

export function generateMap(rng) {
  const rows = [];
  let lastEliteCol = -1;
  for (let row = 1; row <= ROWS; row++) {
    const types = rowTypes(rng, row, lastEliteCol);
    if (types.includes('elite')) lastEliteCol = types.indexOf('elite');
    rows.push(types.map((type, col) => ({
      row, col: row === 12 ? 1 : col, type,
    })));
  }
  return { rows };
}

export function nodeKey(node) { return `${node.row},${node.col}`; }

// Nodes the rider may step to next: row 1 at the start, then the row above
// within one column of the current node. The boss accepts any column.
export function reachableNodes(state) {
  const cur = state.current;
  if (!cur) return state.map.rows[0].slice();
  if (cur.row >= ROWS) return [];
  return state.map.rows[cur.row].filter(
    (n) => n.type === 'boss' || Math.abs(n.col - cur.col) <= 1,
  );
}

export function isReachable(state, node) {
  return reachableNodes(state).some(
    (n) => n.row === node.row && n.col === node.col,
  );
}
