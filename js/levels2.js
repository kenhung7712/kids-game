// ============ 新關卡：注音海底、形狀積木、企鵝寶寶便便、鵝鵝看醫生 ============
// （用到 game.js 的 actor/place/talk/say/praise… 等工具，執行時才會呼叫）

// ---------- 共用：坐在東西上（馬桶）----------
// 用「走到之後的位置」來算，不受走路動畫影響；位移用角色自己高度的 %，換螢幕大小也對
async function sitOn(st, who, seat, o = {}) {
  place(who, seat._x, seat._d + .03, o.w);
  await W(780);
  const sp = who.querySelector('.sprite');
  const S0 = st.getBoundingClientRect();
  const geo = a => {
    const r = a.querySelector('.sprite').getBoundingClientRect();
    const w = S0.width * a._w * (0.55 + 0.5 * a._d) / 100, hh = w * (r.height / r.width);
    return { bottom: S0.height * (HZ + a._d * 55) / 100, h: hh };
  };
  const t = geo(seat), p = geo(who);
  const shift = (t.bottom - t.h * (1 - (o.seatFrac || .47))) - (p.bottom - p.h * (1 - (o.hipFrac || .84)));
  who.classList.add('sitting');
  sp.style.translate = `0 ${(shift / p.h * 100).toFixed(1)}%`;
  who.style.zIndex = (+seat.style.zIndex || 50) + 5;
}
function standUp(who) { who.classList.remove('sitting'); who.querySelector('.sprite').style.translate = ''; }

// ---------- 共用：拖曳配對（拖到對的地方；也可以點一下再點目標）----------
// pieces: [{html, key}]  targets: [{rect: () => DOMRect, key, onFill(el)}]
function dragMatch(st, pieces, targets, o = {}) {
  return new Promise(res => {
    let left = targets.length, selected = null;
    const els = [];
    const goHome = e => { e.classList.add('back'); e.style.left = e._hx; e.style.top = e._hy; setTimeout(() => e.classList.remove('back'), 360); };
    const hit = (x, y) => targets.find(t => { if (t.done) return false; const q = t.rect(); return x > q.left - 18 && x < q.right + 18 && y > q.top - 18 && y < q.bottom + 18; });
    const drop = (e, t) => {
      if (!t) { goHome(e); return; }
      if (t.key === e._p.key) {
        t.done = true; left--; selected = null; Sound.ding();
        const q = t.rect(), hq = hud(st).getBoundingClientRect(), r = e.getBoundingClientRect();
        e.classList.add('back'); e.style.left = (q.left + q.width / 2 - hq.left - r.width / 2) + 'px'; e.style.top = (q.top + q.height / 2 - hq.top - r.height / 2) + 'px';
        e.style.pointerEvents = 'none';
        setTimeout(() => { t.onFill ? t.onFill(e) : e.remove(); }, 380);
        if (o.onRight) o.onRight(e._p, t);
        if (left === 0) setTimeout(() => { els.forEach(x => x.isConnected && !x._keep && x.remove()); res(); }, 900);
      } else {
        RUN.mistakes++; oops(st); Sound.wrong(); goHome(e);
        if (o.onWrong) o.onWrong(e._p, t);
      }
    };
    const n = pieces.length;
    if (RUN) RUN.dm = { targets, drop: (e, t) => drop(e, t) }; // 給自動測試用
    pieces.forEach((pc, k) => {
      const e = h('div', 'drag block', pc.html); e._p = pc;
      const per = Math.min(n, 4), row = Math.floor(k / per), col = k % per;
      e._hx = (50 + (col - (Math.min(per, n - row * per) - 1) / 2) * 23 - 10) + '%'; e._hy = (18 + row * 13) + '%';
      e.style.left = e._hx; e.style.top = e._hy;
      hud(st).appendChild(e); els.push(e);
      let sx, sy, ox, oy, moved;
      e.addEventListener('pointerdown', ev => {
        ev.preventDefault(); e.setPointerCapture(ev.pointerId);
        const r = e.getBoundingClientRect(); ox = ev.clientX - r.left; oy = ev.clientY - r.top; sx = ev.clientX; sy = ev.clientY; moved = false;
        e.classList.add('lift'); Sound.tap(); if (o.onPick) o.onPick(pc);
      });
      e.addEventListener('pointermove', ev => {
        if (!e.classList.contains('lift')) return;
        if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 8) moved = true;
        const p = hud(st).getBoundingClientRect();
        e.style.left = (ev.clientX - p.left - ox) + 'px'; e.style.top = (ev.clientY - p.top - oy) + 'px';
      });
      e.addEventListener('pointerup', ev => {
        e.classList.remove('lift');
        if (!moved) { goHome(e); selected = e; els.forEach(x => x.style.outline = ''); e.style.outline = '1cqw dashed #FF7EB3'; return; }
        drop(e, hit(ev.clientX, ev.clientY));
      });
    });
    // 點目標（給還不會拖的小朋友）
    st.addEventListener('click', function tapT(ev) {
      if (left === 0) { st.removeEventListener('click', tapT); return; }
      if (!selected || !selected.isConnected) return;
      const t = hit(ev.clientX, ev.clientY); if (t) drop(selected, t);
    });
  });
}

// ---------- 共用：按住按鈕（用力、說「啊～」）----------
function holdTask(st, label, ms = 1500) {
  return new Promise(res => {
    const b = h('button', 'bigbtn green holdtask', label);
    b.style.cssText = 'position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 8cqw);transform:translateX(-50%);z-index:600;white-space:nowrap';
    hud(st).appendChild(b);
    holdButton(b, ms, () => { b.remove(); res(); }, () => Voice.say('要按久一點喔！', 'zh', { interrupt: true }));
  });
}
// 按一個按鈕
function tapTask(st, html, cls = 'green') {
  return new Promise(res => {
    const b = h('button', 'bigbtn ' + cls, html);
    b.style.cssText = 'position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 8cqw);transform:translateX(-50%);z-index:600;white-space:nowrap';
    b.onclick = () => { Sound.tap(); b.remove(); res(); };
    hud(st).appendChild(b);
  });
}
// 一起數 1、2、3（點三下）
async function count123(st, label = '一起數') {
  for (let k = 1; k <= 3; k++) {
    await tapTask(st, `👆 ${label} ${k}`, 'blue');
    Sound.pop(); await say(String(k), 'zh', { interrupt: true });
  }
}

// ======================================================================
// 關卡：鯊鯊的海底注音冒險
// ======================================================================
const ZHUYIN = [
  ['ㄅ', '玻', '包子', '🥟'], ['ㄆ', '坡', '葡萄', '🍇'], ['ㄇ', '摸', '貓咪', '🐱'], ['ㄈ', '佛', '飛機', '✈️'],
  ['ㄉ', '得', '大象', '🐘'], ['ㄊ', '特', '兔子', '🐰'], ['ㄋ', '訥', '牛奶', '🥛'], ['ㄌ', '勒', '老虎', '🐯'],
  ['ㄍ', '哥', '狗狗', '🐶'], ['ㄎ', '科', '恐龍', '🦖'], ['ㄏ', '喝', '蝴蝶', '🦋'],
  ['ㄐ', '雞', '雞蛋', '🥚'], ['ㄑ', '七', '汽車', '🚗'], ['ㄒ', '西', '西瓜', '🍉'],
  ['ㄓ', '知', '蜘蛛', '🕷️'], ['ㄔ', '吃', '吃飯', '🍚'], ['ㄕ', '詩', '獅子', '🦁'], ['ㄖ', '日', '日出', '🌅'],
  ['ㄗ', '資', '自行車', '🚲'], ['ㄘ', '雌', '草莓', '🍓'], ['ㄙ', '思', '雨傘', '☂️'],
  ['ㄧ', '衣', '衣服', '👕'], ['ㄨ', '屋', '烏龜', '🐢'], ['ㄩ', '魚', '下雨', '🌧️'],
  ['ㄚ', '啊', '青蛙', '🐸'], ['ㄛ', '喔', '公雞喔喔叫', '🐓'], ['ㄜ', '鵝', '鵝', '🦢'], ['ㄝ', '欸', '椰子', '🥥'],
  ['ㄞ', '哀', '愛心', '❤️'], ['ㄟ', '誒', '杯子', '🥤'], ['ㄠ', '凹', '帽子', '🧢'], ['ㄡ', '歐', '猴子', '🐒'],
  ['ㄢ', '安', '高山', '⛰️'], ['ㄣ', '恩', '門', '🚪'], ['ㄤ', '骯', '糖果', '🍬'], ['ㄥ', '鞥', '燈', '💡'], ['ㄦ', '兒', '耳朵', '👂'],
];
const zyOf = s => ZHUYIN.find(z => z[0] === s);
function zyCard(z) {
  const [s, snd, word, emo] = z;
  return { html: `<div class="big zy">${s}</div><div class="pic">${emo}</div><div class="txt">${word}</div><div class="sub">唸：${snd}</div>`, speak: `${snd}，${snd}，${word}` };
}
function bubbleSvg(text) {
  const id = 'bb' + Math.random().toString(36).slice(2, 7);
  return `<svg viewBox="0 0 100 100"><defs><radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#BDEBFF" stop-opacity=".55"/><stop offset="1" stop-color="#5EC2FF" stop-opacity=".7"/></radialGradient></defs><circle cx="50" cy="50" r="46" fill="url(#${id})" stroke="#3B2340" stroke-width="3"/><ellipse cx="32" cy="28" rx="10" ry="6" fill="#fff" transform="rotate(-30 32 28)"/><text x="50" y="66" font-size="46" font-weight="900" text-anchor="middle" fill="#1B4F8A">${text}</text></svg>`;
}
// 從下面浮上來的泡泡，點對的那一個
function bubbleChoice(st, choices, correct, onWrongSay) {
  if (RUN) RUN.ans = correct; // 給自動測試用
  const lanes = shuffle([6, 30, 54, 76]);
  const bs = choices.map((v, k) => {
    const b = h('div', 'balloon bubble', bubbleSvg(v));
    const dur = 12 + Math.random() * 3;
    b.style.left = lanes[k] + '%'; b.style.animationDuration = dur + 's'; b.style.animationDelay = (-dur * (.25 + k * .13)) + 's';
    b._v = v; hud(st).appendChild(b); return b;
  });
  let wrongs = 0;
  return new Promise(res => bs.forEach(b => b.onclick = () => {
    if (b._v === correct) { Sound.pop(); fxOn(st, b, ['🫧', '⭐', '🐟'], 10); b.classList.add('popped'); bs.forEach(x => x.onclick = null); setTimeout(() => { bs.forEach(x => x.remove()); res(); }, 350); }
    else { wrongs++; RUN.mistakes++; oops(st); Sound.wrong(); onWrongSay(b._v); b.style.filter = 'brightness(.8)'; setTimeout(() => b.style.filter = '', 400); if (wrongs >= 2) bs.find(x => x._v === correct).style.filter = 'drop-shadow(0 0 3cqw #FFE066)'; }
  }));
}

async function levelOcean(st, clears) {
  const guide = actor(st, Art.shark(), 74, .3, 30, { cls: 'bob' });
  const me = actor(st, leyanSvg({ extra: 'none' }), 20, .9, 30);
  RUN.cheer.push(guide, me);
  if (clears === 0) {
    await talk(st, 'shark', '我是<b>鯊鯊</b>！歡迎來到海底世界！');
    await talk(st, 'shark', '海底的泡泡裡藏著<b>注音符號</b>，我們一起去找吧！');
  } else await talk(st, 'shark', '又來海底探險囉！今天找新的注音符號！');
  // 每次 6 個，照順序輪流學完 37 個
  const start = (clears * 6) % ZHUYIN.length;
  let set = range(0, 5).map(k => ZHUYIN[(start + k) % ZHUYIN.length]);
  const pool = ZHUYIN.map(z => z[0]);
  const N = set.length + 2;
  for (let i = 0; i < set.length; i++) {
    progress(st, i, N);
    const z = set[i], c = zyCard(z);
    const card = h('div', 'card', c.html); hud(st).appendChild(card); setFocus(st, true);
    await say(c.speak);
    await W(300); card.remove(); setFocus(st, false);
    const choices = shuffle([z[0], ...shuffle(pool.filter(x => x !== z[0])).slice(0, clears === 0 ? 2 : 3)]);
    setPrompt(st, `找到 <b class="zy" style="font-size:8cqw">${z[0]}</b> 的泡泡`, () => Voice.say(`${z[1]}，${z[1]}`, 'zh', { interrupt: true }));
    await say(`${z[1]}，找到${z[1]}的泡泡！`);
    await bubbleChoice(st, choices, z[0], v => Voice.say(`這是${zyOf(v)[1]}，再找找${z[1]}`, 'zh', { interrupt: true }));
    clearPrompt(st);
    await praise(st, `${z[1]}！${z[1]}！${z[2]}的${z[1]}！`);
  }
  // 複習：只聽聲音找符號
  await talk(st, 'shark', '最後挑戰！<b>只聽聲音</b>，找到對的泡泡！');
  for (let r = 0; r < 2; r++) {
    progress(st, set.length + r, N);
    const z = pick(set);
    const choices = shuffle([z[0], ...shuffle(set.filter(x => x !== z).map(x => x[0])).slice(0, 2)]);
    setPrompt(st, '聽聲音找泡泡 🔊', () => Voice.say(`${z[1]}`, 'zh', { interrupt: true }));
    await say(`${z[1]}，${z[1]}`);
    await bubbleChoice(st, choices, z[0], v => Voice.say(`這是${zyOf(v)[1]}`, 'zh', { interrupt: true }));
    clearPrompt(st);
    await praise(st, `答對了！${z[1]}！`);
  }
  progress(st, N, N);
  await talk(st, 'shark', '你好厲害！找到好多注音寶藏！');
}

// ======================================================================
// 關卡：喜瓜瓜的形狀積木
// ======================================================================
const SHAPES = {
  circle: ['圓形', 'Circle', '#FF6B6B'], square: ['正方形', 'Square', '#4DABF7'], triangle: ['三角形', 'Triangle', '#FFD43B'],
  rect: ['長方形', 'Rectangle', '#51CF66'], star: ['星形', 'Star', '#FF922B'], heart: ['愛心形', 'Heart', '#F783AC'],
  semi: ['半圓形', 'Semicircle', '#9775FA'], oval: ['橢圓形', 'Oval', '#20C997'], diamond: ['菱形', 'Diamond', '#FF8787'], hexagon: ['六邊形', 'Hexagon', '#748FFC'],
};
const SHAPE_ORDER = ['circle', 'square', 'triangle', 'rect', 'star', 'heart', 'semi', 'oval', 'diamond', 'hexagon'];
// 用積木蓋東西：[形狀, x, y, 大小, 旋轉]（以 100x100 的藍圖為準）
const BUILDS = [
  { name: '房子', emo: '🏠', parts: [['triangle', 50, 30, 26, 0], ['square', 50, 68, 24, 0]] },
  { name: '雪人', emo: '⛄', parts: [['circle', 50, 30, 16, 0], ['circle', 50, 68, 24, 0]] },
  { name: '冰淇淋', emo: '🍦', parts: [['circle', 50, 32, 20, 0], ['triangle', 50, 72, 20, 180]] },
  { name: '火箭', emo: '🚀', parts: [['triangle', 50, 20, 16, 0], ['rect', 50, 56, 18, 90], ['star', 50, 90, 9, 0]] },
  { name: '車子', emo: '🚗', parts: [['rect', 50, 44, 26, 0], ['circle', 28, 72, 12, 0], ['circle', 72, 72, 12, 0]] },
  { name: '小魚', emo: '🐟', parts: [['oval', 42, 50, 22, 0], ['triangle', 82, 50, 15, 90]] },
  { name: '城堡', emo: '🏰', parts: [['rect', 50, 80, 20, 0], ['square', 27, 50, 12, 0], ['square', 73, 50, 12, 0], ['triangle', 50, 22, 15, 0]] },
];
const blockOf = k => Art.block(k, SHAPES[k][2]);

async function levelShapes(st, clears) {
  const guide = actor(st, Art.xigua(), 80, .16, 26, { cls: 'bob' });
  const me = actor(st, leyanSvg(), 12, .95, 26);
  RUN.cheer.push(guide, me);
  if (clears === 0) {
    await talk(st, 'xigua', '我是<b>喜瓜瓜</b>！我的西瓜田裡有好多<b>形狀積木</b>！');
    await talk(st, 'xigua', '我們一起來認識形狀、玩積木吧！');
  } else await talk(st, 'xigua', '歡迎回到西瓜田！今天的積木更多喔！');
  const known = SHAPE_ORDER.slice(0, Math.min(SHAPE_ORDER.length, 4 + clears * 2));
  const fresh = clears === 0 ? known : known.slice(-2);
  // 1) 認識新形狀
  for (const k of fresh.slice(0, 4)) {
    const card = h('div', 'card', `<div style="width:42cqw;margin:0 auto">${blockOf(k)}</div><div class="txt">${SHAPES[k][0]}</div><div class="sub">${SHAPES[k][1]}</div>`);
    hud(st).appendChild(card); setFocus(st, true);
    await say(`這是${SHAPES[k][0]}`); await say(SHAPES[k][1], 'en');
    await W(250); card.remove(); setFocus(st, false);
  }
  const rounds = ['sorter', 'build', 'quiz', 'sorter', 'build'];
  const builds = shuffle(BUILDS.filter(b => b.parts.every(p => known.includes(p[0]) || clears >= 2)));
  for (let r = 0; r < rounds.length; r++) {
    progress(st, r, rounds.length);
    if (rounds[r] === 'sorter') await shapeSorter(st, shuffle(known).slice(0, 3));
    else if (rounds[r] === 'build') await shapeBuild(st, builds[(r === 1 ? 0 : 1) % builds.length] || BUILDS[0], known);
    else await shapeQuiz(st, known);
  }
  progress(st, rounds.length, rounds.length);
  await talk(st, 'xigua', '哇！你是<b>積木小建築師</b>！');
}

// 形狀分類盒：把積木放進一樣形狀的洞
async function shapeSorter(st, keys) {
  const box = actor(st, `<svg viewBox="0 0 300 150"><path d="M10 40 L290 40 L270 140 L30 140Z" fill="#FF9E5E" stroke="#3B2340" stroke-width="5" filter="url(#puff)"/><path d="M10 40 L60 10 L240 10 L290 40Z" fill="#FFC08A" stroke="#3B2340" stroke-width="5"/>${keys.map((k, i) => `<g transform="translate(${80 + i * 70} 25) scale(.85 .42)">${Art.hole ? Art.hole(k) : ''}</g>`).join('')}</svg>`, 50, .62, 70);
  await W(100);
  setPrompt(st, '把積木放進一樣形狀的洞', () => Voice.say('把積木放進一樣形狀的洞', 'zh', { interrupt: true }));
  await say('把積木放進一樣形狀的洞！');
  const svgBox = () => box.querySelector('svg').getBoundingClientRect();
  const targets = keys.map((k, i) => ({
    key: k,
    rect: () => { const q = svgBox(); const cx = q.left + q.width * (80 + i * 70) / 300, cy = q.top + q.height * 26 / 150; return { left: cx - q.width * .09, right: cx + q.width * .09, top: cy - q.height * .2, bottom: cy + q.height * .2 }; },
    onFill: e => { e.style.transition = 'transform .3s, opacity .3s'; e.style.transform = 'scale(.3)'; e.style.opacity = '0'; setTimeout(() => e.remove(), 320); },
  }));
  await dragMatch(st, shuffle(keys).map(k => ({ html: blockOf(k), key: k })), targets, {
    onPick: p => Voice.say(SHAPES[p.key][0], 'zh', { interrupt: true }),
    onRight: p => Voice.say(`${SHAPES[p.key][0]}！`, 'zh', { interrupt: true }),
    onWrong: (p, t) => Voice.say(t ? `這是${SHAPES[t.key][0]}的洞喔` : '再試試看', 'zh', { interrupt: true }),
  });
  clearPrompt(st);
  await praise(st, '全部放進去了！');
  box.remove();
}

// 照藍圖蓋東西
async function shapeBuild(st, b, known) {
  const bp = `<svg viewBox="0 0 100 100" class="blueprint"><rect x="2" y="2" width="96" height="96" rx="8" fill="#E8F4FF" stroke="#3B2340" stroke-width="2"/>${b.parts.map(([k, x, y, r, rot]) => `<path d="${Art.shapePath(k, x, y, r)}" transform="rotate(${rot} ${x} ${y})" fill="#fff" stroke="#4DABF7" stroke-width="2" stroke-dasharray="4 3"/>`).join('')}</svg>`;
  const plan = actor(st, bp, 50, .5, 56);
  setPrompt(st, `用積木蓋一個${b.name} ${b.emo}`, () => Voice.say(`用積木蓋一個${b.name}`, 'zh', { interrupt: true }));
  await say(`我們用積木蓋一個${b.name}！`);
  const svgR = () => plan.querySelector('svg').getBoundingClientRect();
  const targets = b.parts.map(([k, x, y, r, rot]) => ({
    key: k,
    rect: () => { const q = svgR(); const s = q.width / 100; return { left: q.left + (x - r) * s, right: q.left + (x + r) * s, top: q.top + (y - r) * s, bottom: q.top + (y + r) * s }; },
    onFill: e => e.remove(),
    part: [k, x, y, r, rot],
  }));
  const extra = shuffle(known.filter(k => !b.parts.some(p => p[0] === k)))[0];
  const pieces = shuffle(b.parts.map(p => ({ html: blockOf(p[0]), key: p[0] })).concat(extra ? [{ html: blockOf(extra), key: 'x_' + extra }] : []));
  await dragMatch(st, pieces, targets, {
    onPick: p => Voice.say(SHAPES[p.key.replace('x_', '')][0], 'zh', { interrupt: true }),
    onRight: (p, t) => {
      const [k, x, y, r, rot] = t.part;
      plan.querySelector('svg').insertAdjacentHTML('beforeend', `<path d="${Art.shapePath(k, x, y, r)}" transform="rotate(${rot} ${x} ${y})" fill="${SHAPES[k][2]}" stroke="#3B2340" stroke-width="2"/>`);
      Voice.say(`${SHAPES[k][0]}！`, 'zh', { interrupt: true });
    },
    onWrong: () => Voice.say('形狀不一樣喔，再找找看', 'zh', { interrupt: true }),
  });
  clearPrompt(st);
  fxOn(st, plan, ['⭐', '✨', b.emo], 12);
  await praise(st, `蓋好${b.name}了！`);
  plan.remove();
}

// 找形狀
async function shapeQuiz(st, known) {
  const k = pick(known);
  const opts = shuffle([k, ...shuffle(known.filter(x => x !== k)).slice(0, 2)]);
  setPrompt(st, `哪一個是${SHAPES[k][0]}？`, () => Voice.say(`哪一個是${SHAPES[k][0]}？`, 'zh', { interrupt: true }));
  await say(`哪一個是${SHAPES[k][0]}？`);
  await askButtons(st, opts.map(v => ({ html: `<div style="width:20cqw">${blockOf(v)}</div>`, value: v, cls: 'wide' })), k, { onWrong: op => Voice.say(`這是${SHAPES[op.value][0]}喔`, 'zh', { interrupt: true }) });
  clearPrompt(st);
  await praise(st, `對！這是${SHAPES[k][0]}！`);
}

// ======================================================================
// 關卡：企鵝寶寶學大便（坐馬桶不可怕）
// ======================================================================
async function levelPoop(st, clears) {
  RUN.fixedStars = 3;
  const toilet = actor(st, Art.toilet(), 72, .4, 34);
  const pg = actor(st, Art.penguin(), 36, .62, 26, { cls: 'wiggle' });
  const me = actor(st, leyanSvg(), 12, .95, 28);
  RUN.cheer.push(me);
  const N = 8; let step = 0; const next = () => progress(st, step++, N);
  next();
  if (clears === 0) {
    await talk(st, 'penguin', '樂妍姐姐…我都把<b>便便大在尿布上</b>…');
    await talk(st, 'penguin', '因為馬桶好大，我怕會<b>掉下去</b>，沖水聲音也好大聲…');
    await talk(st, 'leyan', '不怕不怕！<b>樂妍陪你一起</b>，我們慢慢來！');
  } else await talk(st, 'penguin', '樂妍姐姐，我們再練習一次在馬桶大便！');
  // 1. 肚子咕嚕咕嚕
  setPrompt(st, '企鵝寶寶肚子咕嚕咕嚕，怎麼了？', () => Voice.say('企鵝寶寶肚子咕嚕咕嚕，他怎麼了？', 'zh', { interrupt: true }));
  await say('企鵝寶寶肚子咕嚕咕嚕，他怎麼了？');
  await askButtons(st, shuffle([{ html: '💩<small>想大便</small>', value: 'poop', cls: 'wide' }, { html: '🍚<small>肚子餓</small>', value: 'eat', cls: 'wide' }, { html: '😴<small>想睡覺</small>', value: 'sleep', cls: 'wide' }]), 'poop', { onWrong: () => Voice.say('不是喔，肚子咕嚕咕嚕，是想…？', 'zh', { interrupt: true }) });
  clearPrompt(st); pg.classList.remove('wiggle');
  await praise(st, '對！企鵝寶寶想大便了！');
  await talk(st, 'penguin', '我要大聲說：<b>「我要大便！」</b>然後去馬桶！');
  await talk(st, 'leyan', '想大便的時候，要<b>說出來</b>，不要大在尿布上喔！');
  // 2. 小馬桶座
  next();
  place(pg, 52, .5);
  setPrompt(st, '放什麼在馬桶上，就不會掉下去？', () => Voice.say('先放什麼在馬桶上，就不會掉下去？', 'zh', { interrupt: true }));
  await say('先放什麼在馬桶上，就不會掉下去呢？');
  await askButtons(st, shuffle([{ html: '🟣<small>小馬桶座</small>', value: 'seat', cls: 'wide' }, { html: '🧸<small>泰迪熊</small>', value: 'bear', cls: 'wide' }, { html: '🎈<small>氣球</small>', value: 'b', cls: 'wide' }]), 'seat');
  clearPrompt(st);
  setSvg(toilet, Art.toilet({ kidSeat: true })); fxOn(st, toilet, ['✨', '💖'], 8); Sound.magic();
  await praise(st, '放上小馬桶座，屁股剛剛好，不會掉下去！');
  // 3. 踩腳凳
  next();
  setPrompt(st, '腳要踩在哪裡比較好用力？', () => Voice.say('腳要踩在哪裡，比較好用力呢？', 'zh', { interrupt: true }));
  await say('腳要踩在哪裡，比較好用力呢？');
  await askButtons(st, shuffle([{ html: '🪜<small>踩腳凳</small>', value: 'stool', cls: 'wide' }, { html: '🫥<small>懸在空中</small>', value: 'air', cls: 'wide' }]), 'stool', { onWrong: () => Voice.say('腳懸在空中會怕怕的，要踩穩喔', 'zh', { interrupt: true }) });
  clearPrompt(st);
  const stl = actor(st, Art.stool(), 72, .47, 22);
  await praise(st, '腳踩在小凳子上，穩穩的！');
  // 4. 坐上去
  next();
  await sitOn(st, pg, toilet, { hipFrac: .86, w: 21 });
  stl.style.zIndex = +pg.style.zIndex + 2;
  await talk(st, 'penguin', '哇！<b>好穩喔</b>，一點都不可怕！');
  // 5. 放輕鬆：吹泡泡數數
  next();
  await talk(st, 'leyan', '大便需要一點時間，我們<b>吹泡泡</b>放輕鬆～');
  const bubs = range(1, 5).map(k => { const b = h('div', 'item', '🫧'); b.style.cssText = `position:absolute;left:${10 + k * 14}%;top:${16 + (k % 2) * 10}%;font-size:12cqw;cursor:pointer;animation:ptfloat 2s ease-in-out infinite alternate`; hud(st).appendChild(b); return b; });
  setPrompt(st, '點泡泡，數到 5', () => Voice.say('點泡泡，一起數到五', 'zh', { interrupt: true }));
  await say('點泡泡，一起數到五！');
  let c = 0;
  await new Promise(res => bubs.forEach(b => b.onclick = () => { if (b._ok) return; b._ok = 1; c++; Sound.pop(); fxOn(st, b, ['🫧'], 4); b.remove(); Voice.say(String(c), 'zh', { interrupt: true }); if (c === 5) setTimeout(res, 600); }));
  clearPrompt(st);
  // 6. 用力～嗯～
  next();
  await say('慢慢用力，嗯～');
  setPrompt(st, '按住：用力 嗯～', () => Voice.say('按住按鈕，一起用力，嗯～', 'zh', { interrupt: true }));
  await holdTask(st, '💪 按住：嗯～用力', 1600);
  clearPrompt(st);
  const popPoop = txt => { const e = h('div', 'poopPop', Art.poop() + '<b>' + txt + '</b>'); hud(st).appendChild(e); return e; };
  let pp = popPoop('噗通！');
  setTimeout(() => pp.classList.add('sink'), 1500); setTimeout(() => pp.remove(), 2200);
  Sound.pop(); Sound.tone(220, .3, 'sine', .3, .1, 120);
  await say('噗通！');
  stamp(st, 3);
  emote(pg, 'ex-joy ex-cheer', 1800);
  await talk(st, 'penguin', '我在<b>馬桶大便</b>了！我好棒！');
  // 7. 擦屁屁
  next();
  setPrompt(st, '大完便便要做什麼？', () => Voice.say('大完便便要做什麼？', 'zh', { interrupt: true }));
  await askButtons(st, shuffle([{ html: '🧻<small>擦屁屁</small>', value: 'wipe', cls: 'wide' }, { html: '🏃<small>馬上跑走</small>', value: 'run', cls: 'wide' }]), 'wipe');
  clearPrompt(st); fxOn(st, pg, ['🧻'], 4);
  await praise(st, '用衛生紙，從前面往後面擦乾淨！');
  // 8. 沖水跟便便說掰掰
  next();
  standUp(pg); place(pg, 46, .56, 26); stl.remove();
  await talk(st, 'leyan', '沖水聲音<b>很大聲</b>，可是不可怕！我們一起數 1、2、3！');
  await count123(st);
  Sound.flush(); fxOn(st, toilet, ['🌀', '💧', '🫧'], 12);
  pp = popPoop('掰掰～'); pp.classList.add('bye');

  await say('嘩啦啦～便便說：掰掰！我回家囉！');
  pp.remove();
  setPrompt(st, '跟便便揮手說掰掰', () => Voice.say('跟便便揮手說掰掰', 'zh', { interrupt: true }));
  await tapTask(st, '👋 便便掰掰！');
  clearPrompt(st);
  setSvg(me, leyanSvg({ pose: 'wave' })); emote(pg, 'ex-joy', 1500);
  await say('便便掰掰！');
  setSvg(me, leyanSvg());
  fxOn(st, pg, ['🫧', '🧼', '✨'], 10);
  await praise(st, '最後洗手手，洗得香香的！');
  progress(st, N, N);
  await talk(st, 'penguin', '我<b>不怕馬桶</b>了！樂妍姐姐也一起試試看好嗎？');
  await talk(st, 'leyan', '好！下次我也要<b>坐馬桶大便</b>！');
}

// ======================================================================
// 關卡：鵝鵝看醫生（先當醫生，再給醫生看）
// ======================================================================
const DOC_STEPS = [
  { tool: '🌡️', name: '體溫計', task: '量體溫', doc: '夾在手臂下面，涼涼的，<b>不會痛</b>！', fx: ['🌡️'] },
  { tool: '🩺', name: '聽診器', task: '聽心跳', doc: '聽診器涼涼的，咚咚咚，是心跳的聲音！', fx: ['💓'], heart: true },
  { tool: '🔦', name: '小手電筒', task: '看喉嚨', doc: '嘴巴張開說「啊～」，一下下就好！', fx: ['✨'], ah: true },
  { tool: '🔍', name: '耳朵鏡', task: '看耳朵', doc: '看看耳朵裡面，有一點點癢癢的，不會痛！', fx: ['👂'] },
  { tool: '💉', name: '打針', task: '打預防針', doc: '像<b>螞蟻咬一下</b>，數 1、2、3 就好了！', fx: ['⭐'], shot: true },
  { tool: '🩹', name: 'OK繃', task: '貼OK繃', doc: '貼上可愛的OK繃！', fx: ['🩹', '💖'] },
];
function heartbeat() { for (let i = 0; i < 3; i++) { Sound.tone(70, .12, 'sine', .4, i * .6); Sound.tone(60, .12, 'sine', .3, i * .6 + .18); } }

async function levelDoctor(st, clears) {
  RUN.fixedStars = 3;
  const N = DOC_STEPS.length * 2; let k = 0;
  // ---- 第一部分：樂妍當醫生，幫鵝鵝看病 ----
  const goose = actor(st, Art.goose({ sick: true, face: 'cry' }), 62, .5, 26);
  const me = actor(st, leyanSvg({ outfit: 'doctor', extra: 'stethoscope' }), 24, .86, 30);
  RUN.cheer.push(me);
  if (clears === 0) {
    await talk(st, 'goose', '咳咳…我<b>不舒服</b>…可是我好怕看醫生…');
    await talk(st, 'leyan', '別怕！<b>樂妍醫生</b>來幫你檢查！');
  } else await talk(st, 'goose', '樂妍醫生，我又有點不舒服了…');
  setSvg(goose, Art.goose({ sick: true }));
  for (const s of DOC_STEPS) {
    progress(st, k++, N);
    const others = shuffle(DOC_STEPS.filter(x => x !== s)).slice(0, 2);
    setPrompt(st, `現在要${s.task}，用哪一個？`, () => Voice.say(`現在要${s.task}，要用哪一個？`, 'zh', { interrupt: true }));
    await say(`現在要${s.task}，要用哪一個？`);
    await askButtons(st, shuffle([s, ...others]).map(x => ({ html: `${x.tool}<small>${x.name}</small>`, value: x.name, cls: 'wide' })), s.name, { onWrong: op => Voice.say(`這是${op.value}，現在要${s.task}喔`, 'zh', { interrupt: true }) });
    clearPrompt(st);
    place(me, 46, .62);
    fxOn(st, goose, s.fx, 6);
    if (s.heart) heartbeat();
    if (s.ah) { emote(goose, 'ex-joy', 1500); await say('啊～'); }
    if (s.shot) { await talk(st, 'leyan', '打針像螞蟻咬一下，我們一起數 1、2、3！'); await count123(st); await say('好了！一下就好了！'); }
    if (s.task === '量體溫') await say('三十七度半，有一點點發燒');
    await praise(st, `${s.task}完成！`);
    place(me, 24, .86);
  }
  setSvg(goose, Art.goose()); emote(goose, 'ex-joy ex-cheer', 1800);
  await talk(st, 'goose', '我好多了！謝謝樂妍醫生！<b>看醫生一點都不可怕</b>！');
  // ---- 第二部分：鵝鵝醫生幫樂妍檢查 ----
  await talk(st, 'goose', '換我當醫生！我來幫樂妍做<b>健康檢查</b>！');
  setSvg(goose, Art.goose({ doctor: true })); place(goose, 66, .5);
  setSvg(me, leyanSvg()); place(me, 34, .62);
  for (const s of DOC_STEPS) {
    progress(st, k++, N);
    await talk(st, 'goose', s.doc);
    fxOn(st, me, s.fx, 6);
    if (s.heart) { heartbeat(); await say('咚、咚、咚'); }
    if (s.ah) {
      setPrompt(st, '按住說「啊～」', () => Voice.say('按住按鈕，嘴巴張開說，啊', 'zh', { interrupt: true }));
      emote(me, 'ex-joy', 2500);
      await holdTask(st, '😮 按住：啊～', 1300); clearPrompt(st);
    } else if (s.shot) {
      emote(me, 'ex-oops', 1200);
      await count123(st, '勇敢數');
      emote(me, 'ex-joy ex-cheer', 1500);
      await say('好了！樂妍好勇敢，一點都不哭！');
    } else {
      await tapTask(st, '👍 好，準備好了！');
    }
    await praise(st, pick(['好勇敢！', '一點都不痛！', '樂妍好棒！']));
  }
  progress(st, N, N);
  await talk(st, 'goose', '檢查完畢，樂妍<b>非常健康</b>！送你一張勇敢貼紙！');
  stamp(st, 2);
  await talk(st, 'leyan', '看醫生<b>不可怕</b>！醫生是來<b>幫助我們</b>的！');
}
