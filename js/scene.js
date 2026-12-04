// ============ Q版多層景深場景：背景分層、視差、粒子、鏡頭 ============
const OL = '#3B2340';
const ol = (w = 3) => `stroke="${OL}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
const svgL = (body, vb = '0 0 400 200') => `<svg viewBox="${vb}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

// ---------- 背景小元件 ----------
const BG = {
  tree(x, y, s = 1, c = '#5CC14A', d = '#3E9A3A') {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-5" y="-8" width="10" height="26" rx="3" fill="#A86E45" ${ol(2.5)}/>
      <circle cx="0" cy="-26" r="22" fill="${c}" ${ol(2.5)}/><circle cx="-14" cy="-14" r="14" fill="${c}" ${ol(2.5)}/><circle cx="14" cy="-14" r="14" fill="${c}" ${ol(2.5)}/>
      <path d="M-14 -2 Q0 6 14 -2 Q22 -10 20 -20 Q8 -6 -14 -2Z" fill="${d}" opacity=".55"/><circle cx="-8" cy="-34" r="6" fill="#fff" opacity=".35"/></g>`;
  },
  pine(x, y, s = 1, c = '#3FA86A') {
    return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-4" y="-4" width="8" height="14" fill="#A86E45" ${ol(2.5)}/><path d="M0 -50 L22 -16 L10 -16 L26 4 L-26 4 L-10 -16 L-22 -16Z" fill="${c}" ${ol(2.5)}/><path d="M0 -50 L22 -16 L10 -16 L26 4 L4 4Z" fill="#000" opacity=".15"/></g>`;
  },
  cloud(w = 120, c = '#fff') {
    return `<svg viewBox="0 0 120 60" style="width:${w}px"><path d="M14 50 Q0 50 4 38 Q2 26 18 26 Q20 8 42 12 Q52 0 70 8 Q90 2 96 20 Q116 20 114 36 Q118 50 102 50Z" fill="${c}" ${ol(2.5)}/><path d="M14 50 Q30 42 50 48 Q70 40 102 50Z" fill="#C9E2FF" opacity=".8"/><ellipse cx="40" cy="22" rx="10" ry="5" fill="#fff"/></svg>`;
  },
  flowers(x, y, s = 1, cols = ['#FF6B8A', '#FFD43B', '#B197FC']) {
    let r = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 6 Q-20 -10 -8 -8 Q-4 -22 8 -12 Q20 -16 22 6Z" fill="#5CC14A" ${ol(2.5)}/>`;
    [[-12, -14], [2, -22], [14, -12]].forEach(([fx, fy], i) => { r += `<g transform="translate(${fx} ${fy})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="4" ry="5.5" fill="${cols[i % cols.length]}" transform="rotate(${a})" ${ol(1.6)}/>`).join('')}<circle r="3" fill="#FFF3B0" ${ol(1.4)}/></g>`; });
    return r + '</g>';
  },
};

// ---------- 主題設定 ----------
const THEMES = {
  forest: {
    hz: 40, sun: true, clouds: true, cliff: true,
    far: () => svgL(`<path d="M0 200 L0 118 Q40 62 82 108 Q122 36 170 100 Q214 54 256 98 Q300 28 350 92 Q380 66 400 86 L400 200Z" fill="#AFC9F2" ${ol(2)}/><path d="M110 52 L122 36 L134 52 Q122 46 110 52Z M288 44 L300 28 L312 44 Q300 38 288 44Z" fill="#fff"/><path d="M0 200 L0 150 Q60 118 124 146 Q190 112 262 142 Q330 116 400 136 L400 200Z" fill="#BEE6B8" ${ol(2)}/>`),
    mid: () => svgL(`<path d="M0 200 L0 160 Q70 132 140 158 Q220 126 300 156 Q360 140 400 152 L400 200Z" fill="#86D162" ${ol(2.5)}/>` + [[24, 168, .9], [96, 156, .7], [176, 150, 1], [238, 160, .75], [318, 158, .95], [384, 162, .8]].map(([x, y, s], i) => i % 2 ? BG.pine(x, y, s) : BG.tree(x, y, s)).join('')),
    pfx: ['🍃', '🍃', '🦋', '🌼'], pmode: 'fall',
    deco: [['mush', 6, .36, 13], ['flowers', 94, .3, 16], ['flowers', 4, .78, 18], ['mush', 96, .58, 13], ['tree', 2, -.04, 30], ['tree', 98, -.03, 26]],
    fg: 'leaves',
  },
  castle: {
    hz: 40, sun: false, clouds: true, cliff: true,
    far: () => svgL(`<path d="M0 200 L0 150 Q100 120 200 145 Q300 120 400 150 L400 200Z" fill="#C9B8F2" ${ol(2)}/>` +
      `<g fill="#D9C9FF" ${ol(2.5)}><rect x="130" y="92" width="140" height="70"/><rect x="118" y="60" width="34" height="102"/><rect x="248" y="60" width="34" height="102"/><rect x="183" y="40" width="34" height="122"/></g>` +
      `<g fill="#FF8FB8" ${ol(2.5)}><path d="M113 62 L135 24 L157 62Z"/><path d="M243 62 L265 24 L287 62Z"/><path d="M178 42 L200 0 L222 42Z"/></g>` +
      `<g fill="#FFE066" ${ol(1.5)}><rect x="129" y="80" width="12" height="16" rx="6"/><rect x="259" y="80" width="12" height="16" rx="6"/><rect x="194" y="60" width="12" height="16" rx="6"/><path d="M186 162 L186 128 Q200 112 214 128 L214 162Z" fill="#8A6AD0"/></g>` +
      `<path d="M200 0 L200 -14 L216 -8 L200 -2" fill="#FF5C8A" ${ol(1.5)}/>`),
    mid: () => svgL(`<path d="M0 200 L0 166 Q20 150 40 166 Q60 150 80 166 Q100 150 120 166 Q140 150 160 166 Q180 150 200 166 Q220 150 240 166 Q260 150 280 166 Q300 150 320 166 Q340 150 360 166 Q380 150 400 166 L400 200Z" fill="#7BC96F" ${ol(2.5)}/>` + [40, 360].map(x => `<rect x="${x - 2}" y="108" width="4" height="58" fill="#8A6A55" ${ol(1.5)}/><path d="M${x + 2} 110 L${x + 30} 118 L${x + 2} 128Z" fill="#FF7EB3" ${ol(2)}/>`).join('')),
    pfx: ['✨', '⭐', '✨'], pmode: 'float',
    deco: [['tower', 4, .1, 22], ['tower', 96, .1, 22], ['flowers', 6, .85, 16], ['flowers', 94, .9, 16]],
    fg: 'purple',
  },
  garden: {
    hz: 40, sun: true, clouds: true, cliff: true,
    far: () => svgL(`<g fill="none" stroke-width="12">${['#FF6B6B', '#FFA94D', '#FFE066', '#69DB7C', '#4DABF7', '#B197FC'].map((c, i) => `<path d="M60 200 A140 140 0 0 1 340 200" stroke="${c}" transform="translate(${i * 12} ${i * 12}) scale(${1 - i * .06})" />`).join('')}</g><path d="M0 200 L0 150 Q80 120 160 148 Q250 116 330 146 Q370 132 400 140 L400 200Z" fill="#C6EFAA" ${ol(2)}/>`),
    mid: () => svgL(`<path d="M0 200 L0 160 Q100 138 200 160 Q300 138 400 160 L400 200Z" fill="#8ED86A" ${ol(2.5)}/>` + range(0, 9).map(i => BG.flowers(20 + i * 45, 164 - (i % 2) * 6, .9, [['#FF6B8A', '#FFD43B', '#4DABF7'], ['#B197FC', '#FF922B', '#FF6B8A']][i % 2])).join('')),
    pfx: ['🌸', '🌸', '🦋', '💮'], pmode: 'fall',
    deco: [['flowers', 4, .3, 18], ['flowers', 96, .28, 18], ['sunflower', 7, .62, 14], ['sunflower', 94, .66, 14], ['flowers', 50, -.05, 14]],
    fg: 'flowers',
  },
  bathroom: {
    hz: 40, indoor: true,
    far: () => svgL(`<rect width="400" height="200" fill="#DDF2FF"/><g stroke="#BFE2F7" stroke-width="2">${range(1, 19).map(i => `<line x1="${i * 22}" y1="0" x2="${i * 22}" y2="200"/>`).join('')}${range(1, 9).map(i => `<line x1="0" y1="${i * 22}" x2="400" y2="${i * 22}"/>`).join('')}</g>
      <rect x="150" y="40" width="100" height="74" rx="10" fill="#BDE8FF" ${ol(3)}/><path d="M160 104 L186 50 L196 50 L170 104Z" fill="#fff" opacity=".6"/><rect x="190" y="114" width="20" height="10" fill="#C9D6E3" ${ol(2)}/>
      <rect x="0" y="170" width="400" height="30" fill="#A8D8F0" ${ol(2.5)}/>`),
    mid: () => svgL(`<g transform="translate(118 0)"><path d="M-30 150 L80 150 Q78 196 60 196 L-12 196 Q-30 196 -30 150Z" fill="#fff" ${ol(3)}/><rect x="-36" y="142" width="122" height="12" rx="6" fill="#F4F8FC" ${ol(3)}/><circle cx="0" cy="134" r="10" fill="#E6F6FF" ${ol(2)}/><circle cx="18" cy="128" r="13" fill="#E6F6FF" ${ol(2)}/><circle cx="40" cy="134" r="9" fill="#E6F6FF" ${ol(2)}/></g>
      <g transform="translate(292 0)"><rect x="-28" y="150" width="56" height="46" rx="4" fill="#fff" ${ol(3)}/><rect x="-36" y="140" width="72" height="14" rx="6" fill="#F4F8FC" ${ol(3)}/><path d="M0 140 L0 126 L12 126" fill="none" ${ol(4)}/></g>`),
    pfx: ['🫧', '🫧', '🫧'], pmode: 'rise',
    deco: [['duck', 93, .9, 11], ['plant', 4, .12, 16]],
    fg: 'towel',
  },
  nursery: {
    hz: 40, indoor: true,
    far: () => svgL(`<rect width="400" height="200" fill="#FFE3EE"/><g fill="#FFC9DC">${range(0, 40).map(i => `<circle cx="${(i * 53) % 400 + 10}" cy="${(i * 37) % 170 + 10}" r="4"/>`).join('')}</g>
      <g transform="translate(36 0)"><rect x="60" y="36" width="90" height="80" rx="8" fill="#BDE8FF" ${ol(3)}/><path d="M105 36 L105 116 M60 76 L150 76" ${ol(3)}/><path d="M48 30 Q70 70 60 124 L48 124Z M162 30 Q140 70 150 124 L162 124Z" fill="#FF9EC4" ${ol(2.5)}/></g>
      <g transform="translate(-30 0)"><rect x="250" y="70" width="110" height="10" fill="#C98B5A" ${ol(2.5)}/><text x="262" y="66" font-size="22">🧸</text><text x="296" y="66" font-size="20">📚</text><text x="328" y="66" font-size="20">🪀</text></g>
      <rect x="0" y="176" width="400" height="24" fill="#F7C9D9" ${ol(2.5)}/>`),
    mid: () => svgL(`<g transform="translate(282 0)"><rect x="-40" y="128" width="80" height="68" rx="6" fill="#FFE8A8" ${ol(3)}/>${range(0, 4).map(i => `<line x1="${-30 + i * 20}" y1="134" x2="${-30 + i * 20}" y2="190" ${ol(2.5)}/>`).join('')}<rect x="-44" y="122" width="88" height="10" rx="4" fill="#F5C96B" ${ol(2.5)}/></g>`),
    pfx: ['💗', '⭐', '💗'], pmode: 'float',
    deco: [['blocks', 6, .92, 13], ['ball', 94, .2, 9]],
    fg: 'none',
  },
  night: {
    hz: 40, indoor: true,
    far: () => svgL(`<rect width="400" height="200" fill="#34407E"/><g fill="#3D4A8E">${range(0, 30).map(i => `<path d="M${(i * 61) % 400} ${(i * 29) % 160 + 10} l3 6 6 1 -5 4 1 6 -5 -3 -5 3 1 -6 -5 -4 6 -1Z"/>`).join('')}</g>
      <rect x="140" y="26" width="120" height="100" rx="10" fill="#1A2350" ${ol(3)}/><circle cx="226" cy="56" r="18" fill="#FFF3B0" ${ol(2)}/><circle cx="234" cy="50" r="16" fill="#1A2350"/>${[[160, 50], [180, 90], [210, 104], [244, 96], [170, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('')}<path d="M200 26 L200 126 M140 76 L260 76" ${ol(3)}/>
      <path d="M126 20 Q150 70 136 132 L120 132Z M274 20 Q250 70 264 132 L280 132Z" fill="#6A5AC8" ${ol(2.5)}/>
      <rect x="0" y="176" width="400" height="24" fill="#2A3366" ${ol(2.5)}/>`),
    mid: () => svgL(`<g transform="translate(282 0)"><ellipse cx="0" cy="128" rx="34" ry="40" fill="#FFE9A0" opacity=".25"/><path d="M-16 118 L16 118 L24 140 L-24 140Z" fill="#FFD97A" ${ol(2.5)}/><rect x="-3" y="140" width="6" height="40" fill="#C98B5A" ${ol(2)}/><rect x="-18" y="180" width="36" height="16" rx="4" fill="#C98B5A" ${ol(2.5)}/></g>`),
    pfx: ['glow', 'glow', 'glow'], pmode: 'float',
    deco: [], fg: 'none',
  },
  map: {
    hz: 22, sun: true, clouds: true, cliff: false,
    far: () => svgL(`<path d="M0 200 L0 120 Q50 50 100 110 Q150 40 200 104 Q250 44 300 100 Q350 52 400 96 L400 200Z" fill="#AFC9F2" ${ol(2)}/><path d="M0 200 L0 160 Q100 126 200 156 Q300 126 400 152 L400 200Z" fill="#BEE6B8" ${ol(2)}/>`),
    mid: () => svgL(`<path d="M0 200 L0 176 Q100 160 200 174 Q300 158 400 172 L400 200Z" fill="#86D162" ${ol(2.5)}/>` + [[30, 178, .7], [120, 172, .55], [260, 172, .6], [370, 176, .75]].map(([x, y, s], i) => i % 2 ? BG.pine(x, y, s) : BG.tree(x, y, s)).join('')),
    pfx: ['🍃', '🦋'], pmode: 'fall',
    deco: [], fg: 'leaves',
  },
};
// 海底（鯊鯊的注音關）
THEMES.ocean = {
  hz: 40, ocean: true,
  far: () => svgL(`<g opacity=".35" fill="#fff">${[40, 120, 200, 280, 360].map((x, i) => `<path d="M${x} 0 L${x + 30} 0 L${x - 30 + i * 6} 200 L${x - 70 + i * 6} 200Z"/>`).join('')}</g><path d="M0 200 L0 150 Q50 120 100 146 Q160 110 220 144 Q290 116 340 140 Q370 128 400 138 L400 200Z" fill="#3E8FC0" ${ol(2)}/>`),
  mid: () => svgL(`<path d="M0 200 L0 168 Q80 150 160 166 Q250 146 330 164 Q370 156 400 162 L400 200Z" fill="#E9D7A6" ${ol(2.5)}/>` +
    [[30, 3], [70, 2], [130, 3], [270, 2], [330, 3], [372, 2]].map(([x, n]) => range(0, n - 1).map(k => `<path d="M${x + k * 8} 172 Q${x + k * 8 - 10} 150 ${x + k * 8} 130 Q${x + k * 8 + 10} 112 ${x + k * 8} ${92 + k * 6}" stroke="#3FAE6A" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')).join('') +
    `<g ${ol(2.5)}><path d="M190 172 Q186 140 176 126 M190 172 Q194 136 206 120 M190 172 Q200 150 214 146" stroke="#FF7E8A" stroke-width="9" fill="none"/></g>`),
  pfx: ['🫧', '🫧', '🐟', '🐠', '🫧'], pmode: 'rise',
  deco: [['starfish', 6, .8, 11], ['coral', 95, .35, 16], ['chest', 94, .86, 16], ['seaweed', 4, .25, 12], ['shellD', 50, -.04, 8]],
  fg: 'seaweed',
};
// 西瓜田（喜瓜瓜的形狀積木關）
THEMES.farm = {
  hz: 40, sun: true, clouds: true, cliff: true,
  far: () => svgL(`<path d="M0 200 L0 124 Q60 80 120 116 Q190 70 260 112 Q330 78 400 108 L400 200Z" fill="#B8E0A0" ${ol(2)}/><g fill="#F7D774" ${ol(2)}><rect x="250" y="70" width="60" height="44"/><path d="M244 72 L280 44 L316 72Z" fill="#E8604C"/><rect x="272" y="88" width="16" height="26" fill="#A86E45"/></g>`),
  mid: () => svgL(`<path d="M0 200 L0 160 Q100 140 200 158 Q300 138 400 156 L400 200Z" fill="#7FCB58" ${ol(2.5)}/>` +
    range(0, 15).map(i => `<rect x="${i * 27 + 4}" y="134" width="7" height="34" rx="2" fill="#F2D3A0" ${ol(1.6)}/>`).join('') + `<rect x="0" y="142" width="400" height="6" fill="#F2D3A0" ${ol(1.6)}/>` +
    [[60, 176], [150, 172], [250, 176], [340, 172]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="20" ry="14" fill="#3FBF4A" ${ol(2)}/><path d="M${x - 12} ${y - 8} Q${x - 4} ${y} ${x - 12} ${y + 8} M${x + 2} ${y - 12} Q${x + 10} ${y} ${x + 2} ${y + 12}" stroke="#1F8A2F" stroke-width="4" fill="none"/>`).join('')),
  pfx: ['🦋', '🌼', '🍃'], pmode: 'fall',
  deco: [['melon', 5, .8, 15], ['melonHalf', 95, .78, 14], ['flowers', 6, .3, 14], ['melon', 94, .28, 12]],
  fg: 'leaves',
};
// 診所（鵝鵝的看醫生關）
THEMES.clinic = {
  hz: 40, indoor: true,
  far: () => svgL(`<rect width="400" height="200" fill="#DFF5EE"/><rect x="0" y="0" width="400" height="20" fill="#C6EBDF"/>
    <g transform="translate(110 30)"><rect width="56" height="76" rx="4" fill="#fff" ${ol(2.5)}/>${[['E', 22, 20], ['E E', 14, 36], ['E E E', 11, 50], ['E E E E', 8, 62]].map(([t, s, y]) => `<text x="28" y="${y}" font-size="${s}" text-anchor="middle" font-weight="900" fill="#3B2340">${t}</text>`).join('')}</g>
    <g transform="translate(200 40)"><circle r="22" fill="#fff" ${ol(2.5)}/><path d="M-6 -14 h12 v8 h8 v12 h-8 v8 h-12 v-8 h-8 v-12 h8Z" fill="#FF6B7A"/></g>
    <g transform="translate(250 30)"><rect width="70" height="56" rx="8" fill="#BDE8FF" ${ol(3)}/><path d="M35 0 L35 56 M0 28 L70 28" ${ol(3)}/></g>
    <rect x="0" y="176" width="400" height="24" fill="#B4E2D2" ${ol(2.5)}/>`),
  mid: () => svgL(`<g transform="translate(120 0)"><rect x="-50" y="140" width="100" height="18" rx="6" fill="#fff" ${ol(3)}/><rect x="-46" y="156" width="8" height="40" fill="#C9D6E3" ${ol(2)}/><rect x="38" y="156" width="8" height="40" fill="#C9D6E3" ${ol(2)}/><ellipse cx="-34" cy="134" rx="18" ry="9" fill="#BDE8FF" ${ol(2.5)}/></g>
    <g transform="translate(290 0)"><rect x="-26" y="120" width="52" height="76" rx="4" fill="#F4F8FC" ${ol(3)}/><path d="M-26 158 L26 158" ${ol(2.5)}/><circle cx="16" cy="140" r="3" fill="#3B2340"/><circle cx="16" cy="178" r="3" fill="#3B2340"/><text x="0" y="116" font-size="18" text-anchor="middle">🧴</text></g>`),
  pfx: ['✨', '💚'], pmode: 'float',
  deco: [['plant', 5, .1, 15]],
  fg: 'none',
};
THEMES[''] = THEMES.forest;
THEMES.mapstage = THEMES.map;

// ---------- 地上的裝飾物（會跟著景深縮放） ----------
const DECO = {
  starfish: () => `<svg viewBox="0 0 60 60">${Art.star(30, 32, 26, '#FF9E5E', OL)}<circle cx="24" cy="30" r="2.5" fill="${OL}"/><circle cx="36" cy="30" r="2.5" fill="${OL}"/><path d="M26 38 Q30 42 34 38" stroke="${OL}" stroke-width="2" fill="none"/></svg>`,
  coral: () => `<svg viewBox="0 0 80 100"><path d="M40 98 L40 60 M40 70 Q20 60 18 36 M40 62 Q60 52 62 26 M40 60 L40 20 M18 36 Q10 28 12 18 M62 26 Q70 18 66 8" stroke="${OL}" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M40 98 L40 60 M40 70 Q20 60 18 36 M40 62 Q60 52 62 26 M40 60 L40 20 M18 36 Q10 28 12 18 M62 26 Q70 18 66 8" stroke="#FF7E9A" stroke-width="8" fill="none" stroke-linecap="round"/></svg>`,
  chest: () => `<svg viewBox="0 0 90 70"><rect x="6" y="30" width="78" height="36" rx="4" fill="#B97A4E" ${ol(3)}/><path d="M6 32 Q6 6 45 6 Q84 6 84 32Z" fill="#C98B5A" ${ol(3)}/><rect x="38" y="26" width="14" height="16" rx="3" fill="#FFD43B" ${ol(2)}/><circle cx="20" cy="20" r="5" fill="#FFE066"/><text x="60" y="26" font-size="14">💎</text></svg>`,
  seaweed: () => `<svg viewBox="0 0 40 100"><path d="M20 100 Q6 80 20 60 Q34 40 20 20 Q12 10 18 0" stroke="${OL}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M20 100 Q6 80 20 60 Q34 40 20 20 Q12 10 18 0" stroke="#3FAE6A" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`,
  shellD: () => `<svg viewBox="0 0 60 50"><path d="M30 46 L4 20 Q30 -6 56 20Z" fill="#FFC9DC" ${ol(3)}/><path d="M30 46 L16 12 M30 46 L30 6 M30 46 L44 12" ${ol(2)}/></svg>`,
  melon: () => `<svg viewBox="0 0 80 64"><ellipse cx="40" cy="34" rx="36" ry="27" fill="#3FBF4A" ${ol(3)}/><path d="M18 16 Q28 34 18 54 M40 8 Q50 34 40 60 M62 16 Q52 34 62 54" stroke="#1F8A2F" stroke-width="6" fill="none"/><path d="M40 8 Q44 0 50 2" stroke="#6B4A2A" stroke-width="3" fill="none"/></svg>`,
  melonHalf: () => `<svg viewBox="0 0 80 50"><path d="M4 8 L76 8 Q74 48 40 48 Q6 48 4 8Z" fill="#3FBF4A" ${ol(3)}/><path d="M10 8 L70 8 Q68 40 40 40 Q12 40 10 8Z" fill="#FFF4D6"/><path d="M14 8 L66 8 Q64 36 40 36 Q16 36 14 8Z" fill="#F0525A"/>${[[28, 18], [40, 26], [52, 18], [34, 14], [46, 14]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2" ry="3" fill="${OL}"/>`).join('')}</svg>`,
  mush: () => `<svg viewBox="0 0 100 100"><rect x="38" y="52" width="24" height="40" rx="10" fill="#FFF3E0" ${ol(3)}/><path d="M8 58 Q8 12 50 10 Q92 12 92 58 Q50 70 8 58Z" fill="#FF5C6A" ${ol(3)}/><circle cx="32" cy="34" r="7" fill="#fff"/><circle cx="62" cy="26" r="9" fill="#fff"/><circle cx="76" cy="46" r="5" fill="#fff"/><path d="M14 52 Q50 64 86 52 Q80 60 50 62 Q20 60 14 52Z" fill="#C92A3A" opacity=".5"/><circle cx="44" cy="74" r="2.5" fill="${OL}"/><circle cx="56" cy="74" r="2.5" fill="${OL}"/></svg>`,
  flowers: () => `<svg viewBox="-30 -36 60 46">${BG.flowers(0, 0, 1)}</svg>`,
  sunflower: () => `<svg viewBox="0 0 60 120"><path d="M30 50 L30 118" ${ol(4)}/><path d="M30 50 L30 118" stroke="#5CC14A" stroke-width="5"/><path d="M30 86 Q14 70 6 82 Q18 94 30 90Z" fill="#5CC14A" ${ol(2.5)}/>${range(0, 11).map(i => `<ellipse cx="30" cy="16" rx="6" ry="13" fill="#FFD43B" transform="rotate(${i * 30} 30 30)" ${ol(2)}/>`).join('')}<circle cx="30" cy="30" r="11" fill="#A0602F" ${ol(2.5)}/></svg>`,
  tree: () => `<svg viewBox="-50 -70 100 92">${BG.tree(0, 0, 1.6)}</svg>`,
  tower: () => `<svg viewBox="0 0 60 130"><rect x="10" y="40" width="40" height="88" fill="#E6DAFF" ${ol(3)}/><path d="M4 44 L30 2 L56 44Z" fill="#FF8FB8" ${ol(3)}/><rect x="24" y="60" width="12" height="18" rx="6" fill="#FFE066" ${ol(2)}/><rect x="10" y="40" width="40" height="88" fill="#000" opacity=".06"/><path d="M30 2 L30 -12 L44 -6 L30 0" fill="#FF5C8A" ${ol(1.5)}/></svg>`,
  duck: () => `<svg viewBox="0 0 80 70"><ellipse cx="40" cy="48" rx="30" ry="18" fill="#FFD43B" ${ol(3)}/><circle cx="54" cy="24" r="15" fill="#FFD43B" ${ol(3)}/><path d="M66 24 L80 28 L66 32Z" fill="#FF922B" ${ol(2)}/><circle cx="58" cy="20" r="3" fill="${OL}"/><path d="M24 44 Q36 52 46 42" fill="none" ${ol(2.5)}/></svg>`,
  plant: () => `<svg viewBox="0 0 70 100"><path d="M35 60 Q10 40 14 14 Q30 30 35 60 Q40 26 58 10 Q62 40 35 60Z" fill="#5CC14A" ${ol(3)}/><path d="M14 58 L56 58 L50 96 L20 96Z" fill="#FF9E7A" ${ol(3)}/></svg>`,
  blocks: () => `<svg viewBox="0 0 80 80"><rect x="4" y="40" width="34" height="34" rx="4" fill="#4DABF7" ${ol(3)}/><text x="21" y="66" font-size="22" text-anchor="middle" font-weight="900" fill="#fff">A</text><rect x="42" y="40" width="34" height="34" rx="4" fill="#FF6B6B" ${ol(3)}/><text x="59" y="66" font-size="22" text-anchor="middle" font-weight="900" fill="#fff">B</text><rect x="23" y="4" width="34" height="34" rx="4" fill="#FFD43B" ${ol(3)}/><text x="40" y="30" font-size="22" text-anchor="middle" font-weight="900" fill="#fff">C</text></svg>`,
  ball: () => `<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="26" fill="#FF6B8A" ${ol(3)}/><path d="M6 26 Q30 40 54 26" stroke="#fff" stroke-width="6" fill="none"/><path d="M14 12 Q30 22 46 12" stroke="#FFE066" stroke-width="6" fill="none"/></svg>`,
};

// 前景（模糊的大葉子/花，製造景深）
const FG = {
  leaves: `<svg viewBox="0 0 200 160" class="fgl"><path d="M0 160 Q10 60 90 40 Q70 110 0 160Z" fill="#3E9A3A"/><path d="M0 160 Q60 80 150 90 Q90 150 0 160Z" fill="#5CC14A"/><path d="M20 160 Q40 120 110 120" stroke="#2E7A2E" stroke-width="4" fill="none"/></svg><svg viewBox="0 0 200 160" class="fgr"><path d="M200 160 Q190 60 110 40 Q130 110 200 160Z" fill="#3E9A3A"/><path d="M200 160 Q140 80 50 96 Q110 150 200 160Z" fill="#5CC14A"/></svg>`,
  flowers: `<svg viewBox="-40 -60 80 70" class="fgl">${BG.flowers(0, 0, 2, ['#FF6B8A', '#FFD43B', '#FF922B'])}</svg><svg viewBox="-40 -60 80 70" class="fgr">${BG.flowers(0, 0, 2, ['#B197FC', '#FF6B8A', '#4DABF7'])}</svg>`,
  purple: `<svg viewBox="-40 -60 80 70" class="fgl">${BG.flowers(0, 0, 2, ['#B197FC', '#E599F7', '#9775FA'])}</svg><svg viewBox="-40 -60 80 70" class="fgr">${BG.flowers(0, 0, 2, ['#E599F7', '#B197FC', '#FF8FB8'])}</svg>`,
  towel: `<svg viewBox="0 0 200 160" class="fgr"><path d="M120 0 L200 0 L200 160 L130 160 Q110 80 120 0Z" fill="#FF9EC4"/><path d="M130 0 L130 160" stroke="#fff" stroke-width="8" opacity=".6"/></svg>`,
  seaweed: `<svg viewBox="0 0 200 160" class="fgl"><path d="M30 160 Q10 110 40 70 Q60 40 40 0" stroke="#2E8A55" stroke-width="22" fill="none" stroke-linecap="round"/><path d="M80 160 Q100 120 80 90" stroke="#3FAE6A" stroke-width="18" fill="none" stroke-linecap="round"/></svg><svg viewBox="0 0 200 160" class="fgr"><path d="M170 160 Q190 100 160 60 Q140 30 165 0" stroke="#2E8A55" stroke-width="22" fill="none" stroke-linecap="round"/></svg>`,
  none: '',
};

// ---------- 建立舞台 ----------
function makeStage(theme) {
  const T = THEMES[theme] || THEMES.forest;
  const s = document.createElement('div');
  s.className = 'stage ' + (theme || 'forest') + (T.indoor ? ' indoor' : '');
  s.style.setProperty('--hz', T.hz + '%');
  s.innerHTML = `<div class="cam"><div class="layer sky" data-p="0"></div><div class="layer far" data-p="0.12">${T.far()}</div><div class="layer mid" data-p="0.3">${T.mid()}</div><div class="haze"></div><div class="layer floor" data-p="0.55"><div class="ground"></div>${T.cliff ? '<div class="cliff"></div>' : ''}<div class="world"></div></div><div class="layer pfx" data-p="0.8"></div><div class="layer fg" data-p="1.4">${FG[T.fg || 'none']}</div></div><div class="hud"></div>`;
  const sky = s.querySelector('.sky');
  if (T.sun) sky.insertAdjacentHTML('beforeend', `<div class="sun"></div>`);
  if (T.clouds) [[8, 150, 70], [18, 100, 95], [4, 80, 120]].forEach(([top, w, dur], i) => {
    const c = document.createElement('div'); c.className = 'skycloud'; c.innerHTML = BG.cloud(w);
    c.style.top = top + '%'; c.style.animationDuration = dur + 's'; c.style.animationDelay = (-dur * (i * .37 + .1)) + 's';
    sky.appendChild(c);
  });
  // 粒子（大小不同＝遠近不同）
  const pf = s.querySelector('.pfx');
  for (let i = 0; i < (T === THEMES.map ? 4 : 7); i++) {
    const p = document.createElement('div');
    const ch = pick(T.pfx), size = 2.8 + Math.random() * 5.2;
    p.className = 'pt ' + T.pmode + (ch === 'glow' ? ' glow' : '');
    if (ch !== 'glow') p.textContent = ch;
    p.style.left = (Math.random() * 100) + '%'; p.style.fontSize = size + 'cqw';
    if (T.pmode !== 'fall' && T.pmode !== 'rise') p.style.top = (8 + Math.random() * 80) + '%';
    if (size > 7.5) p.style.filter = 'blur(2px)'; else if (size < 4) p.style.filter = 'blur(.6px)';
    p.style.setProperty('--dx', (Math.random() * 30 - 15) + 'cqw');
    const dur = T.pmode === 'float' ? 3 + Math.random() * 4 : 9 + Math.random() * 9;
    p.style.animationDuration = dur + 's'; p.style.animationDelay = (-Math.random() * dur) + 's';
    pf.appendChild(p);
  }
  // 地上裝飾
  setTimeout(() => (T.deco || []).forEach(([k, x, d, w]) => {
    const a = actor(s, DECO[k](), x, d, w, { cls: 'deco' + (d < .12 ? ' far' : '') });
    if (d < .12) a.style.zIndex = 5;
  }), 0);
  return s;
}

// ---------- 視差（手機傾斜 / 滑鼠 / 自動輕輕晃） ----------
const Parallax = {
  x: 0, y: 0, tx: 0, ty: 0, src: 'auto',
  init() {
    addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; this.src = 'ptr'; this.tx = (e.clientX / innerWidth - .5) * 2; this.ty = (e.clientY / innerHeight - .5) * 2; });
    addEventListener('deviceorientation', e => { if (e.gamma == null) return; this.src = 'tilt'; this.tx = Math.max(-1, Math.min(1, e.gamma / 22)); this.ty = Math.max(-1, Math.min(1, (e.beta - 40) / 25)); });
    const tick = t => {
      if (this.src === 'auto') { this.tx = Math.sin(t / 2600) * .7; this.ty = Math.sin(t / 3700) * .35; }
      this.x += (this.tx - this.x) * .06; this.y += (this.ty - this.y) * .06;
      const st = document.querySelector('#app > .stage');
      if (st) st.querySelectorAll('.layer[data-p]').forEach(l => { const p = +l.dataset.p; if (p) l.style.transform = `translate3d(${(-this.x * p * 16).toFixed(1)}px,${(-this.y * p * 7).toFixed(1)}px,0)`; });
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  },
  ask() { try { if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) DeviceOrientationEvent.requestPermission().catch(() => { }); } catch (e) { } },
};

// ---------- 鏡頭 ----------
function camIntro(st) { st.classList.add('intro'); setTimeout(() => st.classList.remove('intro'), 1700); }
function setFocus(st, on) { st.classList.toggle('focus', !!on); }
function banner(st, num, name) {
  const b = document.createElement('div');
  b.className = 'banner';
  b.innerHTML = `<span class="bn">${num}</span><span>${name}</span>`;
  st.querySelector('.hud').appendChild(b);
  setTimeout(() => b.classList.add('out'), 1900);
  setTimeout(() => b.remove(), 2400);
}
