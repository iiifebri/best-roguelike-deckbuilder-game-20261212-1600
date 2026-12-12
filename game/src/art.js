// Paper-cut SVG art, built as strings: the rider, the coastal creatures in
// stolen postal gear, card icons and map icons. Flat shapes with cream
// outlines so faces stay readable when the cover shrinks to 768px.
const INK = '#f6ebd4';

export function riderSvg() {
  return `<svg viewBox="0 0 180 224" aria-hidden="true">
    <ellipse cx="90" cy="214" rx="58" ry="9" fill="rgba(0,0,0,.35)"/>
    <path d="M52 210 L62 96 Q90 74 118 96 L130 210 Z" fill="#1d5a6e" stroke="${INK}" stroke-width="5"/>
    <path d="M62 150 L122 150 L126 210 L56 210 Z" fill="#14404f"/>
    <circle cx="90" cy="72" r="34" fill="#f2c79b" stroke="${INK}" stroke-width="5"/>
    <path d="M54 70 Q58 30 90 28 Q124 30 127 72 L112 60 Q90 46 68 60 Z" fill="#d64541" stroke="${INK}" stroke-width="5"/>
    <circle cx="78" cy="74" r="4.5" fill="#2a2118"/><circle cx="103" cy="74" r="4.5" fill="#2a2118"/>
    <path d="M80 90 Q90 97 101 90" fill="none" stroke="#2a2118" stroke-width="4" stroke-linecap="round"/>
    <rect x="34" y="118" width="52" height="42" rx="7" fill="#8a5a2b" stroke="${INK}" stroke-width="5"/>
    <path d="M34 128 L60 148 L86 128" fill="none" stroke="${INK}" stroke-width="4"/>
    <rect x="52" y="132" width="17" height="20" fill="#d64541" stroke="${INK}" stroke-width="3"/>
    <path d="M118 116 L146 96" stroke="#f2c79b" stroke-width="13" stroke-linecap="round"/>
    <rect x="138" y="58" width="34" height="44" rx="7" fill="#2a2118" stroke="#e9b44c" stroke-width="5"/>
    <circle cx="155" cy="80" r="13" fill="#ffd98a"/>
    <path d="M146 58 Q155 44 164 58" fill="none" stroke="#e9b44c" stroke-width="5"/>
    <rect x="70" y="104" width="42" height="13" rx="6" fill="#e9b44c"/>
  </svg>`;
}

const ENEMY_ART = {
  gull: `<ellipse cx="95" cy="212" rx="56" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M40 190 Q30 110 92 92 Q156 108 150 190 Q95 208 40 190Z" fill="#dfe6e4" stroke="${INK}" stroke-width="5"/>
    <path d="M48 150 Q10 128 16 92 Q52 104 62 140Z" fill="#9fb6ba" stroke="${INK}" stroke-width="5"/>
    <path d="M142 150 Q180 128 174 92 Q138 104 128 140Z" fill="#9fb6ba" stroke="${INK}" stroke-width="5"/>
    <circle cx="95" cy="74" r="36" fill="#f4f1e6" stroke="${INK}" stroke-width="5"/>
    <path d="M58 62 Q95 34 132 62 L132 50 Q95 26 58 50Z" fill="#1d5a6e" stroke="${INK}" stroke-width="5"/>
    <rect x="82" y="30" width="26" height="20" fill="#d64541" stroke="${INK}" stroke-width="3"/>
    <path d="M126 78 L168 88 L126 100Z" fill="#e9b44c" stroke="${INK}" stroke-width="4"/>
    <circle cx="104" cy="72" r="6" fill="#2a2118"/>
    <path d="M78 196 L74 214 M112 196 L116 214" stroke="#e9b44c" stroke-width="7" stroke-linecap="round"/>`,
  crab: `<ellipse cx="95" cy="212" rx="66" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M28 196 L6 214 M44 202 L30 216 M162 196 L184 214 M146 202 L160 216" stroke="#c23b2e" stroke-width="10" stroke-linecap="round"/>
    <ellipse cx="95" cy="152" rx="72" ry="52" fill="#d64541" stroke="${INK}" stroke-width="5"/>
    <rect x="52" y="116" width="86" height="58" rx="10" fill="#8a5a2b" stroke="${INK}" stroke-width="5"/>
    <path d="M52 128 L95 156 L138 128" fill="none" stroke="${INK}" stroke-width="4"/>
    <rect x="84" y="140" width="22" height="26" fill="#f6ebd4" stroke="#d64541" stroke-width="3"/>
    <circle cx="30" cy="96" r="27" fill="#ff7a59" stroke="${INK}" stroke-width="5"/>
    <circle cx="160" cy="96" r="27" fill="#ff7a59" stroke="${INK}" stroke-width="5"/>
    <path d="M30 78 L46 62 M160 78 L144 62" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
    <path d="M76 104 L72 74 M114 104 L118 74" stroke="#2a2118" stroke-width="7" stroke-linecap="round"/>
    <circle cx="72" cy="68" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="72" cy="68" r="5" fill="#2a2118"/>
    <circle cx="118" cy="68" r="11" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="118" cy="68" r="5" fill="#2a2118"/>`,
  eel: `<ellipse cx="95" cy="212" rx="58" ry="8" fill="rgba(0,0,0,.35)"/>
    <rect x="30" y="168" width="130" height="44" rx="8" fill="#8a5a2b" stroke="${INK}" stroke-width="5"/>
    <rect x="48" y="184" width="94" height="12" rx="6" fill="#2a2118"/>
    <path d="M95 178 Q60 130 96 104 Q132 78 104 44" fill="none" stroke="#3f9e7d" stroke-width="34" stroke-linecap="round"/>
    <path d="M95 178 Q60 130 96 104 Q132 78 104 44" fill="none" stroke="${INK}" stroke-width="38" stroke-linecap="round" opacity=".18"/>
    <circle cx="104" cy="42" r="27" fill="#57b98f" stroke="${INK}" stroke-width="5"/>
    <path d="M122 50 L152 42 L124 64Z" fill="#57b98f" stroke="${INK}" stroke-width="4"/>
    <circle cx="96" cy="36" r="5.5" fill="#2a2118"/>
    <path d="M118 56 Q128 60 138 54" fill="none" stroke="#2a2118" stroke-width="4" stroke-linecap="round"/>
    <rect x="76" y="8" width="34" height="16" rx="5" fill="#d64541" stroke="${INK}" stroke-width="3"/>
    <circle cx="70" cy="128" r="6" fill="#f6ebd4"/><circle cx="112" cy="88" r="6" fill="#f6ebd4"/>`,
  golem: `<ellipse cx="95" cy="212" rx="58" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M58 210 L66 104 L124 104 L134 210Z" fill="#d64541" stroke="${INK}" stroke-width="5"/>
    <path d="M62 158 L130 158 L134 210 L58 210Z" fill="#f6ebd4"/>
    <rect x="66" y="104" width="58" height="20" fill="#2a2118"/>
    <circle cx="95" cy="70" r="38" fill="#e9b44c" stroke="${INK}" stroke-width="5"/>
    <rect x="70" y="58" width="50" height="24" rx="12" fill="#2a2118"/>
    <circle cx="84" cy="70" r="6" fill="#ffd98a"/><circle cx="106" cy="70" r="6" fill="#ffd98a"/>
    <path d="M95 32 L95 14" stroke="${INK}" stroke-width="6"/><circle cx="95" cy="12" r="8" fill="#ff7a59" stroke="${INK}" stroke-width="3"/>
    <path d="M62 122 L24 168 M128 122 L166 168" stroke="#c23b2e" stroke-width="24" stroke-linecap="round"/>
    <circle cx="22" cy="172" r="17" fill="#8a5a2b" stroke="${INK}" stroke-width="4"/>
    <circle cx="168" cy="172" r="17" fill="#8a5a2b" stroke="${INK}" stroke-width="4"/>
    <rect x="80" y="172" width="30" height="24" fill="#d64541" stroke="${INK}" stroke-width="3"/>`,
  moth: `<ellipse cx="95" cy="212" rx="50" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M88 118 Q22 66 14 118 Q34 168 90 156Z" fill="#cdbce8" stroke="${INK}" stroke-width="5"/>
    <path d="M102 118 Q168 66 176 118 Q156 168 100 156Z" fill="#cdbce8" stroke="${INK}" stroke-width="5"/>
    <circle cx="52" cy="118" r="13" fill="#e9b44c"/><circle cx="138" cy="118" r="13" fill="#e9b44c"/>
    <ellipse cx="95" cy="146" rx="30" ry="58" fill="#7a5ea8" stroke="${INK}" stroke-width="5"/>
    <circle cx="95" cy="82" r="30" fill="#9a7fc4" stroke="${INK}" stroke-width="5"/>
    <path d="M80 58 Q64 30 44 26 M110 58 Q126 30 146 26" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <circle cx="84" cy="82" r="6" fill="#2a2118"/><circle cx="107" cy="82" r="6" fill="#2a2118"/>
    <rect x="80" y="128" width="30" height="38" rx="5" fill="#f6ebd4" stroke="#d64541" stroke-width="3"/>
    <path d="M80 138 L95 150 L110 138" fill="none" stroke="#d64541" stroke-width="3"/>`,
  octopus: `<ellipse cx="95" cy="212" rx="64" ry="8" fill="rgba(0,0,0,.35)"/>
    <path d="M40 196 Q18 214 34 218 M72 204 Q62 220 80 218 M118 204 Q128 220 110 218 M150 196 Q172 214 156 218" fill="none" stroke="#b565a7" stroke-width="17" stroke-linecap="round"/>
    <path d="M38 196 Q36 92 95 84 Q154 92 152 196 Q95 214 38 196Z" fill="#c97bb8" stroke="${INK}" stroke-width="5"/>
    <path d="M52 132 L138 132 L144 196 Q95 210 46 196Z" fill="#1d5a6e"/>
    <rect x="84" y="140" width="22" height="30" fill="#f6ebd4" stroke="#d64541" stroke-width="3"/>
    <circle cx="74" cy="116" r="9" fill="#fff"/><circle cx="74" cy="116" r="4.5" fill="#2a2118"/>
    <circle cx="116" cy="116" r="9" fill="#fff"/><circle cx="116" cy="116" r="4.5" fill="#2a2118"/>
    <path d="M52 88 Q95 58 138 88 L138 74 Q95 46 52 74Z" fill="#d64541" stroke="${INK}" stroke-width="5"/>
    <rect x="30" y="140" width="34" height="26" rx="4" fill="#f6ebd4" stroke="${INK}" stroke-width="3" transform="rotate(-14 47 153)"/>
    <rect x="128" y="140" width="34" height="26" rx="4" fill="#f6ebd4" stroke="${INK}" stroke-width="3" transform="rotate(14 145 153)"/>`,
  boss: `<ellipse cx="160" cy="312" rx="104" ry="11" fill="rgba(0,0,0,.4)"/>
    <path d="M58 288 Q22 316 48 320 M112 300 Q98 324 128 320 M208 300 Q222 324 192 320 M262 288 Q298 316 272 320" fill="none" stroke="#5e7fa6" stroke-width="27" stroke-linecap="round"/>
    <path d="M56 292 Q52 128 160 116 Q268 128 264 292 Q160 318 56 292Z" fill="#7d9cc4" stroke="${INK}" stroke-width="6"/>
    <path d="M78 196 L242 196 L254 292 Q160 312 66 292Z" fill="#22364f"/>
    <path d="M160 196 L160 300" stroke="#e9b44c" stroke-width="6"/>
    <circle cx="160" cy="232" r="9" fill="#e9b44c"/><circle cx="160" cy="264" r="9" fill="#e9b44c"/>
    <rect x="96" y="216" width="42" height="32" rx="4" fill="#f6ebd4" stroke="#d64541" stroke-width="3" transform="rotate(-10 117 232)"/>
    <rect x="184" y="216" width="42" height="32" rx="4" fill="#f6ebd4" stroke="#d64541" stroke-width="3" transform="rotate(10 205 232)"/>
    <circle cx="124" cy="164" r="14" fill="#fff"/><circle cx="124" cy="164" r="7" fill="#2a2118"/>
    <circle cx="196" cy="164" r="14" fill="#fff"/><circle cx="196" cy="164" r="7" fill="#2a2118"/>
    <path d="M104 140 Q124 128 144 140 M176 140 Q196 128 216 140" fill="none" stroke="#2a2118" stroke-width="7" stroke-linecap="round"/>
    <path d="M84 122 Q160 78 236 122 L236 100 Q160 58 84 100Z" fill="#22364f" stroke="#e9b44c" stroke-width="6"/>
    <rect x="138" y="58" width="44" height="36" fill="#d64541" stroke="${INK}" stroke-width="4"/>
    <path d="M146 76 L160 86 L174 76" fill="none" stroke="${INK}" stroke-width="4"/>
    <path d="M60 220 Q18 196 26 158 M260 220 Q302 196 294 158" fill="none" stroke="#7d9cc4" stroke-width="24" stroke-linecap="round"/>
    <rect x="2" y="122" width="48" height="36" rx="4" fill="#f6ebd4" stroke="${INK}" stroke-width="3" transform="rotate(-16 26 140)"/>
    <rect x="270" y="122" width="48" height="36" rx="4" fill="#f6ebd4" stroke="${INK}" stroke-width="3" transform="rotate(16 294 140)"/>`,
};

export function enemySvg(kind) {
  const viewBox = kind === 'boss' ? '0 0 320 330' : '0 0 190 224';
  return `<svg viewBox="${viewBox}" aria-hidden="true">${ENEMY_ART[kind] || ENEMY_ART.gull}</svg>`;
}

const ICONS = {
  stamp: '<rect x="14" y="8" width="28" height="36" fill="#d64541" stroke="#f6ebd4" stroke-width="3" stroke-dasharray="5 4"/><circle cx="28" cy="26" r="9" fill="#f6ebd4"/>',
  seal: '<circle cx="28" cy="28" r="19" fill="#d64541" stroke="#f6ebd4" stroke-width="3"/><path d="M19 28 L26 35 L38 20" fill="none" stroke="#f6ebd4" stroke-width="5" stroke-linecap="round"/>',
  flame: '<path d="M28 4 Q44 22 40 36 Q37 50 28 50 Q17 50 15 36 Q14 24 22 15 Q22 24 27 27 Q26 14 28 4Z" fill="#ff7a59" stroke="#f6ebd4" stroke-width="3"/><path d="M28 30 Q35 38 31 46 Q24 47 23 39 Q24 33 28 30Z" fill="#e9b44c"/>',
  lantern: '<rect x="16" y="14" width="24" height="32" rx="5" fill="#2a2118" stroke="#e9b44c" stroke-width="4"/><circle cx="28" cy="30" r="9" fill="#ffd98a"/><path d="M21 14 Q28 4 35 14" fill="none" stroke="#e9b44c" stroke-width="4"/>',
  hook: '<path d="M36 6 L36 34 Q36 48 23 48 Q11 48 11 37 Q11 28 20 27" fill="none" stroke="#e9b44c" stroke-width="7" stroke-linecap="round"/><circle cx="36" cy="8" r="5" fill="#f6ebd4"/>',
  shield: '<path d="M28 4 L48 12 L48 28 Q48 44 28 52 Q8 44 8 28 L8 12Z" fill="#7fd1b9" stroke="#f6ebd4" stroke-width="3"/><path d="M28 10 L28 46" stroke="#123f38" stroke-width="4"/>',
  letter: '<rect x="6" y="13" width="44" height="30" rx="4" fill="#f6ebd4" stroke="#d64541" stroke-width="3"/><path d="M7 15 L28 32 L49 15" fill="none" stroke="#d64541" stroke-width="4"/>',
  parcel: '<rect x="9" y="15" width="38" height="32" rx="3" fill="#c98d4b" stroke="#f6ebd4" stroke-width="3"/><path d="M9 26 L47 26 M28 15 L28 47" stroke="#8a5a2b" stroke-width="5"/><rect x="33" y="29" width="11" height="13" fill="#d64541"/>',
  book: '<path d="M28 12 Q18 5 8 8 L8 46 Q18 43 28 49 Q38 43 48 46 L48 8 Q38 5 28 12Z" fill="#1d5a6e" stroke="#f6ebd4" stroke-width="3"/><path d="M28 12 L28 49" stroke="#f6ebd4" stroke-width="3"/>',
  route: '<path d="M10 46 Q10 28 28 28 Q46 28 46 12" fill="none" stroke="#7fd1b9" stroke-width="5" stroke-dasharray="7 6" stroke-linecap="round"/><circle cx="10" cy="46" r="6" fill="#e9b44c"/><path d="M40 4 L50 12 L40 20Z" fill="#ff7a59"/>',
  key: '<circle cx="19" cy="19" r="12" fill="none" stroke="#e9b44c" stroke-width="7"/><path d="M27 27 L48 48 M40 40 L48 34 M34 46 L42 40" stroke="#e9b44c" stroke-width="7" stroke-linecap="round"/>',
  sword: '<path d="M12 44 L40 10 L46 6 L44 16 L20 46Z" fill="#f6ebd4"/><path d="M10 36 L20 46 M8 48 L14 42" stroke="#e9b44c" stroke-width="6" stroke-linecap="round"/>',
  drop: '<path d="M28 4 Q46 28 46 38 Q46 52 28 52 Q10 52 10 38 Q10 28 28 4Z" fill="#5aa7d6" stroke="#f6ebd4" stroke-width="3"/>',
  bell: '<path d="M28 8 Q42 8 42 26 L46 40 L10 40 L14 26 Q14 8 28 8Z" fill="#e9b44c" stroke="#f6ebd4" stroke-width="3"/><circle cx="28" cy="47" r="5" fill="#f6ebd4"/>',
  hourglass: '<path d="M15 5 L41 5 L31 24 L41 51 L15 51 L25 24Z" fill="#a8c3c9" stroke="#f6ebd4" stroke-width="3"/>',
  arrow: '<path d="M28 50 L28 14 M14 26 L28 10 L42 26" fill="none" stroke="#e9b44c" stroke-width="8" stroke-linecap="round"/>',
};

export function cardIconSvg(icon) {
  return `<svg viewBox="0 0 56 56" aria-hidden="true">${ICONS[icon] || ICONS.letter}</svg>`;
}

export function intentIconSvg(kind) {
  const map = {
    attack: 'sword', block: 'shield', blockbraced: 'shield', buff: 'arrow',
    damp: 'drop', call: 'bell', charge: 'hourglass',
  };
  return cardIconSvg(map[kind] || 'sword');
}

const NODE_ICONS = {
  fight: '<path d="M7 21 L21 5 M21 21 L7 5" stroke="#ff7a59" stroke-width="4" stroke-linecap="round"/><circle cx="7" cy="21" r="2.6" fill="#e9b44c"/><circle cx="21" cy="21" r="2.6" fill="#e9b44c"/>',
  elite: '<path d="M14 3 L17 10 L25 11 L19 16 L21 24 L14 20 L7 24 L9 16 L3 11 L11 10Z" fill="#d64541" stroke="#f6ebd4" stroke-width="2"/>',
  rest: '<path d="M20 4 Q8 8 8 15 Q8 23 20 25 Q12 28 7 22 Q2 15 6 8 Q10 2 20 4Z" fill="#7fd1b9"/>',
  shop: '<circle cx="14" cy="14" r="10" fill="#e9b44c" stroke="#f6ebd4" stroke-width="2"/><text x="14" y="19" text-anchor="middle" font-size="13" font-weight="900" fill="#2a2118">S</text>',
  boss: '<rect x="8" y="11" width="12" height="14" rx="2" fill="#ffd98a" stroke="#e9b44c" stroke-width="2"/><path d="M6 11 L14 3 L22 11Z" fill="#d64541"/><path d="M10 25 L8 27 M18 25 L20 27" stroke="#e9b44c" stroke-width="2"/>',
};

export function nodeIconSvg(type) {
  return `<svg viewBox="0 0 28 28" aria-hidden="true">${NODE_ICONS[type] || NODE_ICONS.fight}</svg>`;
}

export function backgroundSvg() {
  // Stairwell arches and hanging letters behind the fight.
  let letters = '';
  const spots = [[120, 70, -8], [300, 44, 6], [520, 84, -5], [760, 40, 9], [980, 76, -7]];
  for (const [x, y, r] of spots) {
    letters += `<g transform="rotate(${r} ${x} ${y})"><line x1="${x}" y1="0" x2="${x}" y2="${y}" stroke="#35586a" stroke-width="2"/>` +
      `<rect x="${x - 24}" y="${y}" width="48" height="33" rx="3" fill="#f6ebd4" opacity=".92"/>` +
      `<path d="M${x - 24} ${y + 2} L${x} ${y + 19} L${x + 24} ${y + 2}" fill="none" stroke="#d64541" stroke-width="3"/>` +
      `<rect x="${x + 9}" y="${y + 17}" width="11" height="13" fill="#d64541"/></g>`;
  }
  let arches = '';
  for (let i = 0; i < 4; i++) {
    const x = 60 + i * 270;
    arches += `<path d="M${x} 414 L${x} 190 Q${x + 110} 96 ${x + 220} 190 L${x + 220} 414" fill="none" stroke="#1e4a58" stroke-width="16" opacity=".65"/>`;
  }
  return `<svg class="bg-art" viewBox="0 0 1104 414" preserveAspectRatio="none" aria-hidden="true">` +
    `<rect width="1104" height="414" fill="#0e2a33"/>${arches}${letters}` +
    `<circle cx="1010" cy="58" r="30" fill="#f6ebd4" opacity=".9"/><circle cx="998" cy="50" r="26" fill="#0e2a33"/></svg>`;
}

export function lighthouseSvg(w, h) {
  return `<svg width="${w}" height="${h}" viewBox="0 0 100 600" aria-hidden="true">
    <path d="M34 600 L44 120 L56 120 L66 600Z" fill="#f6ebd4"/>
    <path d="M40 470 L62 470 L64 540 L38 540Z M42 320 L60 320 L61 390 L41 390Z M44 180 L58 180 L59 240 L43 240Z" fill="#d64541"/>
    <rect x="36" y="86" width="28" height="36" fill="#ffd98a" stroke="#e9b44c" stroke-width="4"/>
    <path d="M30 86 L50 58 L70 86Z" fill="#d64541"/>
    <path d="M64 100 L100 78 L100 126Z" fill="#ffd98a" opacity=".45"/>
  </svg>`;
}
