// ============ 角色與道具的卡通圖案（向量 SVG） ============
const Art = (() => {
  let n = 0;
  const uid = p => p + '_' + (++n);
  const SKIN = '#FFE3CF', SKIN_D = '#EFC2A2', HAIR = '#2A1F22';
  // 2.5D 立體光影濾鏡：讓每個部位像軟軟的黏土公仔
  const P = 'filter="url(#puff)"', P2 = 'filter="url(#puffs)"';
  function globalDefs() {
    // Q版卡通渲染（cel shading）：硬邊陰影 + 亮點 + 深色外框
    const f = (id, sd, sc, ol) => `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
      <feGaussianBlur in="SourceAlpha" stdDeviation="${sd}" result="b"/>
      <feDiffuseLighting in="b" surfaceScale="${sc}" diffuseConstant="1.15" lighting-color="#fff" result="d"><feDistantLight azimuth="225" elevation="42"/></feDiffuseLighting>
      <feComponentTransfer in="d" result="dq"><feFuncR type="discrete" tableValues=".80 .80 1 1 1"/><feFuncG type="discrete" tableValues=".70 .70 1 1 1"/><feFuncB type="discrete" tableValues=".86 .86 1 1 1"/></feComponentTransfer>
      <feComposite in="SourceGraphic" in2="dq" operator="arithmetic" k1="1" result="lit"/>
      <feSpecularLighting in="b" surfaceScale="${sc}" specularConstant="1.1" specularExponent="26" lighting-color="#fff" result="s"><feDistantLight azimuth="225" elevation="48"/></feSpecularLighting>
      <feComponentTransfer in="s" result="sq"><feFuncR type="discrete" tableValues="1"/><feFuncG type="discrete" tableValues="1"/><feFuncB type="discrete" tableValues="1"/><feFuncA type="discrete" tableValues="0 0 0 0 0 0 .75"/></feComponentTransfer>
      <feComposite in="sq" in2="SourceAlpha" operator="in" result="s2"/>
      <feMerge result="m"><feMergeNode in="lit"/><feMergeNode in="s2"/></feMerge>
      <feComposite in="m" in2="SourceAlpha" operator="in" result="body"/>
      <feMorphology in="SourceAlpha" operator="dilate" radius="${ol}" result="dil"/>
      <feFlood flood-color="#3B2340"/><feComposite in2="dil" operator="in" result="line"/>
      <feMerge><feMergeNode in="line"/><feMergeNode in="body"/></feMerge>
    </filter>`;
    const g = `<radialGradient id="gIris" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#9A6A48"/><stop offset=".6" stop-color="#4A2E2A"/><stop offset="1" stop-color="#1E1418"/></radialGradient>`;
    return `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>${f('puff', 9, 9, 2.6)}${f('puffs', 4.5, 6, 2.2)}${g}</defs></svg>`;
  }

  // ---------- 樂妍的衣服 ----------
  const OUT = {
    dress_flower: { type: 'dress', trim: '#7A8BB0', fill(d) {
      const i = uid('pf');
      d.push(`<pattern id="${i}" width="26" height="26" patternUnits="userSpaceOnUse"><rect width="26" height="26" fill="#FFF8F1"/><rect width="3" height="26" fill="#E3ECF8"/><circle cx="8" cy="8" r="5.5" fill="#E8344E"/><circle cx="8" cy="8" r="2.2" fill="#A81A33"/><path d="M12 12q4 2 5 6" stroke="#5A9A5A" stroke-width="1.6" fill="none"/><circle cx="20" cy="20" r="3.8" fill="#F07A8A"/><circle cx="21" cy="5" r="2" fill="#E9B98A"/></pattern>`);
      return `url(#${i})`; } },
    plaid: { type: 'dress', trim: '#E8622F', fill(d) {
      const i = uid('pp');
      d.push(`<pattern id="${i}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#FFF1E4"/><rect width="16" height="6" fill="#F27B55" opacity=".55"/><rect width="6" height="16" fill="#F27B55" opacity=".55"/></pattern>`);
      return `url(#${i})`; } },
    explorer: { type: 'top', top: '#FFD34E', bottom: '#5F9E57', overall: '#5F9E57', trim: '#E0B020' },
    abc_tee: { type: 'top', top: '#FFFFFF', bottom: '#4A7BD0', abc: true, trim: '#9AB3E0' },
    rainbow: { type: 'dress', trim: '#FFFFFF', fill(d) {
      const i = uid('pr');
      d.push(`<linearGradient id="${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6B6B"/><stop offset=".2" stop-color="#FFA94D"/><stop offset=".4" stop-color="#FFE066"/><stop offset=".6" stop-color="#69DB7C"/><stop offset=".8" stop-color="#4DABF7"/><stop offset="1" stop-color="#B197FC"/></linearGradient>`);
      return `url(#${i})`; } },
    princess: { type: 'dress', tutu: true, trim: '#FFFFFF', fill(d) {
      const i = uid('pq');
      d.push(`<pattern id="${i}" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#FF9EC4"/><circle cx="5" cy="5" r="1.6" fill="#fff"/><circle cx="15" cy="14" r="1.2" fill="#FFF3B0"/></pattern>`);
      return `url(#${i})`; } },
    big_sister: { type: 'dress', collar: true, trim: '#7A4FC0', fill() { return '#A47BE0'; } },
    mermaid: { type: 'dress', fin: true, trim: '#2B9FA0', fill(d) {
      const i = uid('pm');
      d.push(`<pattern id="${i}" width="14" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="#5ED3C8"/><path d="M0 10 A7 7 0 0 1 14 10" fill="#8FE6DC" stroke="#2B9FA0" stroke-width="1"/><path d="M-7 5 A7 7 0 0 1 7 5 M7 5 A7 7 0 0 1 21 5" fill="none" stroke="#B197FC" stroke-width="1"/></pattern>`);
      return `url(#${i})`; } },
    melon: { type: 'dress', hem: '#3FBF4A', trim: '#2E9E3A', fill(d) {
      const i = uid('pw');
      d.push(`<pattern id="${i}" width="22" height="22" patternUnits="userSpaceOnUse"><rect width="22" height="22" fill="#F0525A"/><path d="M6 5 q2 3 0 6 q-2 -3 0 -6Z M16 14 q2 3 0 6 q-2 -3 0 -6Z" fill="#2A1F22"/></pattern>`);
      return `url(#${i})`; } },
    doctor: { type: 'dress', cross: true, pocket: true, trim: '#8FB8E0', fill() { return '#FFFFFF'; } },
    strawberry: { type: 'dress', leaves: true, trim: '#C92A3A', fill(d) {
      const i = uid('ps');
      d.push(`<pattern id="${i}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="#FF5C6A"/><path d="M4 4 l1 2 M12 11 l1 2" stroke="#FFE066" stroke-width="2" stroke-linecap="round"/></pattern>`);
      return `url(#${i})`; } },
    sailor: { type: 'top', top: '#FFFFFF', bottom: '#2F4F8F', sailor: true, trim: '#2F4F8F' },
    raincoat: { type: 'dress', buttons: true, trim: '#E0A800', fill() { return '#FFD43B'; } },
    ballet: { type: 'dress', tutu: true, tutuColor: '#E5DBFF', trim: '#B197FC', fill() { return '#D0BFFF'; } },
    winter: { type: 'dress', hem: '#FFFFFF', fluffy: true, buttons: true, trim: '#B02436', fill() { return '#E03A4E'; } },
    denim: { type: 'top', top: '#FFB3CF', bottom: '#4A78C0', overall: '#4A78C0', trim: '#E07FA3' },
    pajama_star: { type: 'pajama', trim: '#FFD84D', fill(d) {
      const i = uid('pj');
      d.push(`<pattern id="${i}" width="24" height="24" patternUnits="userSpaceOnUse"><rect width="24" height="24" fill="#3A4C9C"/><path d="M6 2l1.5 3 3.3.4-2.4 2.3.6 3.3L6 9.4 3 11l.6-3.3L1.2 5.4l3.3-.4z" fill="#FFD84D"/><circle cx="18" cy="17" r="1.5" fill="#FFF"/></pattern>`);
      return `url(#${i})`; } },
  };

  function star(cx, cy, r, fill, stroke = '') {
    let p = '';
    for (let k = 0; k < 10; k++) {
      const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r;
      p += (k ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return `<path d="${p}Z" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="2" stroke-linejoin="round"` : ''}/>`;
  }

  // ---------- 可動角色：把角色拆成好幾層（手、腳、頭、身體），每層可以單獨動 ----------
  // layers: [[部位class, svg內容, 轉軸(百分比)], ...]
  function rig(name, vb, layers, cls = '') {
    return `<div class="ch ch-${name} ${cls}"><svg class="sz" viewBox="${vb}"></svg>` +
      layers.filter(l => l[1]).map(([c, inner, org]) => `<svg class="pp ${c}" viewBox="${vb}" ${org ? `style="transform-origin:${org}"` : ''} xmlns="http://www.w3.org/2000/svg">${inner}</svg>`).join('') + `</div>`;
  }

  // 表情：一般眼 / 開心瞇眼 / 睡覺眼 / 哭哭眼
  function eyes(face, y = 104, lx = 80, rx = 120, big = true) {
    const one = (x, side) => big
      ? `<ellipse cx="${x}" cy="${y}" rx="7.5" ry="10" fill="#1E1418"/><ellipse cx="${x}" cy="${y + 1.5}" rx="5.6" ry="7.8" fill="url(#gIris)"/><ellipse cx="${x + 2}" cy="${y - 3.5}" rx="3" ry="3.6" fill="#fff"/><circle cx="${x - 2.4}" cy="${y + 4.2}" r="1.5" fill="#fff" opacity=".85"/><path d="M${x + side * 6.5} ${y - 6} l${side * 4} -3" stroke="#1E1418" stroke-width="2.2" stroke-linecap="round"/>`
      : `<circle cx="${x}" cy="${y}" r="5" fill="#1E1418"/><circle cx="${x + 1.5}" cy="${y - 2}" r="1.6" fill="#fff"/>`;
    const arc = (x, up) => `<path d="M${x - 8} ${y + (up ? 3 : -1)} Q${x} ${y + (up ? -7 : 7)} ${x + 8} ${y + (up ? 3 : -1)}" stroke="#1E1418" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    const cry = x => `<path d="M${x - 7} ${y - 3} l12 4 l-12 4" stroke="#1E1418" stroke-width="3" fill="none" stroke-linecap="round" transform="${x > 100 ? `rotate(180 ${x} ${y + 1})` : ''}"/>`;
    return `<g class="e-open">${one(lx, -1)}${one(rx, 1)}</g><g class="e-joy">${arc(lx, 1)}${arc(rx, 1)}</g><g class="e-sleep">${arc(lx, 0)}${arc(rx, 0)}</g><g class="e-cry">${cry(lx)}${cry(rx)}</g>`;
  }
  // 嘴巴：微笑 / 大笑 / 驚訝O / 睡覺 ＋ 冒汗
  function mouth(x, y, col = '#C2405A', small = false) {
    const k = small ? .7 : 1;
    return `<g class="m-smile"><path d="M${x - 10 * k} ${y} Q${x} ${y + 14 * k} ${x + 10 * k} ${y} Z" fill="${col}"/><path d="M${x - 5 * k} ${y + 6 * k} Q${x} ${y + 10 * k} ${x + 5 * k} ${y + 6 * k} Q${x} ${y + 4 * k} ${x - 5 * k} ${y + 6 * k}Z" fill="#FF8C9E"/></g>
      <g class="m-joy"><path d="M${x - 14 * k} ${y - 2} Q${x} ${y + 24 * k} ${x + 14 * k} ${y - 2} Z" fill="${col}" stroke="#1E1418" stroke-width="1.5"/><path d="M${x - 7 * k} ${y + 11 * k} Q${x} ${y + 18 * k} ${x + 7 * k} ${y + 11 * k} Q${x} ${y + 7 * k} ${x - 7 * k} ${y + 11 * k}Z" fill="#FF8C9E"/></g>
      <g class="m-o"><ellipse cx="${x}" cy="${y + 5 * k}" rx="${6 * k}" ry="${7 * k}" fill="${col}"/></g>
      <g class="m-sleep"><ellipse cx="${x}" cy="${y + 4 * k}" rx="${3.5 * k}" ry="${3 * k}" fill="${col}"/></g>
      <g class="sweat"><path d="M${x + 44} ${y - 40} q-7 12 0 15 q7 -3 0 -15Z" fill="#8FD3FF" stroke="#1E1418" stroke-width="1.5"/></g>`;
  }
  const faceCls = f => ({ sleep: 'f-sleep', cry: 'f-cry', wow: 'f-wow' })[f] || '';

  // ---------- 樂妍 ----------
  function leyan(o = {}) {
    o = Object.assign({ hair: 'long', outfit: 'dress_flower', shoes: 'shoes_pink', acc: 'bow_pink', extra: 'none', face: 'happy', pose: 'stand' }, o);
    const d = [];
    const out = OUT[o.outfit] || OUT.dress_flower;
    const fill = out.fill ? out.fill(d) : out.top;
    const LH = [52, 210], RH = [148, 210];
    let back = '', headBack = '', body = '', sl = '', head = '';

    // 背後
    if (o.extra === 'cape') back += `<path d="M70 150 Q100 140 130 150 L162 266 Q100 280 38 266 Z" fill="#E33B4E" stroke="#B02436" stroke-width="3" ${P}/>`;
    if (o.extra === 'wings') back += `<g opacity=".95"><ellipse cx="40" cy="150" rx="46" ry="28" transform="rotate(-35 40 150)" fill="#FFD6F0" stroke="#F79AC8" stroke-width="3" ${P2}/><ellipse cx="160" cy="150" rx="46" ry="28" transform="rotate(35 160 150)" fill="#FFD6F0" stroke="#F79AC8" stroke-width="3" ${P2}/><ellipse cx="50" cy="200" rx="30" ry="18" transform="rotate(25 50 200)" fill="#E5DBFF" stroke="#B197FC" stroke-width="3" ${P2}/><ellipse cx="150" cy="200" rx="30" ry="18" transform="rotate(-25 150 200)" fill="#E5DBFF" stroke="#B197FC" stroke-width="3" ${P2}/></g>`;
    if (o.hair === 'long') back += `<path d="M44 96 C40 40 70 30 100 30 C130 30 160 40 156 96 L164 198 Q132 208 100 202 Q68 208 36 198 Z" fill="${HAIR}" ${P}/>`;
    else if (o.hair === 'bob') back += `<path d="M40 96 C36 40 70 28 100 28 C130 28 164 40 160 96 L164 134 Q150 142 136 134 L64 134 Q50 142 36 134 Z" fill="${HAIR}" ${P}/>`;
    else if (o.hair === 'curly') {
      back += `<path d="M44 96 C40 40 70 30 100 30 C130 30 160 40 156 96 L156 190 L44 190 Z" fill="${HAIR}" ${P}/>`;
      for (const sd of [-1, 1]) for (let y = 104, k = 0; y <= 196; y += 15, k++) back += `<circle cx="${100 + sd * (58 + (k % 2) * 6)}" cy="${y}" r="13" fill="${HAIR}" ${P2}/>`;
    }
    else back += `<path d="M44 96 C40 40 70 30 100 30 C130 30 160 40 156 96 L156 124 L44 124 Z" fill="${HAIR}" ${P}/>`;
    if (o.hair === 'ponytail') headBack += `<path d="M140 46 Q190 60 184 120 Q180 160 160 176 Q170 130 154 90 Z" fill="${HAIR}" ${P}/><ellipse cx="146" cy="44" rx="10" ry="7" fill="#FF6FA5" transform="rotate(30 146 44)" ${P2}/>`;
    if (o.hair === 'pigtails') for (const sd of [-1, 1]) headBack += `<path d="M${100 + sd * 46} 50 Q${100 + sd * 96} 60 ${100 + sd * 88} 130 Q${100 + sd * 80} 150 ${100 + sd * 70} 158 Q${100 + sd * 76} 110 ${100 + sd * 52} 70 Z" fill="${HAIR}" ${P}/><circle cx="${100 + sd * 48}" cy="52" r="7" fill="#FF6FA5" ${P2}/>`;
    if (o.hair === 'braids') for (const sd of [-1, 1]) {
      const x = 100 + sd * 55;
      for (let y = 128, k = 0; y <= 198; y += 12, k++) back += `<ellipse cx="${x + (k % 2 ? 3 : -3) * sd}" cy="${y}" rx="10" ry="8" fill="${HAIR}" ${P2}/>`;
      back += `<circle cx="${x}" cy="208" r="5" fill="#FF6FA5"/><path d="M${x - 6} 212 Q${x} 230 ${x + 6} 212 Z" fill="${HAIR}"/>`;
    }
    if (o.acc === 'cat_ears') headBack += [-1, 1].map(sd => `<path d="M${100 + sd * 26} 40 L${100 + sd * 46} 2 L${100 + sd * 54} 50 Z" fill="${HAIR}" ${P2}/><path d="M${100 + sd * 32} 38 L${100 + sd * 45} 14 L${100 + sd * 49} 44 Z" fill="#FFB3CF"/>`).join('');
    if (o.acc === 'unicorn') headBack += `<path d="M90 34 L100 -10 L110 34 Z" fill="#FFE066" ${P2}/><path d="M92 26 L108 20 M94 16 L106 10 M96 6 L104 2" stroke="#E0A800" stroke-width="2"/>`;
    if (o.acc === 'bunny') headBack += `<ellipse cx="74" cy="14" rx="13" ry="32" transform="rotate(-12 74 14)" fill="#fff" ${P2}/><ellipse cx="74" cy="16" rx="6" ry="22" transform="rotate(-12 74 16)" fill="#FFC3D6"/><ellipse cx="126" cy="14" rx="13" ry="32" transform="rotate(12 126 14)" fill="#fff" ${P2}/><ellipse cx="126" cy="16" rx="6" ry="22" transform="rotate(12 126 16)" fill="#FFC3D6"/>`;
    if (o.hair === 'buns') headBack += `<circle cx="52" cy="46" r="21" fill="${HAIR}" ${P2}/><circle cx="148" cy="46" r="21" fill="${HAIR}" ${P2}/><path d="M38 60 q14 8 28 0" stroke="#FF6FA5" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M134 60 q14 8 28 0" stroke="#FF6FA5" stroke-width="5" fill="none" stroke-linecap="round"/>`;

    // 腳（左右分開）
    const leg = x => {
      let s = '';
      if (out.type === 'pajama') s += `<rect x="${x - 9}" y="206" width="18" height="66" rx="7" fill="${fill}" ${P2}/>`;
      else {
        s += `<rect x="${x - 7.5}" y="226" width="15" height="48" rx="7" fill="${SKIN}" ${P2}/>`;
        if (o.shoes === 'ballet') s += `<path d="M${x - 7} 270 L${x + 7} 254 M${x + 7} 270 L${x - 7} 254" stroke="#FFB3CF" stroke-width="2.5"/>`;
        else if (o.shoes !== 'boots_yellow') s += `<rect x="${x - 8.5}" y="258" width="17" height="15" rx="5" fill="${o.shoes === 'sneakers' ? '#FFFFFF' : '#FFC7D9'}"/>`;
      }
      return s + shoe(o.shoes, x < 100 ? 89 : 111);
    };

    // 身體
    body += `<rect x="92" y="138" width="16" height="16" fill="${SKIN}"/>`;
    if (out.type === 'dress') {
      if (out.tutu) body += `<path d="M48 214 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 q8 -10 16 0 L156 246 Q100 260 44 246 Z" fill="${out.tutuColor || '#FFD1E3'}" ${P2}/>`;
      if (out.fin) body += `<path d="M58 232 Q40 262 30 258 Q50 236 62 228Z M142 232 Q160 262 170 258 Q150 236 138 228Z" fill="#B197FC" ${P2}/>`;
      body += `<path d="M74 148 Q100 141 126 148 L148 238 Q100 250 52 238 Z" fill="${fill}" stroke="${out.trim}" stroke-width="2.5" ${P}/>`;
      if (out.hem) body += `<path d="M54 228 Q100 240 146 228 L148 238 Q100 252 52 238Z" fill="${out.hem}" ${out.fluffy ? `stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-dasharray="1 6" stroke-linecap="round"` : ''} ${P2}/>`;
      else body += `<path d="M52 238 Q100 250 148 238" stroke="${out.trim}" stroke-width="3" fill="none" stroke-dasharray="3 3"/>`;
      if (out.collar) body += `<path d="M84 148 Q92 162 100 150 Q108 162 116 148 Z" fill="#fff"/>`;
      if (out.leaves) body += `<path d="M80 148 L88 162 L94 150 L100 164 L106 150 L112 162 L120 148 Q100 140 80 148Z" fill="#3FBF4A" ${P2}/>`;
      if (out.cross) body += `<path d="M116 176 h6 v-6 h6 v6 h6 v6 h-6 v6 h-6 v-6 h-6Z" fill="#E8344E"/><path d="M90 150 L100 200 L110 150" stroke="#D0DDEE" stroke-width="2.5" fill="none"/>`;
      if (out.pocket) body += `<rect x="70" y="200" width="22" height="18" rx="3" fill="#fff" stroke="#8FB8E0" stroke-width="2"/><path d="M76 200 L76 190 M82 200 L82 192" stroke="#4DABF7" stroke-width="2.5" stroke-linecap="round"/>`;
      if (out.buttons) body += [172, 192, 212].map(y => `<circle cx="100" cy="${y}" r="3.5" fill="#fff" stroke="${out.trim}" stroke-width="1.5"/>`).join('');
      sl = `<ellipse cx="72" cy="160" rx="15" ry="11" fill="${fill}" stroke="${out.trim}" stroke-width="2.5" ${P2}/><ellipse cx="128" cy="160" rx="15" ry="11" fill="${fill}" stroke="${out.trim}" stroke-width="2.5" ${P2}/>`;
    } else if (out.type === 'top') {
      body += `<path d="M66 206 L134 206 L138 236 L104 238 L100 226 L96 238 L62 236 Z" fill="${out.bottom}" ${P2}/>`;
      body += `<path d="M74 148 Q100 141 126 148 L132 212 Q100 218 68 212 Z" fill="${out.top}" stroke="${out.trim}" stroke-width="2.5" ${P}/>`;
      if (out.overall) body += `<rect x="80" y="176" width="40" height="34" rx="5" fill="${out.overall}"/><path d="M82 178 L78 150 M118 178 L122 150" stroke="${out.overall}" stroke-width="6"/><rect x="92" y="186" width="16" height="12" rx="3" fill="#4C8445"/><circle cx="83" cy="180" r="2.5" fill="#FFD34E"/><circle cx="117" cy="180" r="2.5" fill="#FFD34E"/>`;
      if (out.sailor) body += `<path d="M74 148 L100 178 L126 148 L132 168 Q100 172 68 168Z" fill="#2F4F8F" ${P2}/><path d="M74 152 L100 176 L126 152" stroke="#fff" stroke-width="2" fill="none"/><path d="M92 178 L100 196 L108 178 Z" fill="#E8344E" ${P2}/>`;
      if (out.abc) body += `<text x="100" y="192" font-size="22" font-weight="900" text-anchor="middle" font-family="Arial Black,Arial"><tspan fill="#FF5C5C">A</tspan><tspan fill="#38B000">B</tspan><tspan fill="#3A86FF">C</tspan></text>`;
      sl = `<ellipse cx="72" cy="160" rx="13" ry="10" fill="${out.top}" stroke="${out.trim}" stroke-width="2.5" ${P2}/><ellipse cx="128" cy="160" rx="13" ry="10" fill="${out.top}" stroke="${out.trim}" stroke-width="2.5" ${P2}/>`;
    } else {
      body += `<path d="M74 148 Q100 141 126 148 L134 214 Q100 222 66 214 Z" fill="${fill}" stroke="${out.trim}" stroke-width="2.5" ${P}/><circle cx="100" cy="170" r="3" fill="#FFD84D"/><circle cx="100" cy="190" r="3" fill="#FFD84D"/>`;
      sl = `<ellipse cx="72" cy="160" rx="13" ry="10" fill="${fill}" stroke="${out.trim}" stroke-width="2.5" ${P2}/><ellipse cx="128" cy="160" rx="13" ry="10" fill="${fill}" stroke="${out.trim}" stroke-width="2.5" ${P2}/>`;
    }
    if (o.extra === 'balloon') body += `<path d="M${LH[0]} ${LH[1]} Q${LH[0] - 20} 130 30 62" stroke="#888" stroke-width="1.5" fill="none"/><ellipse cx="30" cy="40" rx="20" ry="24" fill="#FF5C7A" ${P2}/>`;
    sl += `<ellipse cx="100" cy="150" rx="22" ry="7" fill="#5A2A40" opacity=".22"/>`;

    // 手臂（左右分開，繞肩膀轉）
    const arm = (sx, sy, [hx, hy]) => `<path d="M${sx} ${sy} L${hx} ${hy}" stroke="${SKIN}" stroke-width="13" stroke-linecap="round" ${P2}/><circle cx="${hx}" cy="${hy}" r="8" fill="${SKIN}" ${P2}/>`;
    let armR = arm(130, 162, RH);
    let armL = arm(70, 162, LH);
    if (o.extra === 'stethoscope') sl += `<path d="M82 150 Q74 180 92 196 M118 150 Q126 180 108 196 M92 196 Q100 204 108 196" stroke="#4A4A5A" stroke-width="3.5" fill="none"/><circle cx="100" cy="206" r="7" fill="#C9D3F0" stroke="#4A4A5A" stroke-width="3"/>`;
    if (o.extra === 'umbrella') armR += `<path d="M${RH[0]} ${RH[1]} L${RH[0] + 6} ${RH[1] - 150}" stroke="#8A6A55" stroke-width="4"/><path d="M${RH[0] - 54} ${RH[1] - 140} Q${RH[0] + 6} ${RH[1] - 210} ${RH[0] + 66} ${RH[1] - 140} Q${RH[0] + 46} ${RH[1] - 150} ${RH[0] + 26} ${RH[1] - 140} Q${RH[0] + 6} ${RH[1] - 150} ${RH[0] - 14} ${RH[1] - 140} Q${RH[0] - 34} ${RH[1] - 150} ${RH[0] - 54} ${RH[1] - 140}Z" fill="#FF7EB3" ${P2}/><path d="M${RH[0] + 6} ${RH[1] - 178} L${RH[0] + 6} ${RH[1] - 140}" stroke="#fff" stroke-width="2" opacity=".6"/>`;
    if (o.extra === 'lollipop') armR += `<path d="M${RH[0]} ${RH[1]} L${RH[0] + 8} ${RH[1] - 36}" stroke="#fff" stroke-width="4" ${P2}/><circle cx="${RH[0] + 10}" cy="${RH[1] - 48}" r="15" fill="#FF7EB3" ${P2}/><path d="M${RH[0] + 10} ${RH[1] - 48} m-9 0 a9 9 0 1 0 9 -9 a6 6 0 1 0 6 6" stroke="#fff" stroke-width="3" fill="none"/>`;
    if (o.extra === 'teddy') armL += `<g transform="translate(${LH[0] - 6} ${LH[1] + 4})"><circle cx="-8" cy="-22" r="6" fill="#C98B5A" ${P2}/><circle cx="8" cy="-22" r="6" fill="#C98B5A" ${P2}/><circle cx="0" cy="-12" r="13" fill="#D9A06A" ${P2}/><ellipse cx="0" cy="10" rx="13" ry="14" fill="#D9A06A" ${P2}/><circle cx="-4" cy="-14" r="1.8" fill="#2A1F22"/><circle cx="4" cy="-14" r="1.8" fill="#2A1F22"/><ellipse cx="0" cy="-8" rx="4" ry="3" fill="#F2D2B0"/></g>`;
    if (o.extra === 'wand') armR += `<path d="M${RH[0]} ${RH[1]} L${RH[0] + 14} ${RH[1] - 40}" stroke="#B88BE0" stroke-width="5" stroke-linecap="round"/>${star(RH[0] + 16, RH[1] - 46, 13, '#FFD84D', '#E0A800')}`;

    // 頭（含表情）
    head += `<circle cx="44" cy="102" r="9" fill="${SKIN}" ${P2}/><circle cx="156" cy="102" r="9" fill="${SKIN}" ${P2}/>`;
    head += `<ellipse cx="100" cy="94" rx="57" ry="56" fill="${SKIN}" ${P}/>`;
    head += `<path d="M50 74 L150 74 L151 88 Q100 99 49 88Z" fill="#E8977F" opacity=".42"/>`;
    head += eyes(o.face);
    head += `<ellipse cx="68" cy="120" rx="10" ry="6.5" fill="#FF8FA6" opacity=".5"/><ellipse cx="132" cy="120" rx="10" ry="6.5" fill="#FF8FA6" opacity=".5"/>`;
    head += `<path d="M98 113 q2 2 4 0" stroke="${SKIN_D}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    head += mouth(100, 123);
    head += `<path d="M42 104 C36 44 70 26 100 26 C132 26 164 44 158 104 L151 104 C151 92 150 82 148 76 L136 79 L124 75 L112 79 L100 75 L88 79 L76 75 L64 79 L52 76 C50 82 49 92 49 104 Z" fill="${HAIR}" ${P}/>`;
    head += headAcc(o.acc);

    return rig('leyan', '0 0 200 300', [
      ['back', `<defs>${d.join('')}</defs>` + back],
      ['head headback', headBack, '50% 50%'],
      ['leg leg-l', leg(89), '44.5% 76%'],
      ['leg leg-r', leg(111), '55.5% 76%'],
      ['body', body],
      ['arm arm-l', armL, '35% 54%'],
      ['arm arm-r', armR, '65% 54%'],
      ['sleeves', sl],
      ['head', head, '50% 50%'],
    ], (o.pose === 'wave' ? 'waving ' : '') + faceCls(o.face));
  }

  function shoe(k, x) {
    if (k === 'boots_yellow') return `<rect x="${x - 11}" y="248" width="22" height="30" rx="6" fill="#FFC93C" stroke="#E0A800" stroke-width="2" ${P2}/><ellipse cx="${x}" cy="280" rx="13" ry="6" fill="#FFC93C" stroke="#E0A800" stroke-width="2"/>`;
    if (k === 'sneakers') return `<path d="M${x - 14} 280 Q${x - 14} 266 ${x - 4} 266 L${x + 8} 266 Q${x + 16} 270 ${x + 15} 280 Z" fill="#4DABF7" ${P2}/><rect x="${x - 15}" y="278" width="31" height="5" rx="2.5" fill="#fff" stroke="#2C84CC" stroke-width="1.5"/><path d="M${x - 5} 270 l6 0 M${x - 4} 274 l6 0" stroke="#fff" stroke-width="2"/>`;
    const c = { shoes_pink: ['#F4A7C3', '#D9779C'], shoes_white: ['#FFF6EE', '#D8C7B8'], shoes_glitter: ['#C9D3F0', '#8E9CC8'], red_shoes: ['#E8344E', '#A81A33'], ballet: ['#FFD1E3', '#F79AC8'] }[k] || ['#F4A7C3', '#D9779C'];
    return `<ellipse cx="${x}" cy="278" rx="14" ry="8" fill="${c[0]}" stroke="${c[1]}" stroke-width="2" ${P2}/><path d="M${x - 8} 272 L${x + 8} 272" stroke="${c[1]}" stroke-width="2.5"/>${k === 'shoes_glitter' ? `<circle cx="${x - 4}" cy="279" r="1.6" fill="#fff"/><circle cx="${x + 5}" cy="277" r="1.3" fill="#fff"/>` : ''}${k === 'shoes_white' ? `<circle cx="${x + 6}" cy="272" r="2" fill="#C9A86A"/>` : ''}`;
  }

  function headAcc(k) {
    switch (k) {
      case 'bow_pink': return `<g transform="translate(62 50) rotate(-20)"><path d="M0 0 L-18 -11 Q-23 0 -18 11 Z" fill="#F6A6C1" stroke="#E07FA3" stroke-width="2" ${P2}/><path d="M0 0 L18 -11 Q23 0 18 11 Z" fill="#F6A6C1" stroke="#E07FA3" stroke-width="2" ${P2}/><circle r="5.5" fill="#E77FA3"/></g>`;
      case 'crown': return `<g transform="translate(100 28)"><path d="M-32 8 L-32 -18 L-16 -5 L0 -26 L16 -5 L32 -18 L32 8 Z" fill="#FFD23F" stroke="#E0A800" stroke-width="2.5" stroke-linejoin="round" ${P2}/><circle cx="0" cy="0" r="4.5" fill="#E8344E"/><circle cx="-18" cy="2" r="3" fill="#4DABF7"/><circle cx="18" cy="2" r="3" fill="#69DB7C"/></g>`;
      case 'tiara': return `<g transform="translate(100 34)"><path d="M-30 6 Q0 -6 30 6 L22 -6 L11 0 L0 -16 L-11 0 L-22 -6 Z" fill="#F2F4FF" stroke="#B9C2E8" stroke-width="2" ${P2}/><circle cx="0" cy="-6" r="4" fill="#FF7EB3"/></g>`;
      case 'flower': return `<g transform="translate(60 52)">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-10" rx="7" ry="10" fill="#FF6B8A" transform="rotate(${a})" ${P2}/>`).join('')}<circle r="6" fill="#FFD84D"/></g>`;
      case 'starclip': return star(140, 52, 14, '#FFD84D', '#E0A800');
      case 'bow_purple': return `<g transform="translate(62 50) rotate(-20)"><path d="M0 0 L-18 -11 Q-23 0 -18 11 Z" fill="#B197FC" ${P2}/><path d="M0 0 L18 -11 Q23 0 18 11 Z" fill="#B197FC" ${P2}/><circle r="5.5" fill="#8A6AD0"/></g>`;
      case 'shell': return `<g transform="translate(62 50) rotate(-15)"><path d="M0 12 L-16 -4 Q0 -20 16 -4 Z" fill="#FFB3CF" ${P2}/><path d="M0 12 L-8 -10 M0 12 L0 -14 M0 12 L8 -10" stroke="#E07FA3" stroke-width="2"/><circle cx="0" cy="12" r="3.5" fill="#FFD1E3"/></g>`;
      case 'headband': return `<path d="M46 72 Q52 26 100 22 Q148 26 154 72" stroke="#FF7EB3" stroke-width="10" fill="none" stroke-linecap="round" ${P2}/><circle cx="72" cy="36" r="6" fill="#fff"/>`;
      case 'flower_crown': return [[54, 58], [68, 40], [86, 30], [100, 27], [114, 30], [132, 40], [146, 58]].map(([x, y], i) => `<g transform="translate(${x} ${y})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5" rx="4" ry="5.5" fill="${['#FF8FB8', '#FFD43B', '#B197FC', '#FF6B8A'][i % 4]}" transform="rotate(${a})"/>`).join('')}<circle r="2.6" fill="#FFF3B0"/></g>`).join('');
      case 'heart_clip': return `<path d="M140 62 C126 50 128 38 140 44 C152 38 154 50 140 62Z" fill="#FF5C7A" ${P2}/>`;
      case 'sunglasses': return `<g ${P2}>${[80, 120].map(x => `<path d="M${x} 116 C${x - 18} 104 ${x - 14} 88 ${x} 96 C${x + 14} 88 ${x + 18} 104 ${x} 116Z" fill="#3A2A4A" stroke="#FF7EB3" stroke-width="3"/>`).join('')}<path d="M92 98 Q100 94 108 98" stroke="#FF7EB3" stroke-width="3" fill="none"/></g>`;
      default: return '';
    }
  }

  // ---------- 嘴嘴（奶嘴） ----------
  function zuizui(o = {}) {
    const fl = uid('fl');
    const wing = sd => `<ellipse cx="${100 + sd * 66}" cy="92" rx="32" ry="20" transform="rotate(${sd * 25} ${100 + sd * 66} 92)" fill="#fff" stroke="#BEE3F8" stroke-width="3" ${P2}/>`;
    let body = `<defs><pattern id="${fl}" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#FFFDF7"/><circle cx="4" cy="4" r="2.4" fill="#F0A0B8"/><circle cx="11" cy="10" r="2" fill="#F5B86B"/><circle cx="11" cy="3" r="1.6" fill="#A0B4F0"/></pattern></defs>`;
    body += `<rect x="90" y="52" width="20" height="14" rx="5" fill="#2CBDC0"/>`;
    body += `<path d="M100 60 C152 54 184 82 180 114 C176 150 142 162 100 158 C58 162 24 150 20 114 C16 82 48 54 100 60Z" fill="#3CCBCB" stroke="#1E9FA2" stroke-width="5" ${P}/>`;
    body += `<path d="M60 150 Q48 176 62 198" stroke="#E8DCC8" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M60 150 Q48 176 62 198" stroke="url(#${fl})" stroke-width="15" fill="none" stroke-linecap="round"/>`;
    body += eyes(o.face, 106, 80, 120);
    body += `<ellipse cx="66" cy="122" rx="9" ry="6" fill="#FF8FA6" opacity=".6"/><ellipse cx="134" cy="122" rx="9" ry="6" fill="#FF8FA6" opacity=".6"/>`;
    body += mouth(100, 125, '#155E60');
    const ring = `<circle cx="100" cy="44" r="17" fill="none" stroke="#22AFB2" stroke-width="9" ${P2}/>` + (o.guardian ? `<ellipse cx="100" cy="14" rx="26" ry="7" fill="none" stroke="#FFD23F" stroke-width="5"/>` : '');
    return rig('zuizui', '0 0 200 210', [
      ['wing wing-l', o.guardian && wing(-1), '45% 45%'],
      ['wing wing-r', o.guardian && wing(1), '55% 45%'],
      ['leg leg-l', `<ellipse cx="80" cy="166" rx="12" ry="9" fill="#2CBDC0" ${P2}/>`, '40% 75%'],
      ['leg leg-r', `<ellipse cx="120" cy="166" rx="12" ry="9" fill="#2CBDC0" ${P2}/>`, '60% 75%'],
      ['head antenna', ring, '50% 30%'],
      ['body squish', body, '50% 80%'],
    ], faceCls(o.face));
  }

  // ---------- 小豬 ----------
  function pig(o = {}) {
    const F = '#C98D99', FD = '#A86F7C';
    const fur = `stroke="${FD}" stroke-width="4" stroke-dasharray="2 5" stroke-linecap="round" ${P}`;
    let body = `<ellipse cx="100" cy="162" rx="48" ry="50" fill="${F}" ${fur}/>`;
    if (o.pants === 'brief') body += `<path d="M56 168 Q100 176 144 168 L140 198 Q120 214 100 200 Q80 214 60 198 Z" fill="#8FD3FF" stroke="#4BA8E0" stroke-width="3" ${P}/>${star(100, 184, 8, '#FFE066')}`;
    else if (o.pants !== 'none') body += `<path d="M52 150 Q100 160 148 150 L146 200 Q124 224 100 210 Q76 224 54 200 Z" fill="#FFFFFF" stroke="#D8DEE8" stroke-width="3" ${P}/><rect x="58" y="156" width="84" height="22" rx="4" fill="#A8D8F8"/><rect x="58" y="172" width="84" height="7" fill="#B9E8A0"/><circle cx="72" cy="196" r="4" fill="#FFE08A"/><circle cx="128" cy="196" r="4" fill="#A8D8F8"/>`;
    let head = `<circle cx="58" cy="44" r="21" fill="${F}" ${fur}/><circle cx="142" cy="44" r="21" fill="${F}" ${fur}/><circle cx="58" cy="46" r="10" fill="${FD}"/><circle cx="142" cy="46" r="10" fill="${FD}"/>`;
    head += `<ellipse cx="100" cy="84" rx="58" ry="52" fill="${F}" ${fur}/>`;
    head += eyes(o.face, 70, 76, 124, false);
    head += `<ellipse cx="100" cy="96" rx="26" ry="20" fill="#9C6457" ${P2}/><circle cx="91" cy="94" r="4" fill="#1D1416"/><circle cx="109" cy="94" r="4" fill="#1D1416"/>`;
    head += `<ellipse cx="66" cy="96" rx="9" ry="6" fill="#FF8FA6" opacity=".55"/><ellipse cx="134" cy="96" rx="9" ry="6" fill="#FF8FA6" opacity=".55"/>`;
    head += mouth(100, 116, '#7A3A40', true);
    return rig('pig', '0 0 200 230', [
      ['leg leg-l', `<ellipse cx="66" cy="210" rx="17" ry="13" fill="${F}" ${fur}/>`, '33% 86%'],
      ['leg leg-r', `<ellipse cx="134" cy="210" rx="17" ry="13" fill="${F}" ${fur}/>`, '67% 86%'],
      ['arm arm-l', `<ellipse cx="50" cy="150" rx="15" ry="26" transform="rotate(25 50 150)" fill="${F}" ${fur}/>`, '31% 57%'],
      ['arm arm-r', `<ellipse cx="150" cy="150" rx="15" ry="26" transform="rotate(-25 150 150)" fill="${F}" ${fur}/>`, '69% 57%'],
      ['body', body],
      ['head', head, '50% 58%'],
    ], faceCls(o.face));
  }

  // ---------- 小雲朵 ----------
  function cloud(o = {}) {
    const shapes = (extra) => `<circle cx="62" cy="96" r="40" ${extra}/><circle cx="104" cy="70" r="48" ${extra}/><circle cx="152" cy="82" r="42" ${extra}/><circle cx="180" cy="110" r="28" ${extra}/><circle cx="38" cy="116" r="26" ${extra}/><rect x="38" y="96" width="150" height="46" rx="22" ${extra}/>`;
    let s = shapes(`fill="#DDD1B6" stroke="#DDD1B6" stroke-width="9"`) + shapes(`fill="#F7F0E1" ${P}`);
    s += `<ellipse cx="84" cy="56" rx="22" ry="9" fill="#fff" opacity=".7"/>`;
    s += eyes(o.face, 102, 98, 130, false);
    s += `<path d="M114 106 L114 114" stroke="#1D1416" stroke-width="2.5" stroke-linecap="round"/>`;
    s += `<g class="m-smile"><path d="M100 120 Q114 132 128 120" stroke="#1D1416" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="m-joy"><path d="M100 118 Q114 138 128 118Z" fill="#C2405A" stroke="#1D1416" stroke-width="2"/></g><g class="m-o"><ellipse cx="114" cy="124" rx="5" ry="6" fill="#C2405A"/></g><g class="m-sleep"><ellipse cx="114" cy="122" rx="3" ry="2.5" fill="#1D1416"/></g>`;
    s += `<ellipse cx="86" cy="116" rx="8" ry="5" fill="#FFB3C1" opacity=".5"/><ellipse cx="142" cy="116" rx="8" ry="5" fill="#FFB3C1" opacity=".5"/>`;
    return rig('cloud', '0 0 220 160', [['body squish', s, '50% 90%']], faceCls(o.face));
  }

  // ---------- 貓頭鷹博士 ----------
  function owl(o = {}) {
    const body = `<path d="M50 70 L40 30 L76 54 Z M150 70 L160 30 L124 54 Z" fill="#8A5A3B" ${P2}/>
      <ellipse cx="100" cy="134" rx="66" ry="80" fill="#A0704A" ${P}/>
      <ellipse cx="100" cy="160" rx="42" ry="50" fill="#F3D9B1" ${P2}/>
      <path d="M80 150 q6 6 12 0 M108 150 q6 6 12 0 M90 172 q6 6 12 0 M80 192 q6 6 12 0 M108 192 q6 6 12 0" stroke="#D9B98A" stroke-width="3" fill="none"/>
      <circle cx="74" cy="96" r="25" fill="#fff" stroke="#8A5A3B" stroke-width="4"/><circle cx="126" cy="96" r="25" fill="#fff" stroke="#8A5A3B" stroke-width="4"/>
      <g class="e-open"><circle cx="76" cy="98" r="11" fill="#2A1F22"/><circle cx="124" cy="98" r="11" fill="#2A1F22"/><circle cx="80" cy="94" r="3.5" fill="#fff"/><circle cx="128" cy="94" r="3.5" fill="#fff"/></g>
      <g class="e-joy"><path d="M64 100 Q76 86 88 100 M112 100 Q124 86 136 100" stroke="#2A1F22" stroke-width="4" fill="none" stroke-linecap="round"/></g>
      <g><path d="M92 116 L108 116 L100 132 Z" fill="#FFA94D" ${P2}/></g><g class="m-joy"><path d="M92 114 L108 114 L100 124 Z M92 126 L108 126 L100 136Z" fill="#FFA94D" ${P2}/></g>
      <rect x="62" y="40" width="76" height="12" fill="#2A2A3A"/><path d="M52 40 L100 20 L148 40 L100 58 Z" fill="#33334A" ${P2}/><path d="M140 40 L146 70" stroke="#FFD23F" stroke-width="3"/><circle cx="146" cy="72" r="5" fill="#FFD23F"/>
      <ellipse cx="80" cy="214" rx="14" ry="7" fill="#FFA94D" ${P2}/><ellipse cx="120" cy="214" rx="14" ry="7" fill="#FFA94D" ${P2}/>`;
    return rig('owl', '0 0 200 230', [
      ['wing wing-l', `<ellipse cx="40" cy="140" rx="16" ry="40" fill="#8A5A3B" ${P2}/>`, '24% 45%'],
      ['wing wing-r', `<ellipse cx="160" cy="140" rx="16" ry="40" fill="#8A5A3B" ${P2}/>`, '76% 45%'],
      ['body squish', body, '50% 95%'],
    ]);
  }

  // ---------- 彩虹兔 ----------
  function bunny(o = {}) {
    const ear = (x, r) => `<ellipse cx="${x}" cy="50" rx="17" ry="46" transform="rotate(${r} ${x} 50)" fill="#fff" ${P2}/><ellipse cx="${x}" cy="52" rx="8" ry="34" transform="rotate(${r} ${x} 52)" fill="#FFC3D6"/>`;
    let s = `<ellipse cx="100" cy="186" rx="50" ry="52" fill="#fff" ${P}/>
      <ellipse cx="74" cy="232" rx="18" ry="11" fill="#fff" ${P2}/><ellipse cx="126" cy="232" rx="18" ry="11" fill="#fff" ${P2}/>
      <circle cx="100" cy="112" r="54" fill="#fff" ${P}/>
      <path d="M52 150 Q100 172 148 150" stroke="#FF6B6B" stroke-width="7" fill="none"/><path d="M54 157 Q100 179 146 157" stroke="#FFE066" stroke-width="7" fill="none"/><path d="M58 164 Q100 186 142 164" stroke="#4DABF7" stroke-width="7" fill="none"/>`;
    s += eyes(o.face, 106, 80, 120, false);
    s += `<ellipse cx="100" cy="122" rx="6" ry="4.5" fill="#FF8FA6"/>`;
    s += mouth(100, 128, '#C2405A', true);
    s += `<ellipse cx="68" cy="124" rx="9" ry="6" fill="#FF8FA6" opacity=".5"/><ellipse cx="132" cy="124" rx="9" ry="6" fill="#FF8FA6" opacity=".5"/>`;
    return rig('bunny', '0 0 200 250', [
      ['ear ear-l', ear(72, -10), '38% 36%'],
      ['ear ear-r', ear(128, 10), '62% 36%'],
      ['body squish', s, '50% 95%'],
    ]);
  }
  // ---------- 喜瓜瓜（西瓜熊） ----------
  function xigua(o = {}) {
    const G = '#3FBF4A', GD = '#1F8A2F';
    const limb = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy}" rx="14" ry="27" transform="rotate(${r} ${cx} ${cy})" fill="${G}" ${P2}/>`;
    let s = `<circle cx="50" cy="50" r="20" fill="${G}" ${P2}/><circle cx="150" cy="50" r="20" fill="${G}" ${P2}/>`;
    s += `<circle cx="100" cy="125" r="82" fill="${G}" ${P}/>`;
    s += `<path d="M28 96 Q40 80 52 92 M150 70 Q166 66 176 84 M24 150 Q36 162 30 176 M172 150 Q164 168 172 178" stroke="${GD}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    s += `<circle cx="100" cy="112" r="64" fill="#FFF4D6"/><circle cx="100" cy="112" r="56" fill="#E8343C" ${P2}/>`;
    s += [[56, 120, -30], [144, 120, 30], [70, 150, -15], [130, 150, 15], [100, 160, 0]].map(([x, y, r]) => `<path d="M${x} ${y - 5} Q${x + 4} ${y} ${x} ${y + 5} Q${x - 4} ${y} ${x} ${y - 5}Z" fill="#1E1418" transform="rotate(${r} ${x} ${y})"/>`).join('');
    s += `<ellipse cx="100" cy="124" rx="31" ry="25" fill="#FFF4D6" ${P2}/>`;
    s += eyes(o.face, 86, 72, 128, false);
    s += `<ellipse cx="100" cy="106" rx="13" ry="10" fill="${G}" ${P2}/>`;
    s += mouth(100, 124, '#C21E2A', true);
    return rig('xigua', '0 0 200 230', [
      ['leg leg-l', `<rect x="62" y="182" width="30" height="40" rx="14" fill="${G}" ${P2}/>`, '38% 82%'],
      ['leg leg-r', `<rect x="108" y="182" width="30" height="40" rx="14" fill="${G}" ${P2}/>`, '62% 82%'],
      ['arm arm-l', limb(30, 150, 35), '24% 58%'],
      ['arm arm-r', limb(170, 150, -35), '76% 58%'],
      ['body squish', s, '50% 95%'],
    ], faceCls(o.face));
  }

  // ---------- 鵝鵝（大白鵝） ----------
  function goose(o = {}) {
    const W = '#FFFFFF', fur = `stroke="#E3E3EA" stroke-width="4" stroke-dasharray="2 5" stroke-linecap="round" ${P}`;
    const O = '#F2A33A';
    const leg = x => `<rect x="${x - 4}" y="186" width="8" height="34" rx="4" fill="${O}" ${P2}/><path d="M${x - 16} 232 L${x} 214 L${x + 16} 232 Q${x} 238 ${x - 16} 232Z" fill="${O}" ${P2}/>`;
    const wing = (cx, r) => `<path d="M${cx} 120 Q${cx + (r < 0 ? -34 : 34)} 150 ${cx + (r < 0 ? -26 : 26)} 196 Q${cx} 186 ${cx - (r < 0 ? -6 : 6)} 150Z" fill="${W}" ${fur}/>`;
    let body = `<ellipse cx="100" cy="162" rx="56" ry="50" fill="${W}" ${fur}/><path d="M148 150 L172 132 L162 160Z" fill="${W}" ${fur}/>`;
    // 醫生鵝：聽診器＋額鏡
    if (o.doctor) body += `<path d="M80 118 Q70 150 92 168 M120 118 Q130 150 108 168 M92 168 Q100 176 108 168" stroke="#4A4A5A" stroke-width="4" fill="none"/><circle cx="100" cy="180" r="8" fill="#C9D3F0" stroke="#4A4A5A" stroke-width="3"/>`;
    let head = `<circle cx="100" cy="72" r="40" fill="${W}" ${fur}/>`;
    head += eyes(o.face, 66, 84, 116, false);
    head += `<ellipse cx="80" cy="78" rx="7" ry="4.5" fill="#FFB3C1" opacity=".6"/><ellipse cx="120" cy="78" rx="7" ry="4.5" fill="#FFB3C1" opacity=".6"/>`;
    if (o.doctor) head += `<path d="M64 52 Q100 30 136 52" stroke="#4A4A5A" stroke-width="4" fill="none"/><circle cx="100" cy="40" r="11" fill="#E6F0FA" stroke="#8FA0B8" stroke-width="3"/><circle cx="100" cy="40" r="4" fill="#fff"/>`;
    if (o.sick) head += `<path d="M120 44 l14 -6 l3 6 l-14 6Z" fill="#fff" stroke="#E07FA3" stroke-width="2"/><ellipse cx="80" cy="78" rx="9" ry="6" fill="#FF7A8A" opacity=".7"/><ellipse cx="120" cy="78" rx="9" ry="6" fill="#FF7A8A" opacity=".7"/>`;
    head += `<g class="m-smile"><path d="M82 76 Q100 70 118 76 Q112 96 100 98 Q88 96 82 76Z" fill="${O}" ${P2}/><path d="M88 84 Q100 88 112 84" stroke="#B86A10" stroke-width="2" fill="none"/></g>`;
    head += `<g class="m-joy m-o"><path d="M82 74 Q100 68 118 74 Q112 84 100 85 Q88 84 82 74Z" fill="${O}" ${P2}/><path d="M86 90 Q100 88 114 90 Q108 102 100 102 Q92 102 86 90Z" fill="${O}" ${P2}/><path d="M90 86 Q100 92 110 86" fill="#C2405A"/></g>`;
    return rig('goose', '0 0 200 240', [
      ['leg leg-l', leg(84), '42% 78%'],
      ['leg leg-r', leg(116), '58% 78%'],
      ['body squish', body, '50% 95%'],
      ['arm arm-l', wing(58, -1), '29% 50%'],
      ['arm arm-r', wing(142, 1), '71% 50%'],
      ['head', head, '50% 62%'],
    ], faceCls(o.face));
  }

  // ---------- 企鵝寶寶 ----------
  function penguin(o = {}) {
    const GR = '#A9ADB8', PK = '#F6D3D3';
    const fid = uid('sc');
    const foot = (x, pat) => `<rect x="${x - 8}" y="196" width="16" height="22" rx="7" fill="${PK}" ${P2}/><ellipse cx="${x}" cy="222" rx="17" ry="10" fill="${pat ? `url(#${fid})` : PK}" ${P2}/>`;
    const flip = (sd) => `<path d="M${100 + sd * 34} 132 Q${100 + sd * 84} 150 ${100 + sd * 82} 190 Q${100 + sd * 62} 186 ${100 + sd * 40} 160Z" fill="${GR}" ${P2}/><path d="M${100 + sd * 46} 146 Q${100 + sd * 74} 158 ${100 + sd * 74} 182 Q${100 + sd * 60} 176 ${100 + sd * 46} 160Z" fill="${PK}"/>`;
    const body = `<defs><pattern id="${fid}" width="10" height="8" patternUnits="userSpaceOnUse"><rect width="10" height="8" fill="#FFF"/><path d="M0 8 A5 5 0 0 1 10 8" fill="#F07A6A"/><path d="M2 8 A3 3 0 0 1 8 8" fill="#FFF"/></pattern></defs><ellipse cx="100" cy="168" rx="48" ry="52" fill="${GR}" ${P}/><ellipse cx="100" cy="176" rx="30" ry="34" fill="#C2C5CE" opacity=".6"/>`;
    let head = `<circle cx="100" cy="82" r="56" fill="${GR}" ${P}/>`;
    head += `<path d="M100 120 Q66 124 54 98 Q48 70 74 64 Q92 62 100 76 Q108 62 126 64 Q152 70 146 98 Q134 124 100 120Z" fill="${PK}" ${P2}/>`;
    // 彎彎的眼睛＋睫毛（照片上的樣子）
    const lash = (x, sd) => `<path d="M${x - 9} 92 Q${x} 100 ${x + 9} 92" stroke="#5A5A66" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M${x + sd * 9} 92 l${sd * 4} -4 M${x + sd * 6} 96 l${sd * 4} -1 M${x + sd * 8} 89 l${sd * 2} -5" stroke="#5A5A66" stroke-width="2" stroke-linecap="round"/>`;
    head += `<g class="e-open">${lash(78, -1)}${lash(122, 1)}</g><g class="e-joy"><path d="M69 96 Q78 86 87 96 M113 96 Q122 86 131 96" stroke="#5A5A66" stroke-width="3" fill="none" stroke-linecap="round"/></g><g class="e-sleep"><path d="M70 94 Q78 98 86 94 M114 94 Q122 98 130 94" stroke="#5A5A66" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
    head += `<path d="M78 70 q6 -4 12 -2 M110 68 q6 -2 12 2" stroke="#5A5A66" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    head += `<ellipse cx="66" cy="106" rx="8" ry="5" fill="#F2A0B0" opacity=".7"/><ellipse cx="134" cy="106" rx="8" ry="5" fill="#F2A0B0" opacity=".7"/>`;
    head += `<ellipse cx="100" cy="100" rx="15" ry="13" fill="#A86A3A" ${P2}/>`;
    head += `<g class="m-joy"><ellipse cx="100" cy="117" rx="6" ry="4" fill="#C2405A"/></g><g class="m-o"><circle cx="100" cy="117" r="3.5" fill="#C2405A"/></g>`;
    head += `<g transform="translate(70 34) rotate(-15)"><path d="M0 0 L-14 -9 Q-18 0 -14 9Z M0 0 L14 -9 Q18 0 14 9Z" fill="#C96A8A" ${P2}/><circle r="4.5" fill="#B0507A"/></g>`;
    const scarf = `<path d="M66 128 Q100 142 134 128 L136 140 Q100 154 64 140Z" fill="#FFFBF2" ${P2}/>${[76, 90, 104, 118, 130].map((x, i) => `<path d="M${x} ${136 + (i % 2) * 3} l3 -2" stroke="#C9A44A" stroke-width="2"/>`).join('')}<circle cx="132" cy="140" r="11" fill="#FFFBF2" ${P2}/><path d="M126 150 Q134 164 140 156 Q136 148 132 146Z" fill="#FFFBF2" ${P2}/>`;
    return rig('penguin', '0 0 200 240', [
      ['leg leg-l', foot(80, true), '40% 82%'],
      ['leg leg-r', foot(120, false), '60% 82%'],
      ['arm arm-l', flip(-1), '33% 55%'],
      ['arm arm-r', flip(1), '67% 55%'],
      ['body squish', body, '50% 95%'],
      ['head', head + scarf, '50% 58%'],
    ], faceCls(o.face));
  }

  // ---------- 鯊鯊 ----------
  function shark(o = {}) {
    const B = '#4A7FAA', BD = '#36628A';
    const fin = (cx, r) => `<ellipse cx="${cx}" cy="150" rx="13" ry="30" transform="rotate(${r} ${cx} 150)" fill="${B}" ${P2}/>`;
    const tail = sd => `<path d="M${100 + sd * 8} 196 Q${100 + sd * 30} 214 ${100 + sd * 44} 232 Q${100 + sd * 20} 234 ${100 + sd * 2} 214Z" fill="${B}" ${P2}/>`;
    let s = `<path d="M100 20 Q116 34 120 58 L82 58 Q88 34 100 20Z" fill="${B}" ${P2}/>`;
    s += `<ellipse cx="100" cy="124" rx="66" ry="86" fill="${B}" ${P}/>`;
    s += `<path d="M42 132 Q100 118 158 132 Q156 196 100 206 Q44 196 42 132Z" fill="#FFFFFF" ${P2}/>`;
    s += `<path d="M48 104 l6 12 M56 102 l6 12 M64 100 l6 12 M152 104 l-6 12 M144 102 l-6 12 M136 100 l-6 12" stroke="${BD}" stroke-width="3" stroke-linecap="round" opacity=".8"/>`;
    const eye = x => `<circle cx="${x}" cy="88" r="10" fill="#8B4A1E"/><circle cx="${x}" cy="89" r="6.5" fill="#1E1418"/><circle cx="${x + 2.5}" cy="85" r="2.6" fill="#fff"/>`;
    s += `<g class="e-open">${eye(70)}${eye(130)}</g><g class="e-joy"><path d="M60 92 Q70 80 80 92 M120 92 Q130 80 140 92" stroke="#1E1418" stroke-width="3.5" fill="none" stroke-linecap="round"/></g><g class="e-sleep"><path d="M60 88 Q70 94 80 88 M120 88 Q130 94 140 88" stroke="#1E1418" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>`;
    s += `<ellipse cx="56" cy="112" rx="8" ry="5" fill="#FF9EB0" opacity=".55"/><ellipse cx="144" cy="112" rx="8" ry="5" fill="#FF9EB0" opacity=".55"/>`;
    const teeth = (y1, n) => range0(n).map(i => `<path d="M${72 + i * (56 / (n - 1)) - 4} ${y1} l4 6 l4 -6Z" fill="#fff"/>`).join('');
    s += `<g class="m-smile"><path d="M70 120 Q100 138 130 120 Q100 130 70 120Z" fill="#F0A89A" stroke="#1E1418" stroke-width="2"/>${teeth(121, 6)}</g>`;
    s += `<g class="m-joy"><path d="M66 118 Q100 156 134 118 Q100 128 66 118Z" fill="#E8707A" stroke="#1E1418" stroke-width="2"/>${teeth(120, 7)}</g>`;
    s += `<g class="m-o"><ellipse cx="100" cy="126" rx="8" ry="9" fill="#E8707A" stroke="#1E1418" stroke-width="2"/></g>`;
    return rig('shark', '0 0 200 240', [
      ['leg leg-l', tail(-1), '45% 82%'],
      ['leg leg-r', tail(1), '55% 82%'],
      ['arm arm-l', fin(36, 40), '24% 58%'],
      ['arm arm-r', fin(164, -40), '76% 58%'],
      ['body squish', s, '50% 95%'],
    ], faceCls(o.face));
  }
  const range0 = n => Array.from({ length: n }, (_, i) => i);

  // ---------- 小寶寶 ----------
  function baby(o = {}) {
    const c = o.color || '#FFD6E5';
    const cry = o.face === 'cry';
    return `<svg viewBox="0 0 160 180" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="80" cy="140" rx="44" ry="36" fill="${c}" ${P}/>
      <ellipse cx="80" cy="76" rx="50" ry="48" fill="${SKIN}" ${P}/>
      <path d="M74 30 q6 -14 14 -4 q-8 0 -6 8" stroke="#6B4A3A" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${cry ? `<path d="M52 72 l12 4 l-12 4 M108 72 l-12 4 l12 4" stroke="#2A1F22" stroke-width="3.5" fill="none" stroke-linecap="round"/><ellipse cx="80" cy="100" rx="12" ry="10" fill="#C2405A"/><path d="M50 84 q-4 12 0 18 q6 -6 0 -18" fill="#7CC8F8"/><path d="M110 84 q4 12 0 18 q-6 -6 0 -18" fill="#7CC8F8"/>`
        : `<circle cx="60" cy="76" r="5" fill="#2A1F22"/><circle cx="100" cy="76" r="5" fill="#2A1F22"/><path d="M70 96 Q80 106 90 96" stroke="#C2405A" stroke-width="3.5" fill="none" stroke-linecap="round"/>`}
      <ellipse cx="46" cy="92" rx="8" ry="5" fill="#FF8FA6" opacity=".55"/><ellipse cx="114" cy="92" rx="8" ry="5" fill="#FF8FA6" opacity=".55"/>
    </svg>`;
  }

  // ---------- 場景物件 ----------
  // ---------- 形狀與積木 ----------
  function shapePath(k, cx, cy, r) {
    const poly = (n, rot = -90, rr = r) => range0(n).map(i => { const a = (rot + i * 360 / n) * Math.PI / 180; return `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`; });
    switch (k) {
      case 'circle': return `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy}Z`;
      case 'square': return `M${cx - r * .85} ${cy - r * .85} h${r * 1.7} v${r * 1.7} h${-r * 1.7}Z`;
      case 'rect': return `M${cx - r * 1.2} ${cy - r * .6} h${r * 2.4} v${r * 1.2} h${-r * 2.4}Z`;
      case 'triangle': return 'M' + poly(3, -90, r * 1.1).join(' L') + 'Z';
      case 'star': { let p = ''; for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180, rr = i % 2 ? r * .45 : r * 1.05; p += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); } return p + 'Z'; }
      case 'heart': return `M${cx} ${cy + r * .9} C${cx - r * 1.4} ${cy} ${cx - r * .9} ${cy - r * 1.1} ${cx} ${cy - r * .4} C${cx + r * .9} ${cy - r * 1.1} ${cx + r * 1.4} ${cy} ${cx} ${cy + r * .9}Z`;
      case 'semi': return `M${cx - r} ${cy + r * .45} A${r} ${r} 0 0 1 ${cx + r} ${cy + r * .45}Z`;
      case 'oval': return `M${cx - r * 1.2} ${cy} A${r * 1.2} ${r * .75} 0 1 0 ${cx + r * 1.2} ${cy} A${r * 1.2} ${r * .75} 0 1 0 ${cx - r * 1.2} ${cy}Z`;
      case 'diamond': return `M${cx} ${cy - r * 1.1} L${cx + r * .8} ${cy} L${cx} ${cy + r * 1.1} L${cx - r * .8} ${cy}Z`;
      case 'hexagon': return 'M' + poly(6, 0).join(' L') + 'Z';
    }
  }
  // 立體積木（有厚度）
  function block(k, color, dark) {
    dark = dark || 'rgba(0,0,0,.35)';
    return `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="${shapePath(k, 66, 66, 42)}" fill="${color}"/><path d="${shapePath(k, 66, 66, 42)}" fill="${dark}"/><path d="${shapePath(k, 58, 58, 42)}" fill="${color}" ${P}/></svg>`;
  }
  // 形狀洞（形狀分類盒的洞）
  function hole(k) {
    return `<path d="${shapePath(k, 0, 0, 30)}" fill="#3B2340" opacity=".85"/><path d="${shapePath(k, 0, 0, 30)}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 5" opacity=".6"/>`;
  }
  // 可愛的便便（會揮手說掰掰）
  function poop() {
    return `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M16 84 Q8 70 26 66 Q20 50 38 46 Q34 30 52 26 Q56 14 66 10 Q64 24 70 30 Q84 34 76 48 Q92 52 84 66 Q98 72 86 84 Z" fill="#B07A4A" ${P}/><circle cx="40" cy="62" r="5" fill="#2A1F22"/><circle cx="62" cy="62" r="5" fill="#2A1F22"/><circle cx="41.5" cy="60" r="1.6" fill="#fff"/><circle cx="63.5" cy="60" r="1.6" fill="#fff"/><path d="M42 72 Q51 80 60 72" stroke="#2A1F22" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="32" cy="70" rx="5" ry="3" fill="#FF8FA6" opacity=".7"/><ellipse cx="70" cy="70" rx="5" ry="3" fill="#FF8FA6" opacity=".7"/></svg>`;
  }
  // 踩腳凳
  function stool() {
    return `<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg"><path d="M10 20 L110 20 L104 66 L82 66 L80 40 L40 40 L38 66 L16 66Z" fill="#7FD3A6" ${P}/><rect x="6" y="12" width="108" height="14" rx="6" fill="#9BE6BE" ${P2}/><path d="M30 19 h8 M54 19 h12 M82 19 h8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>`;
  }

  function toilet(o = {}) {
    if (o.kidSeat) return `<svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="10" width="80" height="70" rx="10" fill="#FFFFFF" stroke="#C9D6E3" stroke-width="4" ${P}/><rect x="96" y="22" width="16" height="7" rx="3" fill="#C9D6E3"/>
      <path d="M30 96 L130 96 Q128 150 98 160 L98 186 L62 186 L62 160 Q32 150 30 96Z" fill="#FFFFFF" stroke="#C9D6E3" stroke-width="4" ${P}/>
      <ellipse cx="80" cy="96" rx="56" ry="17" fill="#FF9EC4" ${P2}/><ellipse cx="80" cy="96" rx="30" ry="8" fill="#BFE3F5"/><path d="M44 92 q4 -4 8 0 M108 92 q4 -4 8 0" stroke="#fff" stroke-width="2.5" fill="none"/>
      <path d="M58 70 Q80 54 102 70" stroke="#FF9EC4" stroke-width="7" fill="none" stroke-linecap="round"/></svg>`;
    return `<svg viewBox="0 0 160 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="40" y="10" width="80" height="70" rx="10" fill="#FFFFFF" stroke="#C9D6E3" stroke-width="4" ${P}/><rect x="96" y="22" width="16" height="7" rx="3" fill="#C9D6E3"/>
      <path d="M30 96 L130 96 Q128 150 98 160 L98 186 L62 186 L62 160 Q32 150 30 96Z" fill="#FFFFFF" stroke="#C9D6E3" stroke-width="4" ${P}/>
      <ellipse cx="80" cy="96" rx="54" ry="16" fill="#F4F8FC" stroke="#C9D6E3" stroke-width="4"/><ellipse cx="80" cy="96" rx="36" ry="9" fill="#BFE3F5"/>
    </svg>`;
  }
  function bed() {
    return `<svg viewBox="0 0 260 170" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="20" width="22" height="140" rx="8" fill="#C98B5A"/><rect x="226" y="60" width="20" height="100" rx="8" fill="#C98B5A"/>
      <rect x="26" y="90" width="214" height="44" rx="10" fill="#F5EBDD"/>
      <ellipse cx="74" cy="84" rx="40" ry="18" fill="#fff" stroke="#E5DCCF" stroke-width="3"/>
      <path d="M110 76 L236 76 Q246 76 246 92 L246 128 L110 128 Z" fill="#7FA8E8"/>
      ${[0, 1, 2, 3].map(i => star(130 + i * 30, 98 + (i % 2) * 12, 6, '#FFE066')).join('')}
    </svg>`;
  }
  function basket(color) {
    return `<svg viewBox="0 0 160 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M40 40 Q80 -10 120 40" stroke="${color}" stroke-width="8" fill="none" opacity=".85"/>
      <path d="M14 44 L146 44 L128 112 L32 112 Z" fill="${color}" stroke="rgba(0,0,0,.18)" stroke-width="4" ${P}/>
      <path d="M22 66 L138 66 M28 88 L132 88" stroke="rgba(255,255,255,.45)" stroke-width="5"/>
      <ellipse cx="80" cy="44" rx="66" ry="10" fill="rgba(0,0,0,.18)"/>
    </svg>`;
  }
  function island(top = '#7ED36B', side = '#9C6B45', w = 200) {
    return `<svg viewBox="0 0 200 110" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 44 L6 64 Q100 120 194 64 L194 44 Z" fill="${side}"/>
      <path d="M30 76 L52 104 L70 82 L96 108 L122 84 L146 102 L170 76" fill="${side}"/>
      <ellipse cx="100" cy="44" rx="94" ry="36" fill="${top}" ${P}/>
      <ellipse cx="80" cy="34" rx="40" ry="10" fill="#fff" opacity=".22"/>
    </svg>`;
  }
  function balloon(color, text) {
    return `<svg viewBox="0 0 100 150" xmlns="http://www.w3.org/2000/svg">
      <path d="M50 104 Q44 126 54 148" stroke="#888" stroke-width="2" fill="none"/>
      <ellipse cx="50" cy="52" rx="44" ry="50" fill="${color}" ${P}/><path d="M44 100 L56 100 L50 108Z" fill="${color}"/>
      <ellipse cx="34" cy="32" rx="9" ry="15" fill="#fff" opacity=".45"/>
      <text x="50" y="70" font-size="50" font-weight="900" text-anchor="middle" fill="#fff" stroke="rgba(0,0,0,.25)" stroke-width="2" font-family="Arial Black,Arial">${text}</text>
    </svg>`;
  }

  const byId = {
    leyan: (o) => leyan(o), cloud: (o) => cloud(o), owl: () => owl(), bunny: () => bunny(),
    pig: (o) => pig(o), zuizui: (o) => zuizui(o),
    xigua: (o) => xigua(o), goose: (o) => goose(o), penguin: (o) => penguin(o), shark: (o) => shark(o),
  };
  function char(id, o) { return byId[id](o || {}); }

  return { globalDefs, shapePath, block, hole, poop, stool, xigua, goose, penguin, shark, leyan, zuizui, pig, cloud, owl, bunny, baby, toilet, bed, basket, island, balloon, star, char };
})();