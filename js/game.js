// ============ 樂妍的勇敢大冒險：主程式 ============
const app = document.getElementById('app');
const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const wait = ms => new Promise(r => setTimeout(r, ms));
const strip = s => String(s).replace(/<[^>]+>/g, '');

// ---------- 存檔 ----------
const SAVE_KEY = 'leyan-adventure-v1';
function defaults() {
  return {
    stamps: 0, xp: 0, levels: {}, owned: Object.keys(ITEMS).filter(k => ITEMS[k].own),
    wear: { hair: 'long', outfit: 'dress_flower', shoes: 'shoes_pink', acc: 'bow_pink', extra: 'none' },
    cal: [], unlockAll: false, mute: false, node: 0, fresh: [],
  };
}
let S;
try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(SAVE_KEY) || '{}')); } catch (e) { S = defaults(); }
window.S = S;
const save = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(S)); } catch (e) { } };
const lv = () => Math.min(10, 1 + Math.floor(S.xp / 5));
const clearsOf = id => (S.levels[id] && S.levels[id].clears) || 0;
const owns = id => S.owned.includes(id);
const valOf = id => ITEMS[id].val || id;
const leyanSvg = (o = {}) => Art.leyan(Object.assign({}, S.wear, o));
const todayKey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;

// ---------- 關卡清單 ----------
const LEVELS = [
  { id: 'numbers', name: '數字森林', guide: 'cloud', theme: '', isl: ['#7ED36B', '#9C6B45'], run: levelNumbers, items: ['explorer', 'starclip'] },
  { id: 'letters', name: 'ABC 城堡', guide: 'owl', theme: 'castle', isl: ['#C9B8FF', '#8E7BC8'], run: levelLetters, items: ['abc_tee', 'boots_yellow'] },
  { id: 'ocean', name: 'ㄅㄆㄇ海底', guide: 'shark', theme: 'ocean', isl: ['#8FD3FF', '#3E8FC0'], run: levelOcean, items: ['mermaid', 'shell'] },
  { id: 'colors', name: '彩虹花園', guide: 'bunny', theme: 'garden', isl: ['#FFC6DD', '#C98BA5'], run: levelColors, items: ['rainbow', 'balloon'] },
  { id: 'shapes', name: '形狀積木田', guide: 'xigua', theme: 'farm', isl: ['#9BE07A', '#3FBF4A'], run: levelShapes, items: ['melon', 't_blocks'] },
  { id: 'potty', name: '小豬上廁所', guide: 'pig', theme: 'bathroom', isl: ['#BFE2F2', '#7FAFC8'], run: levelPotty, items: ['bunny'] },
  { id: 'poop', name: '企鵝寶寶便便', guide: 'penguin', theme: 'bathroom', isl: ['#E6E8EE', '#A9ADB8'], run: levelPoop, items: ['bow_purple', 'teddy'] },
  { id: 'doctor', name: '鵝鵝看醫生', guide: 'goose', theme: 'clinic', isl: ['#C6EBDF', '#7FBFA8'], run: levelDoctor, items: ['doctor', 'stethoscope'] },
  { id: 'pacifier', name: '嘴嘴說再見', guide: 'zuizui', theme: 'nursery', isl: ['#FFE08A', '#C9A24A'], run: levelPacifier, items: ['crown', 'pajama_star'] },
];
const unlocked = i => true; // 所有關卡都可以自由選、重複玩

// ---------- 2.5D 舞台 ----------
const HZ = 40; // 地平線（場景見 scene.js）
const hud = st => st.querySelector('.hud');
function actor(st, html, x, d, w, o = {}) {
  const a = h('div', 'actor ' + (o.cls || ''));
  a.innerHTML = `<div class="shadow"></div><div class="sprite">${html}</div>` + (o.tag ? `<div class="tag">${o.tag}</div>` : '');
  st.querySelector('.world').appendChild(a);
  place(a, x, d, w);
  return a;
}
function place(a, x, d, w) {
  if (a._x != null && (a._x !== x || a._d !== d) && !a.classList.contains('deco')) emote(a, 'walk', 750);
  if (w != null) a._w = w;
  const sc = 0.55 + 0.5 * d;
  a.style.left = x + '%'; a.style.top = (HZ + d * 55) + '%'; a.style.width = (a._w * sc) + '%'; a.style.zIndex = Math.round(d * 100) + 20;
  a._x = x; a._d = d;
}
// 角色動作／表情：walk 走路、ex-joy 開心、ex-cheer 歡呼、ex-oops 糟糕、waving 揮手
function emote(list, cls, ms = 1400) {
  [].concat(list).forEach(a => { if (!a) return; const cs = cls.split(' '); a.classList.add(...cs); clearTimeout(a['_t' + cls]); a['_t' + cls] = setTimeout(() => a.classList.remove(...cs), ms); });
}
const stageActors = st => [...st.querySelectorAll('.world .actor:not(.deco)')].filter(a => a.querySelector('.ch'));
const leyanActor = st => { const c = st && st.querySelector('.world .ch-leyan'); return c && c.closest('.actor'); };
const oops = st => emote(leyanActor(st), 'ex-oops', 1100);
const setSvg = (a, html) => { a.querySelector('.sprite').innerHTML = html; };
function anim(a, cls, ms = 650) { a.classList.remove(cls); void a.offsetWidth; a.classList.add(cls); setTimeout(() => a.classList.remove(cls), ms); }

function fx(st, x, y, chars = ['⭐', '✨', '💖', '🌟'], n = 8) {
  for (let i = 0; i < n; i++) {
    const f = h('div', 'fx', pick(chars));
    const a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 90;
    f.style.left = x + 'px'; f.style.top = y + 'px';
    f.style.setProperty('--dx', Math.cos(a) * r + 'px'); f.style.setProperty('--dy', Math.sin(a) * r + 'px');
    st.appendChild(f); setTimeout(() => f.remove(), 1000);
  }
}
function fxOn(st, elm, chars, n) {
  const r = elm.getBoundingClientRect(), p = st.getBoundingClientRect();
  fx(st, r.left - p.left + r.width / 2, r.top - p.top + r.height / 2, chars, n);
}

// ---------- 關卡執行控制（按回家就中止） ----------
let RUN = null;
class Abort extends Error { }
function guard() { if (!RUN || RUN.dead) throw new Abort(); }
async function W(ms) { await wait(ms); guard(); }
async function say(t, lang, o) { await Voice.say(t, lang, o); guard(); }

function faceSvg(who) {
  if (who === 'leyan') return leyanSvg();
  if (who === 'moon') return '<div style="font-size:16cqw;text-align:center;line-height:1">🌙</div>';
  if (who === 'sun') return '<div style="font-size:16cqw;text-align:center;line-height:1">☀️</div>';
  if (who === 'zuizui') return Art.zuizui({ guardian: RUN && RUN.guardian });
  if (who === 'pig') return Art.pig({ pants: RUN && RUN.pigPants || 'diaper' });
  return Art.char(who);
}
async function talk(st, who, text, o = {}) {
  const t = h('div', 'talk');
  t.innerHTML = `<div class="face">${faceSvg(who)}</div><div class="bubble">${text}</div>`;
  hud(st).appendChild(t);
  const talkers = [t.querySelector('.ch'), ...st.querySelectorAll('.world .ch-' + who)].filter(Boolean);
  talkers.forEach(c => c.classList.add('talking'));
  let skip; const sk = new Promise(r => skip = r);
  t.onclick = () => { Voice.stop(); skip(); };
  await Promise.race([Voice.say(o.speak || strip(text), o.lang).then(() => wait(300)), sk]);
  talkers.forEach(c => c.classList.remove('talking'));
  t.remove(); guard();
}
function setPrompt(st, html, speakFn) {
  clearPrompt(st);
  const p = h('div', 'prompt', `<span>${html}</span><button>🔊</button>`);
  p.querySelector('button').onclick = () => { Voice.stop(); speakFn && speakFn(); };
  hud(st).appendChild(p);
}
const clearPrompt = st => { const p = st.querySelector('.prompt'); if (p) p.remove(); };

// 選擇題按鈕（答錯不扣分，只會晃一晃；錯兩次會提示正確答案）
function askButtons(st, options, correct, o = {}) {
  return new Promise(res => {
    const box = h('div', 'answers');
    let wrongs = 0, done = false;
    const btns = options.map(op => {
      const b = h('button', 'ans ' + (op.cls || ''), op.html);
      b.onclick = async () => {
        if (done) return;
        if (o.onTap) o.onTap(op);
        const ok = Array.isArray(correct) ? correct.includes(op.value) : op.value === correct;
        if (ok) { done = true; Sound.ding(); fxOn(st, b); await wait(250); box.remove(); res(op.value); }
        else {
          wrongs++; RUN.mistakes++; oops(st); Sound.wrong(); anim(b, 'no', 450);
          if (o.onWrong) o.onWrong(op); else Voice.say('再試試看！', 'zh', { interrupt: true });
          if (wrongs >= 2) btns.forEach((x, i) => { if (options[i].value === correct) x.classList.add('hint'); });
        }
      };
      box.appendChild(b); return b;
    });
    hud(st).appendChild(box);
  });
}

// 蓋獎勵章
function stamp(st, n = 1) {
  S.stamps += n; save();
  const s = h('div', 'stamp', '棒');
  st.appendChild(s); Sound.stamp();
  if (navigator.vibrate) navigator.vibrate(40);
  setTimeout(() => s.classList.add('fly'), 650);
  setTimeout(() => { s.remove(); refreshStamps(); }, 1250);
}
function refreshStamps() {
  document.querySelectorAll('.pill.stamps b').forEach(b => b.textContent = S.stamps);
  document.querySelectorAll('.pill.stamps').forEach(p => anim(p, 'bump', 400));
}
const stampPill = () => `<div class="pill stamps"><span class="stampico">棒</span><b>${S.stamps}</b></div>`;

async function praise(st, text, lang) {
  stamp(st);
  emote(stageActors(st), 'ex-joy ex-cheer', 1500);
  await say(text || pick(PRAISE), lang);
}

function progress(st, i, n) {
  const p = st.querySelector('.progress'); if (!p) return;
  p.classList.toggle('many', n > 8);
  p.innerHTML = range(1, n).map(k => `<i class="${k <= i ? 'on' : ''}"></i>`).join('');
}

// ============ 畫面：標題 ============
function screenTitle() {
  const st = makeStage('');
  app.replaceChildren(st);
  hud(st).appendChild(h('div', 'title', '<h1>樂妍的<br>勇敢大冒險</h1><h2>Leyan\'s Big Adventure</h2>'));
  actor(st, leyanSvg({ pose: 'wave' }), 50, .8, 46, { cls: 'bob' });
  actor(st, Art.cloud(), 20, .3, 30, { cls: 'bob' });
  actor(st, Art.pig({ pants: S.levels.potty ? 'brief' : 'diaper' }), 82, .45, 24, { cls: 'bob' });
  actor(st, Art.zuizui({ guardian: !!S.levels.pacifier }), 22, .6, 20, { cls: 'bob' });
  const b = h('button', 'bigbtn tapstart', '▶ 開始冒險');
  hud(st).appendChild(b);
  st.onclick = async () => {
    st.onclick = null;
    Sound.init(); Voice.unlock(); Parallax.ask(); Sound.fanfare();
    Voice.say('樂妍的勇敢大冒險，出發囉！');
    await wait(400);
    screenMap();
  };
}

// ============ 畫面：地圖 ============
// 9 個小島：由下往上（y 是在可捲動內容裡的 %，越上面越遠越小）
const NODES = [[30, 90, 1], [70, 81, .96], [30, 72, .92], [70, 63, .88], [30, 54, .84], [70, 45, .8], [30, 36, .76], [70, 27, .72], [46, 17, .68]];
function screenMap(focus) {
  RUN = null; Voice.stop();
  const st = makeStage('mapstage');
  st.classList.add('map');
  app.replaceChildren(st);
  // 可以上下捲動的地圖
  const scroller = h('div', 'mapscroll', '<div class="mapinner"></div>');
  st.querySelector('.world').appendChild(scroller);
  const world = scroller.firstChild;

  // 小路
  const pts = NODES.map(n => n[0] + ',' + n[1]).join(' ');
  world.insertAdjacentHTML('beforeend', `<svg class="pathsvg" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${pts}" fill="none" stroke="#FFF6D6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" stroke-dasharray="2 14"/></svg>`);

  let next = LEVELS.findIndex((L, i) => unlocked(i) && clearsOf(L.id) === 0);
  LEVELS.forEach((L, i) => {
    const [x, y, sc] = NODES[i];
    const open = unlocked(i), c = clearsOf(L.id);
    const n = h('div', 'node' + (open ? '' : ' locked') + (i === next ? ' next' : ''));
    n.style.left = x + '%'; n.style.top = y + '%'; n.style.width = (40 * sc) + '%'; n.style.zIndex = Math.round(sc * 100);
    const who = L.guide === 'pig' ? Art.pig({ pants: c ? 'brief' : 'diaper' }) : L.guide === 'zuizui' ? Art.zuizui({ guardian: c > 0 }) : Art.char(L.guide);
    const best = (S.levels[L.id] && S.levels[L.id].best) || 0;
    n.innerHTML = `<div class="isl">${Art.island(L.isl[0], L.isl[1])}</div><div class="who">${who}</div>${open ? '' : '<div class="lock">🔒</div>'}<div class="sign">${i + 1}. ${L.name}${c ? ` <span style="font-size:.8em">${'⭐'.repeat(best)}</span>` : ''}</div>`;
    n.onclick = () => enterLevel(i, n);
    world.appendChild(n);
  });

  // 樂妍站在地圖上
  const cur = Math.min(focus != null ? focus : S.node, LEVELS.length - 1);
  const me = h('div', 'me', `<div class="sprite">${leyanSvg()}</div>`);
  world.appendChild(me);
  const putMe = i => { const [x, y, sc] = NODES[i]; me.style.left = (x + 11 * sc) + '%'; me.style.top = (y + 2) + '%'; me.style.width = (14 * sc * (1 + lv() * .02)) + '%'; };
  putMe(cur); st._putMe = putMe; st._me = me;
  requestAnimationFrame(() => { scroller.scrollTop = world.offsetHeight * NODES[cur][1] / 100 - scroller.clientHeight * .55; });

  // 上方：等級＋獎勵章＋家長
  const tb = h('div', 'topbar');
  tb.innerHTML = `<div class="pill"><span style="width:9cqw;display:inline-block">${Art.leyan(Object.assign({}, S.wear, { extra: 'none' }))}</span><span>Lv${lv()}<br><small style="font-size:3cqw">${LV_TITLES[lv()]}</small></span></div><div style="flex:1"></div>${stampPill()}<button class="iconbtn" id="gear" style="font-size:5cqw;opacity:.6">⚙️</button>`;
  st.appendChild(tb);
  holdButton(tb.querySelector('#gear'), 1500, () => parentMenu(), () => toast('家長設定：請按住 2 秒'));

  // 下方選單
  const dock = h('div', 'dock');
  dock.innerHTML = [['👗', '衣櫃', screenWardrobe], ['🛍️', '商店', screenShop], ['🏠', '我的房間', screenRoom], ['📖', '學習卡', screenLearn], ['📅', '勇敢日曆', screenCalendar]]
    .map(([e, t], i) => `<button data-i="${i}">${e}<small>${t}</small></button>`).join('');
  const fns = [screenWardrobe, screenShop, screenRoom, screenLearn, screenCalendar];
  dock.querySelectorAll('button').forEach(b => b.onclick = () => { Sound.tap(); fns[+b.dataset.i](); });
  st.appendChild(dock);

  if (!S.seenMap) { S.seenMap = 1; save(); Voice.say('想去哪個小島都可以，點一下就出發！'); }
}

async function enterLevel(i, node) {
  const L = LEVELS[i];
  if (!unlocked(i)) { Sound.wrong(); anim(node, 'no', 450); Voice.say(`要先完成「${LEVELS[i - 1].name}」才能來這裡喔！`, 'zh', { interrupt: true }); return; }
  if (app._busy) return; app._busy = true;
  Sound.tap(); S.node = i; save();
  const st = app.querySelector('.stage');
  st._putMe(i); emote(st._me, 'walk', 900);
  Voice.say(L.name, 'zh', { interrupt: true });
  await wait(1100);
  app._busy = false;
  startLevel(L);
}

// ============ 關卡流程 ============
async function startLevel(L) {
  RUN = { dead: false, mistakes: 0, L, cheer: [] };
  const run = RUN;
  const st = makeStage(L.theme);
  app.replaceChildren(st);
  RUN.stage = st;
  const tb = h('div', 'topbar', `<button class="iconbtn home">🏠</button><div class="progress"></div>${stampPill()}`);
  tb.querySelector('.home').onclick = () => { run.dead = true; Voice.stop(); screenMap(); };
  st.appendChild(tb);
  // 隊友在後面幫忙加油
  const team = Object.keys(FRIENDS).filter(k => k !== L.guide && S.levels[levelOfFriend(k)]);
  shuffle(team).slice(0, 2).forEach((k, i) => RUN.cheer.push(actor(st, FRIENDS[k].svg(), i ? 92 : 8, .02, FRIENDS[k].w * .55, { cls: 'bob' })));
  camIntro(st); banner(st, LEVELS.indexOf(L) + 1, L.name);
  try {
    await W(1800);
    await L.run(st, clearsOf(L.id));
    await finishLevel(L);
  } catch (e) { if (!(e instanceof Abort)) { console.error(e); screenMap(); } }
}
const levelOfFriend = k => ({ cloud: 'numbers', owl: 'letters', bunny: 'colors', pig: 'potty', zuizui: 'pacifier', shark: 'ocean', xigua: 'shapes', penguin: 'poop', goose: 'doctor' })[k];

async function finishLevel(L) {
  const st = RUN.stage;
  const stars = RUN.fixedStars || (RUN.mistakes === 0 ? 3 : RUN.mistakes <= 3 ? 2 : 1);
  const first = clearsOf(L.id) === 0;
  const oldLv = lv();
  const rec = S.levels[L.id] = S.levels[L.id] || { clears: 0, best: 0 };
  rec.clears++; rec.best = Math.max(rec.best, stars);
  S.xp += stars; S.stamps += stars;
  save(); RUN = null;

  await modal({ title: '過關了！', html: `<div class="starsrow">${[1, 2, 3].map(k => `<span class="${k <= stars ? '' : 'off'}" style="animation-delay:${k * .2}s">⭐</span>`).join('')}</div>`, text: `再送你 <span class="stampico">棒</span> × ${stars} 個獎勵章！`, speak: `過關了！得到 ${stars} 顆星星，再送你 ${stars} 個獎勵章！` });
  refreshStamps();
  if (first) {
    const f = FRIENDS[L.guide];
    await modal({ title: '新朋友加入隊伍！', art: f.svg(), text: `<b>${f.name}</b> 加入了樂妍的隊伍！`, speak: `${f.name}加入了樂妍的隊伍！${f.line}` });
    for (const id of L.items) await giveItem(id, '過關禮物');
  } else {
    const f = FRIENDS[L.guide];
    await modal({ title: `${f.name} 升級了！`, art: f.svg(), text: `${f.name} 變成 Lv${rec.clears} 了！`, speak: `${f.name}變成 Lv${rec.clears} 了！` });
  }
  if (lv() > oldLv) await modal({ title: '樂妍升級了！', art: leyanSvg({ pose: 'wave' }), text: `Lv${lv()}　${LV_TITLES[lv()]}`, speak: `樂妍升級了！變成 ${LV_TITLES[lv()]}！` });
  if (L.id === 'pacifier' && first) await modal({ title: '給爸爸媽媽', emoji: '📅', text: '每天樂妍沒有用奶嘴，就到「勇敢日曆」貼一張貼紙。貼滿 3、7、14 天有特別禮物！', speak: '樂妍，每天沒有用嘴嘴，就請爸爸媽媽在勇敢日曆貼一張貼紙喔！' });
  const idx = LEVELS.indexOf(L);
  screenMap(idx);
  setTimeout(() => Voice.say('想再玩一次，還是去別的小島呢？'), 600);
}

async function giveItem(id, title = '得到新東西') {
  if (owns(id)) return;
  S.owned.push(id); S.fresh.push(id); save();
  const it = ITEMS[id];
  const art = it.cat === 'toy' ? null : leyanSvg({ [it.cat]: valOf(id) });
  const r = await modal({ title, art, emoji: art ? null : it.icon, text: `${it.icon} ${it.name}`, speak: `得到了${it.name}！`, btn: '好棒！', btn2: it.cat === 'toy' ? null : '馬上穿上' });
  if (r === 2) { S.wear[it.cat] = valOf(id); save(); }
}

function modal({ title, art, emoji, html, text, speak, btn = '好棒！', btn2 }) {
  return new Promise(res => {
    const m = h('div', 'reward');
    m.innerHTML = `<div class="box"><div class="rays"></div><h3>${title}</h3>${art ? `<div class="art">${art}</div>` : ''}${emoji ? `<div class="art emoji">${emoji}</div>` : ''}${html || ''}<p>${text || ''}</p><button class="bigbtn b1">${btn}</button>${btn2 ? `<div style="height:4cqw"></div><button class="bigbtn blue b2">${btn2}</button>` : ''}</div>`;
    app.appendChild(m); Sound.fanfare();
    setTimeout(() => Voice.say(speak || strip(text), 'zh', { interrupt: true }), 300);
    const close = v => { Sound.tap(); Voice.stop(); m.remove(); res(v); };
    m.querySelector('.b1').onclick = () => close(1);
    if (btn2) m.querySelector('.b2').onclick = () => close(2);
  });
}
function toast(t) { const e = h('div', 'toast', t); app.appendChild(e); setTimeout(() => e.remove(), 1600); }
function holdButton(btn, ms, onDone, onShort) {
  let tm, start;
  const fill = h('div', 'fill'); btn.classList.add('holdbtn'); btn.appendChild(fill);
  const down = e => { e.preventDefault(); start = Date.now(); fill.style.transition = `width ${ms}ms linear`; fill.style.width = '100%'; tm = setTimeout(() => { up(); onDone(); }, ms); };
  const up = () => { clearTimeout(tm); fill.style.transition = 'none'; fill.style.width = '0'; if (start && Date.now() - start < ms && onShort) onShort(); start = 0; };
  btn.addEventListener('pointerdown', down); btn.addEventListener('pointerup', up); btn.addEventListener('pointerleave', () => { clearTimeout(tm); fill.style.transition = 'none'; fill.style.width = '0'; start = 0; });
}

// ============ 關卡 1：數字森林 ============
function numCard(n) {
  const col = ['#FF6B6B', '#FF922B', '#FAB005', '#51CF66', '#4DABF7', '#9775FA', '#F783AC'][n % 7];
  if (n <= 10) {
    const [ic, t] = NUM_MN[n];
    const icon = ic === 'PIG' ? `<div style="width:22cqw">${Art.pig()}</div>` : ic;
    return { html: `<div class="big" style="color:${col}">${n}</div><div class="pic">${icon}</div><div class="txt">${t}</div>`, speak: t.replace(/^(\d+)/, '$1，$1') };
  }
  const frame = (k, cls) => `<div class="tenframe ${cls}">${range(1, 10).map(i => `<i class="${i <= k ? 'on' : ''}"></i>`).join('')}</div>`;
  return { html: `<div class="big" style="color:${col}">${n}</div><div>${frame(10, '')}${frame(n - 10, 'b')}</div><div class="txt">${n} 是 10 和 ${n - 10}</div>`, speak: `${n}，${n} 是 10 和 ${n - 10}` };
}
function nearOptions(n, max, k = 3) {
  const s = new Set([n]);
  const cands = shuffle(range(Math.max(1, n - 3), Math.min(max, n + 3)).filter(x => x !== n));
  if (n === 6 && max >= 9) cands.unshift(9); if (n === 9) cands.unshift(6);
  if (n > 10 && n - 10 !== n) cands.push(n - 10);
  for (const c of cands) { if (s.size >= k) break; s.add(c); }
  while (s.size < k) s.add(rand(1, Math.max(max, k + 1)));
  return shuffle([...s]);
}

async function levelNumbers(st, clears) {
  const max = [5, 10, 15, 20][Math.min(clears, 3)];
  const guide = actor(st, Art.cloud(), 22, .12, 32, { cls: 'bob' });
  const me = actor(st, leyanSvg(), 88, 1, 24, { cls: 'bob' });
  RUN.cheer.push(guide, me);
  if (clears === 0) { await talk(st, 'cloud', '樂妍你好！我是<b>小雲朵</b>。'); await talk(st, 'cloud', '我們一起來認識數字吧！'); }
  else await talk(st, 'cloud', `歡迎回來！這次我們挑戰到 <b>${max}</b>！`);
  const lo = clears === 0 ? 1 : Math.max(1, max - 9);
  const teach = shuffle(range(lo, max));
  const cntMax = [5, 10, 15, 20][Math.min(clears, 3)], cntMin = [1, 3, 5, 8][Math.min(clears, 3)];
  const N = 6;
  for (let i = 0; i < N; i++) {
    progress(st, i, N);
    if (i % 2 === 0) await numTeachFind(st, teach[(i / 2) % teach.length], max);
    else await numCount(st, rand(cntMin, cntMax));
  }
  progress(st, N, N);
  await talk(st, 'cloud', '你好會數數喔！我們過關了！');
}

async function numTeachFind(st, n, max) {
  const c = numCard(n);
  const card = h('div', 'card', c.html);
  hud(st).appendChild(card); setFocus(st, true);
  await say(c.speak);
  await W(500); card.remove(); setFocus(st, false);
  const opts = nearOptions(n, max);
  const ask = () => Voice.say(`${n} 在哪裡呢？`, 'zh', { interrupt: true });
  setPrompt(st, `找到 <b style="font-size:8cqw">${n}</b>`, ask);
  const isl = opts.map((v, k) => {
    const a = actor(st, `${Art.island(pick(['#7ED36B', '#FFC6DD', '#C9B8FF', '#FFE08A']), '#9C6B45')}<div class="num">${v}</div>`, [16, 46, 76][k], .38, 32, { cls: 'choice tappable' });
    a._v = v; return a;
  });
  await say(`${n} 在哪裡呢？點一下 ${n}！`);
  let wrongs = 0;
  await new Promise(res => isl.forEach(a => a.onclick = () => {
    if (a._v === n) { Sound.ding(); fxOn(st, a); anim(a, 'jump'); isl.forEach(b => b.onclick = null); res(); }
    else { wrongs++; RUN.mistakes++; oops(st); Sound.wrong(); anim(a, 'shake', 450); Voice.say(`這是 ${a._v}，再找找 ${n}！`, 'zh', { interrupt: true }); if (wrongs >= 2) isl.find(b => b._v === n).classList.add('glow'); }
  }));
  clearPrompt(st);
  await praise(st, `${pick(PRAISE)}這是 ${n}！`);
  await W(300); isl.forEach(a => a.remove());
}

async function numCount(st, n) {
  const [emo, name] = pick(COUNT_ITEMS);
  setPrompt(st, `數一數 ${emo} 有幾個？`, () => Voice.say(`數一數，有幾個${name}？`, 'zh', { interrupt: true }));
  const cols = n <= 5 ? n : 5, rows = Math.ceil(n / cols);
  const items = [];
  for (let k = 0; k < n; k++) {
    const r = Math.floor(k / cols), c = k % cols;
    const inRow = Math.min(cols, n - r * cols);
    const x = 44 + (c - (inRow - 1) / 2) * 15 + rand(-2, 2);
    const d = rows === 1 ? .4 : .08 + r * (.52 / Math.max(1, rows - 1));
    const a = actor(st, `<div class="item">${emo}</div>`, x, d, 14, { cls: 'tappable' });
    items.push(a);
  }
  await say(`數一數，有幾個${name}？一個一個點點看！`);
  let cnt = 0;
  await new Promise(res => items.forEach(a => a.onclick = () => {
    if (a._done) return; a._done = 1; cnt++;
    a.querySelector('.item').insertAdjacentHTML('beforeend', `<div class="cnt">${cnt}</div>`);
    a.querySelector('.item').style.position = 'relative';
    Sound.pop(); anim(a, 'jump');
    Voice.say(String(cnt), 'zh', { interrupt: true });
    if (cnt === n) setTimeout(res, 700);
  }));
  await say('總共有幾個呢？');
  const opts = nearOptions(n, 20);
  await askButtons(st, opts.map(v => ({ html: v, value: v })), n, { onWrong: op => Voice.say(`不是 ${op.value} 喔，再數數看`, 'zh', { interrupt: true }) });
  clearPrompt(st);
  await praise(st, `對！有 ${n} 個${name}！`);
  items.forEach(a => a.remove());
}

// ============ 關卡 2：ABC 城堡 ============
async function levelLetters(st, clears) {
  const ALL = Object.keys(LETTERS);
  const SETS = ['ABCDEF', 'GHIJKL', 'MNOPQR', 'STUVWX', 'YZ'];
  let set = clears < 5 ? SETS[clears].split('') : shuffle(ALL).slice(0, 6);
  if (set.length < 6) set = set.concat(shuffle(ALL.filter(x => !set.includes(x))).slice(0, 6 - set.length));
  const seen = ALL.slice(0, Math.max(6, ALL.indexOf(set[set.length - 1]) + 1));
  const guide = actor(st, Art.owl(), 20, .15, 26, { cls: 'bob' });
  const me = actor(st, leyanSvg(), 80, .9, 34, { cls: 'bob' });
  RUN.cheer.push(guide, me);
  if (clears === 0) { await talk(st, 'owl', '我是<b>貓頭鷹博士</b>！'); await talk(st, 'owl', '我們一起來認識英文字母 <b>ABC</b>！'); }
  else await talk(st, 'owl', `歡迎回來！今天學 <b>${set.join(' ')}</b>！`);
  const N = set.length;
  for (let i = 0; i < N; i++) {
    progress(st, i, N);
    const L = set[i], [emo, word, zh] = LETTERS[L];
    const card = h('div', 'card', `<div class="big" style="color:${pick(['#FF6B6B', '#4DABF7', '#51CF66', '#9775FA', '#FF922B'])}">${L}<span style="font-size:.55em"> ${L.toLowerCase()}</span></div><div class="pic">${emo}</div><div class="txt">${L} is for ${word}</div><div class="sub">${zh}</div>`);
    hud(st).appendChild(card); setFocus(st, true);
    await say(`${L}.`, 'en'); await say(`${L} is for ${word}.`, 'en'); await say(zh);
    await W(300); card.remove(); setFocus(st, false);
    // 氣球
    const choices = shuffle([L, ...shuffle(seen.filter(x => x !== L)).slice(0, clears === 0 ? 2 : 3)]);
    const ask = () => { Voice.say(`Find ${L}!`, 'en', { interrupt: true }); };
    setPrompt(st, `找到 <b style="font-size:8cqw">${L}</b> 的氣球`, ask);
    const lanes = shuffle([6, 30, 54, 76]);
    const cols = shuffle(['#FF6B6B', '#4DABF7', '#51CF66', '#9775FA', '#FF922B', '#F783AC']);
    const bs = choices.map((v, k) => {
      const b = h('div', 'balloon', Art.balloon(cols[k], v));
      const dur = 11 + Math.random() * 3;
      b.style.left = lanes[k] + '%'; b.style.animationDuration = dur + 's'; b.style.animationDelay = (-dur * (.25 + k * .13)) + 's';
      b._v = v; hud(st).appendChild(b); return b;
    });
    await say(`Find ${L}!`, 'en'); await say(`找到 ${L} 的氣球！`);
    let wrongs = 0;
    await new Promise(res => bs.forEach(b => b.onclick = () => {
      if (b._v === L) { Sound.pop(); fxOn(st, b, ['🎉', '⭐', emo], 10); b.classList.add('popped'); bs.forEach(x => x.onclick = null); res(); }
      else { wrongs++; RUN.mistakes++; oops(st); Sound.wrong(); Voice.say(`This is ${b._v}.`, 'en', { interrupt: true }); b.style.filter = 'brightness(.8)'; setTimeout(() => b.style.filter = '', 400); if (wrongs >= 2) bs.find(x => x._v === L).style.filter = 'drop-shadow(0 0 3cqw #FFE066)'; }
    }));
    clearPrompt(st);
    await praise(st, `Great! ${L}!`, 'en');
    await W(300); bs.forEach(b => b.remove());
  }
  progress(st, N, N);
  await talk(st, 'owl', 'Wonderful！你記住好多字母了！');
}

// ============ 關卡 3：彩虹花園（拖曳配對顏色） ============
async function levelColors(st, clears) {
  const guide = actor(st, Art.bunny(), 16, .1, 22, { cls: 'bob' });
  RUN.cheer.push(guide);
  if (clears === 0) { await talk(st, 'bunny', '我是<b>彩虹兔</b>！花園裡的東西都亂掉了！'); await talk(st, 'bunny', '把東西放進<b>一樣顏色</b>的籃子裡好嗎？'); }
  else await talk(st, 'bunny', '花園又亂掉了，再幫我一次吧！');
  const palette = clears === 0 ? COLORS.slice(0, 4) : COLORS;
  const N = 4;
  for (let r = 0; r < N; r++) {
    progress(st, r, N);
    const cs = shuffle(palette).slice(0, 3);
    const per = (r < 2 && clears === 0) ? 1 : 2;
    const baskets = cs.map((c, k) => { const a = actor(st, Art.basket(c.c), [20, 50, 80][k], .72, 32, { cls: 'tappable', tag: c.zh }); a._c = c; return a; });
    const things = shuffle(cs.flatMap(c => shuffle(c.items).slice(0, per).map(it => ({ c, it }))));
    await say(cs.map(c => c.zh).join('、') + '的籃子');
    if (r === 0) await say('把東西拖到一樣顏色的籃子裡！');
    setPrompt(st, '放進一樣顏色的籃子', () => Voice.say('把東西放進一樣顏色的籃子裡', 'zh', { interrupt: true }));
    let left = things.length, selected = null;
    await new Promise(res => {
      const drop = (elm, basket) => {
        if (!basket) { goHome(elm); return; }
        const t = elm._t;
        if (basket._c === t.c) {
          Sound.ding(); anim(basket, 'jump'); fxOn(st, basket, ['⭐', '✨', t.it[0]], 6);
          Voice.say(`${t.c.zh}！`, 'zh', { interrupt: true }).then(() => Voice.say(t.c.en, 'en'));
          elm.remove(); left--; selected = null;
          if (left === 0) setTimeout(res, 900);
        } else {
          RUN.mistakes++; oops(st); Sound.wrong(); anim(basket, 'shake', 450);
          Voice.say(`這是${basket._c.zh}的籃子，${t.it[1]}是${t.c.zh}喔`, 'zh', { interrupt: true });
          goHome(elm);
        }
      };
      const goHome = elm => { elm.classList.add('back'); elm.style.left = elm._hx; elm.style.top = elm._hy; setTimeout(() => elm.classList.remove('back'), 360); };
      const hit = (x, y) => baskets.find(b => { const q = b.getBoundingClientRect(); return x > q.left - 15 && x < q.right + 15 && y > q.top - 30 && y < q.bottom + 15; });
      things.forEach((t, k) => {
        const e = h('div', 'drag', t.it[0]); e._t = t;
        const cols = Math.min(things.length, 3), row = Math.floor(k / 3), col = k % 3;
        e._hx = (16 + col * 27 + (row ? 13 : 0)) + '%'; e._hy = (26 + row * 13) + '%';
        if (things.length <= 3) e._hx = (16 + k * 27) + '%';
        e.style.left = e._hx; e.style.top = e._hy;
        hud(st).appendChild(e);
        let sx, sy, ox, oy, moved;
        e.addEventListener('pointerdown', ev => {
          ev.preventDefault(); e.setPointerCapture(ev.pointerId);
          const r = e.getBoundingClientRect(); ox = ev.clientX - r.left; oy = ev.clientY - r.top; sx = ev.clientX; sy = ev.clientY; moved = false;
          e.classList.add('lift'); Sound.tap();
          Voice.say(`${t.c.zh}的${t.it[1]}`, 'zh', { interrupt: true });
        });
        e.addEventListener('pointermove', ev => {
          if (!e.classList.contains('lift')) return;
          if (Math.abs(ev.clientX - sx) + Math.abs(ev.clientY - sy) > 8) moved = true;
          const p = hud(st).getBoundingClientRect();
          e.style.left = (ev.clientX - p.left - ox) + 'px'; e.style.top = (ev.clientY - p.top - oy) + 'px';
        });
        e.addEventListener('pointerup', ev => {
          e.classList.remove('lift');
          if (!moved) { goHome(e); selected = e; document.querySelectorAll('.drag').forEach(x => x.style.outline = ''); e.style.outline = '1cqw dashed #FF7EB3'; e.style.borderRadius = '30%'; return; }
          drop(e, hit(ev.clientX, ev.clientY));
        });
      });
      baskets.forEach(b => b.onclick = () => { if (selected && selected.isConnected) drop(selected, b); });
    });
    clearPrompt(st);
    await praise(st, pick(['顏色全部放對了！', '花園變漂亮了！', '你是顏色小天才！']));
    baskets.forEach(b => b.remove());
  }
  progress(st, N, N);
  await talk(st, 'bunny', '謝謝樂妍！花園變成彩虹花園了！');
}

// ============ 關卡 4：小豬上廁所 ============
async function levelPotty(st, clears) {
  RUN.pigPants = 'diaper'; RUN.fixedStars = 3;
  const toilet = actor(st, Art.toilet(), 74, .42, 34);
  const pig = actor(st, Art.pig(), 36, .62, 30, { cls: 'wiggle' });
  const me = actor(st, leyanSvg(), 12, .92, 30);
  RUN.cheer.push(me);
  if (clears === 0) {
    await talk(st, 'pig', '樂妍姐姐！我也想當<b>大孩子</b>，不要再包尿布了！');
    await talk(st, 'pig', '可是…我不知道怎麼自己上廁所，你可以教我嗎？');
  } else await talk(st, 'pig', '樂妍姐姐，我們再練習一次上廁所！');
  setPrompt(st, '小豬扭來扭去，他怎麼了？', () => Voice.say('小豬扭來扭去，他怎麼了？', 'zh', { interrupt: true }));
  await say('小豬扭來扭去，他怎麼了？');
  const q0 = shuffle([{ html: '💦<small>想尿尿</small>', value: 'pee', cls: 'wide', say: '想尿尿' }, { html: '🍚<small>肚子餓</small>', value: 'eat', cls: 'wide', say: '肚子餓' }, { html: '😴<small>想睡覺</small>', value: 'sleep', cls: 'wide', say: '想睡覺' }]);
  await askButtons(st, q0, 'pee', { onWrong: op => Voice.say(`不是${op.say}喔，小豬扭來扭去…`, 'zh', { interrupt: true }) });
  clearPrompt(st); pig.classList.remove('wiggle');
  await praise(st, '對！小豬想尿尿了！');
  await talk(st, 'pig', '我想尿尿！我要大聲說：<b>「我要上廁所！」</b>');
  await talk(st, 'leyan', '想尿尿的時候，要<b>說出來</b>喔！');
  const N = POTTY_STEPS.length;
  for (let i = 0; i < N; i++) {
    progress(st, i, N);
    const step = POTTY_STEPS[i];
    const others = shuffle(POTTY_STEPS.filter(s => s !== step && POTTY_STEPS.indexOf(s) > i).concat(POTTY_STEPS.filter((s, k) => k < i))).slice(0, clears === 0 ? 1 : 2);
    const opts = shuffle([step, ...others]).map(s => ({ html: `${s.e}<small>${s.t}</small>`, value: s.t, cls: 'wide' }));
    setPrompt(st, '接下來要做什麼？', () => Voice.say('接下來要做什麼呢？', 'zh', { interrupt: true }));
    await say(i === 0 ? '要先做什麼呢？' : '接下來要做什麼呢？');
    await askButtons(st, opts, step.t, { onWrong: op => Voice.say(`${op.value}？還不是現在喔`, 'zh', { interrupt: true }) });
    clearPrompt(st);
    // 動作
    if (i === 0) place(pig, 60, .5);
    if (i === 1) { RUN.pigPants = 'none'; setSvg(pig, Art.pig({ pants: 'none' })); }
    if (i === 2) await sitOn(st, pig, toilet, { hipFrac: .84, w: 22 });
    if (i === 3) { fxOn(st, toilet, ['💧', '💦'], 8); await say('噓～噓～'); }
    if (i === 4) fxOn(st, pig, ['🧻'], 4);
    if (i === 5) { Sound.flush(); fxOn(st, toilet, ['🌀', '💧', '🫧'], 10); }
    if (i === 6) { standUp(pig); place(pig, 56, .55, 30); RUN.pigPants = 'brief'; setSvg(pig, Art.pig({ pants: 'brief' })); }
    if (i === 7) fxOn(st, pig, ['🫧', '🧼', '✨'], 10);
    await praise(st, `對！${step.t}！`);
  }
  progress(st, N, N);
  place(pig, 50, .6); anim(pig, 'jump');
  await talk(st, 'pig', '我學會了！我穿<b>大孩子內褲</b>了！謝謝樂妍姐姐！');
  await talk(st, 'leyan', '樂妍也是大孩子，想尿尿要<b>說出來</b>！');
}

// ============ 關卡 5：嘴嘴說再見（戒奶嘴） ============
async function levelPacifier(st, clears) {
  RUN.fixedStars = 3;
  const run = RUN;
  // --- 場景 1：小寶寶在哭 ---
  const me = actor(st, leyanSvg(), 14, .92, 30);
  const zz = actor(st, Art.zuizui(), 36, .86, 20, { cls: 'bob' });
  RUN.cheer.push(me);
  if (clears === 0) {
    await talk(st, 'zuizui', '樂妍！我是<b>嘴嘴</b>，你還是小寶寶的時候，我就陪著你了。');
    await talk(st, 'zuizui', '現在樂妍已經<b>五歲</b>了，是<b>大姐姐</b>了！');
  } else await talk(st, 'zuizui', '樂妍！我從小寶寶那裡回來看你囉！');
  const babies = [[24, .25, '#FFD6E5'], [54, .4, '#D6EBFF'], [82, .22, '#E6FFD6']].map(([x, d, c]) => { const a = actor(st, Art.baby({ face: 'cry', color: c }), x, d, 30, { cls: 'wiggle tappable' }); a._c = c; return a; });
  Sound.wrong();
  await talk(st, 'zuizui', '你聽！小寶寶在哭…<b>小寶寶比樂妍更需要我</b>呢！');
  setPrompt(st, '點一下哭哭的寶寶', () => Voice.say('點一下哭哭的寶寶，讓嘴嘴去安慰他', 'zh', { interrupt: true }));
  await say('點一下哭哭的寶寶，讓嘴嘴去安慰他！');
  let left = 3;
  await new Promise(res => babies.forEach(b => b.onclick = async () => {
    if (b._ok || run.busy) return; b._ok = 1; run.busy = 1;
    place(zz, b._x - 10, b._d + .08); await wait(800);
    setSvg(b, Art.baby({ color: b._c })); b.classList.remove('wiggle'); anim(b, 'jump'); fxOn(st, b, ['💖', '✨'], 6);
    stamp(st);
    await Voice.say(pick(['寶寶不哭了！', '寶寶笑了！', '嘴嘴好會照顧寶寶！']), 'zh', { interrupt: true });
    place(zz, 36, .86); run.busy = 0;
    if (--left === 0) res();
  }));
  clearPrompt(st);
  await talk(st, 'zuizui', '你看，寶寶們好需要我。');
  await talk(st, 'leyan', '樂妍是大姐姐了，<b>嘴嘴可以去照顧小寶寶</b>！');

  // --- 場景 2：晚上睡覺魔法 ---
  const st2 = makeStage('night'); st2.appendChild(st.querySelector('.topbar')); app.replaceChildren(st2); RUN.stage = st2; st = st2;
  progress(st, 1, 3);
  actor(st, Art.bed(), 62, .55, 62);
  const me2 = actor(st, leyanSvg({ outfit: 'pajama_star', extra: 'none' }), 24, .78, 30);
  const cl = actor(st, Art.cloud(), 82, .1, 30, { cls: 'bob tappable' });
  RUN.cheer = [me2];
  await talk(st, 'moon', '晚安時間到了。沒有嘴嘴，樂妍也會用<b>睡覺魔法</b>喔！');
  // 魔法 1：抱小雲朵
  setPrompt(st, '魔法 1：抱抱小雲朵', () => Voice.say('點一下小雲朵，抱抱它', 'zh', { interrupt: true }));
  await say('第一個魔法：點一下小雲朵，抱抱它！');
  await new Promise(res => cl.onclick = () => { cl.onclick = null; res(); });
  place(cl, 38, .8, 26); fxOn(st, cl, ['💖', '💕'], 8); Sound.magic();
  clearPrompt(st);
  await praise(st, '軟綿綿，好舒服～');
  // 魔法 2：數星星
  setPrompt(st, '魔法 2：數星星', () => Voice.say('點星星，數到五', 'zh', { interrupt: true }));
  await say('第二個魔法：一起數星星，數到五！');
  const stars = [[14, 14], [34, 8], [52, 18], [70, 10], [86, 22]].map(([x, y]) => { const s = h('div', 'item', '⭐'); s.style.cssText = `position:absolute;left:${x}%;top:${y + 8}%;font-size:12cqw;transition:transform .3s;filter:grayscale(.6) brightness(.8)`; hud(st).appendChild(s); return s; });
  let c = 0;
  await new Promise(res => stars.forEach(s => s.onclick = () => {
    if (s._ok) return; s._ok = 1; c++;
    s.style.filter = 'drop-shadow(0 0 2cqw #FFE066)'; s.style.transform = 'scale(1.3)'; Sound.pop();
    Voice.say(String(c), 'zh', { interrupt: true });
    if (c === 5) setTimeout(res, 700);
  }));
  clearPrompt(st);
  await praise(st, '一、二、三、四、五，眼睛想睡覺了～');
  // 魔法 3：深呼吸
  setPrompt(st, '魔法 3：深呼吸', () => Voice.say('按住泡泡吸氣，放開吐氣', 'zh', { interrupt: true }));
  await say('第三個魔法：深呼吸！按住泡泡吸氣，放開吐氣。');
  const bub = h('div', '', '🫧');
  bub.style.cssText = 'position:absolute;left:50%;bottom:8%;width:34cqw;height:34cqw;margin-left:-17cqw;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#BDE6FF 60%,#8CCBFF);display:grid;place-items:center;font-size:14cqw;transition:transform 2s ease;box-shadow:0 0 0 1cqw #fff;touch-action:none;z-index:500';
  hud(st).appendChild(bub);
  const lab = h('div', 'pill', '呼吸 0 / 3'); lab.style.cssText += ';position:absolute;left:50%;bottom:calc(8% + 38cqw);transform:translateX(-50%);z-index:500'; hud(st).appendChild(lab);
  let breaths = 0;
  await new Promise(res => {
    let t0 = 0;
    bub.onpointerdown = e => { e.preventDefault(); t0 = Date.now(); bub.style.transform = 'scale(1.5)'; Voice.say('吸～', 'zh', { interrupt: true }); };
    bub.onpointerup = bub.onpointerleave = () => {
      if (!t0) return; const ok = Date.now() - t0 > 700; t0 = 0;
      bub.style.transform = 'scale(1)';
      if (!ok) { Voice.say('慢慢按久一點喔', 'zh', { interrupt: true }); return; }
      breaths++; lab.textContent = `呼吸 ${breaths} / 3`; Voice.say('呼～', 'zh', { interrupt: true }); Sound.magic();
      if (breaths >= 3) { bub.onpointerdown = null; setTimeout(res, 900); }
    };
  });
  bub.remove(); lab.remove(); clearPrompt(st);
  await praise(st, '好放鬆喔～');
  // 睡著 → 早上
  setSvg(me2, leyanSvg({ outfit: 'pajama_star', extra: 'none', face: 'sleep' }));
  setSvg(cl, Art.cloud({ face: 'sleep' }));
  const z = h('div', 'zzz', 'Z z z'); z.style.left = '28%'; z.style.top = '42%'; hud(st).appendChild(z);
  await say('樂妍睡著了…');
  await W(2200);
  z.remove(); st.classList.add('morning'); Sound.fanfare();
  await W(1200);
  setSvg(me2, leyanSvg({ outfit: 'pajama_star', extra: 'none', pose: 'wave' })); anim(me2, 'jump');
  await talk(st, 'sun', '早安！樂妍<b>沒有用嘴嘴</b>，自己睡著了！<b>好勇敢！</b>');
  stamp(st, 2);

  // --- 場景 3：說再見 ---
  const st3 = makeStage('garden'); st3.appendChild(st.querySelector('.topbar')); app.replaceChildren(st3); RUN.stage = st3; st = st3;
  progress(st, 2, 3);
  const me3 = actor(st, leyanSvg(), 30, .85, 34);
  RUN.guardian = true;
  const zz3 = actor(st, Art.zuizui({ guardian: true }), 66, .6, 24, { cls: 'bob' });
  RUN.cheer = [me3];
  Sound.magic();
  if (clears === 0) {
    await talk(st, 'zuizui', '樂妍，謝謝你陪我這麼久。我要去<b>照顧小寶寶</b>了！');
    await talk(st, 'zuizui', '我會變成<b>寶寶守護天使</b>，一直幫你加油喔！');
  } else await talk(st, 'zuizui', '我要回去照顧小寶寶了！樂妍要繼續勇敢喔！');
  setPrompt(st, '跟嘴嘴說再見', () => Voice.say('跟嘴嘴說再見', 'zh', { interrupt: true }));
  await say('跟嘴嘴說再見吧！');
  const r = await askButtons(st, [{ html: '👋<small>揮手再見</small>', value: 'wave', cls: 'wide' }, { html: '😘<small>送個飛吻</small>', value: 'kiss', cls: 'wide' }], ['wave', 'kiss']);
  clearPrompt(st);
  setSvg(me3, leyanSvg({ pose: 'wave' }));
  await say(r === 'wave' ? '嘴嘴，再見！' : '啾～嘴嘴再見！');
  zz3.classList.add('flyaway'); place(zz3, 90, -.9, 10); fxOn(st, zz3, ['💖', '⭐', '✨'], 12); Sound.magic();
  await W(2600);
  progress(st, 3, 3);
  await talk(st, 'leyan', '我是<b>勇敢的大姐姐</b>！');
}

// ============ 畫面：衣櫃 ============
function sourceText(id) {
  const it = ITEMS[id];
  if (it.lv) return `完成「${LEVELS.find(L => L.id === it.lv).name}」就可以拿到喔！`;
  if (it.price) return `去商店用 ${it.price} 個獎勵章就可以買喔！`;
  if (it.cal) return `勇敢日曆貼滿 ${it.cal} 天就可以拿到喔！`;
  return '';
}
function backBar(st, title) {
  const tb = h('div', 'topbar', `<button class="iconbtn">⬅️</button><div class="pill">${title}</div><div style="flex:1"></div>${stampPill()}`);
  tb.querySelector('button').onclick = () => { Sound.tap(); screenMap(); };
  st.appendChild(tb);
}
function screenWardrobe() {
  const st = makeStage('garden'); app.replaceChildren(st);
  backBar(st, '👗 衣櫃');
  const me = actor(st, leyanSvg(), 50, .08, 50, { cls: 'bob' });
  me.style.top = '50%';
  const panel = h('div', 'panel', '<div class="tabs"></div><div class="grid"></div>');
  st.appendChild(panel);
  let cat = 'outfit';
  const draw = () => {
    panel.querySelector('.tabs').innerHTML = CATS.map(([k, t]) => `<button data-k="${k}" class="${k === cat ? 'on' : ''}">${t}</button>`).join('');
    panel.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { Sound.tap(); cat = b.dataset.k; draw(); });
    const ids = Object.keys(ITEMS).filter(k => ITEMS[k].cat === cat);
    const g = panel.querySelector('.grid'); g.innerHTML = '';
    ids.forEach(id => {
      const it = ITEMS[id], o = owns(id);
      const sl = h('div', 'slot' + (o ? '' : ' locked') + (S.wear[cat] === valOf(id) ? ' on' : '') + (S.fresh.includes(id) ? ' new' : ''), `${it.icon}<small>${it.name}</small>`);
      sl.onclick = () => {
        if (!o) { Sound.wrong(); Voice.say(`${it.name}，${sourceText(id)}`, 'zh', { interrupt: true }); return; }
        S.wear[cat] = valOf(id); S.fresh = S.fresh.filter(x => x !== id); save();
        Sound.magic(); setSvg(me, leyanSvg()); emote(me, 'ex-joy ex-cheer', 1300); fxOn(st, me, ['✨', '💖'], 6);
        Voice.say(`${it.name}，好漂亮！`, 'zh', { interrupt: true }); draw();
      };
      g.appendChild(sl);
    });
  };
  draw();
  Voice.say('想穿什麼呢？');
}

// ============ 畫面：商店（用獎勵章買東西） ============
function screenShop() {
  const st = makeStage('castle'); app.replaceChildren(st);
  backBar(st, '🛍️ 商店');
  const me = actor(st, leyanSvg(), 28, .1, 58, { cls: 'bob' }); me.style.top = '50%';
  const keeper = actor(st, Art.owl(), 80, .02, 22, { cls: 'bob' }); keeper.style.top = '30%';
  const panel = h('div', 'panel', '<div class="tabs"></div><div class="grid"></div>');
  st.appendChild(panel);
  let tab = 'wear', sel = null;
  const draw = () => {
    panel.querySelector('.tabs').innerHTML = [['wear', '👗 衣服飾品'], ['toy', '🧸 玩具']].map(([k, t]) => `<button data-k="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('');
    panel.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { Sound.tap(); tab = b.dataset.k; sel = null; draw(); preview(); });
    const ids = Object.keys(ITEMS).filter(k => ITEMS[k].price && (tab === 'toy' ? ITEMS[k].cat === 'toy' : ITEMS[k].cat !== 'toy')).sort((a, b) => ITEMS[a].price - ITEMS[b].price);
    const g = panel.querySelector('.grid'); g.innerHTML = '';
    ids.forEach(id => {
      const it = ITEMS[id];
      const sl = h('div', 'slot' + (owns(id) ? ' owned' : '') + (sel === id ? ' on' : ''), `${it.icon}<small>${it.name}</small><div class="price">${it.price} 棒</div>`);
      sl.onclick = () => { Sound.tap(); sel = id; draw(); preview(); ask(id); };
      g.appendChild(sl);
    });
  };
  const preview = () => {
    const bb = st.querySelector('.buybar'); if (bb) bb.remove();
    if (!sel) { setSvg(me, leyanSvg()); return; }
    const it = ITEMS[sel];
    if (it.cat !== 'toy') setSvg(me, leyanSvg({ [it.cat]: valOf(sel) }));
    else setSvg(me, leyanSvg() + `<div style="position:absolute;right:-10%;bottom:0;font-size:16cqw">${it.icon}</div>`);
    if (owns(sel)) return;
    const can = S.stamps >= it.price;
    const bar = h('div', 'buybar', `<button class="bigbtn ${can ? 'green' : 'gray'}">${can ? `買！用 ${it.price} 個章` : `還差 ${it.price - S.stamps} 個章`}</button>`);
    bar.querySelector('button').onclick = () => buy(sel);
    st.appendChild(bar);
  };
  const ask = id => {
    const it = ITEMS[id];
    if (owns(id)) return Voice.say(`${it.name}，你已經有了喔！`, 'zh', { interrupt: true });
    if (S.stamps >= it.price) Voice.say(`${it.name}，要 ${it.price} 個獎勵章，要買嗎？`, 'zh', { interrupt: true });
    else Voice.say(`${it.name}要 ${it.price} 個獎勵章，還差 ${it.price - S.stamps} 個。去闖關賺獎勵章吧！`, 'zh', { interrupt: true });
  };
  const buy = async id => {
    const it = ITEMS[id];
    if (S.stamps < it.price) { Sound.wrong(); ask(id); return; }
    const bb = st.querySelector('.buybar'); if (bb) bb.remove();
    // 一個一個數獎勵章（練習數數）
    const pill = st.querySelector('.pill.stamps b');
    if (it.price <= 10) {
      for (let k = 1; k <= it.price; k++) { S.stamps--; pill.textContent = S.stamps; Sound.coin(); await Voice.say(String(k), 'zh', { interrupt: true, rate: 1.2 }); }
    } else { S.stamps -= it.price; pill.textContent = S.stamps; Sound.coin(); }
    save();
    await giveItem(id, '買到了！');
    sel = null; draw(); preview(); refreshStamps();
  };
  draw();
  Voice.say(`歡迎光臨！你有 ${S.stamps} 個獎勵章，想買什麼呢？`);
}

// ============ 畫面：我的房間（隊伍＋玩具） ============
function screenRoom() {
  const st = makeStage('nursery'); app.replaceChildren(st);
  backBar(st, '🏠 我的房間');
  const me = actor(st, leyanSvg({ pose: 'wave' }), 50, .78, 38, { cls: 'bob tappable', tag: `樂妍 Lv${lv()}` });
  me.onclick = () => { emote(me, 'ex-joy ex-cheer', 1300); Voice.say(`我是樂妍，${LV_TITLES[lv()]}！`, 'zh', { interrupt: true }); };
  const spots = [[18, .5], [82, .5], [28, .22], [72, .22], [50, .08]];
  let k = 0;
  const joined = Object.keys(FRIENDS).filter(f => S.levels[levelOfFriend(f)]);
  joined.forEach(f => {
    const [x, d] = spots[k++], F = FRIENDS[f];
    const a = actor(st, F.svg(), x, d, F.w, { cls: 'bob tappable', tag: `${F.name} Lv${clearsOf(levelOfFriend(f))}` });
    a.onclick = () => { emote(a, 'ex-joy ex-cheer', 1300); Sound.pop(); Voice.say(F.line, 'zh', { interrupt: true }); };
  });
  // 還在等關卡的新朋友：灰灰的站在後面，點了會自我介紹
  const soonSpots = [[15, .02], [38, -.03], [62, -.03], [85, .02]];
  Object.keys(FRIENDS).filter(f => FRIENDS[f].soon).forEach((f, i) => {
    const [x, d] = soonSpots[i % soonSpots.length], F = FRIENDS[f];
    const a = actor(st, F.svg(), x, d, F.w * .9, { cls: 'bob tappable soon', tag: `${F.name}・等待中` });
    a.onclick = () => { a.classList.remove('soon'); emote(a, 'ex-joy waving', 1500); Sound.pop(); Voice.say(F.line + '新關卡快要來囉！', 'zh', { interrupt: true }); setTimeout(() => a.classList.add('soon'), 1600); };
  });
  const toys = Object.keys(ITEMS).filter(id => ITEMS[id].cat === 'toy' && owns(id));
  const tspots = [[10, .9], [90, .9], [8, .66], [92, .66], [40, .36], [60, .36], [6, .3], [94, .3], [40, .05], [60, .05]];
  toys.forEach((id, i) => {
    const [x, d] = tspots[i % tspots.length];
    const a = actor(st, `<div class="toyitem">${ITEMS[id].icon}</div>`, x, d, 16, { cls: 'tappable' });
    a.onclick = () => { anim(a, 'jump'); Sound.pop(); Voice.say(ITEMS[id].name, 'zh', { interrupt: true }); };
  });
  const msg = joined.length ? `好朋友 ${joined.length} 個，玩具 ${toys.length} 個！` : '去闖關交朋友吧！';
  const p = h('div', 'pill', msg); p.style.cssText += ';position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 4cqw);transform:translateX(-50%);z-index:500;white-space:nowrap';
  st.appendChild(p);
  Voice.say(msg);
}

// ============ 畫面：學習卡 ============
function screenLearn() {
  const st = makeStage(''); app.replaceChildren(st); st.classList.add('learn');
  backBar(st, '📖 學習卡');
  const me = actor(st, leyanSvg(), 50, .1, 40, { cls: 'bob' }); me.style.top = '50%';
  const panel = h('div', 'panel', '<div class="tabs"></div><div class="grid"></div>'); panel.style.top = '45%';
  st.appendChild(panel);
  let tab = 'num';
  const draw = () => {
    panel.querySelector('.tabs').innerHTML = [['num', '🔢 1-20'], ['abc', '🔤 ABC'], ['zy', 'ㄅㄆㄇ'], ['shape', '🔷 形狀']].map(([k, t]) => `<button data-k="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('');
    panel.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { Sound.tap(); tab = b.dataset.k; draw(); });
    const g = panel.querySelector('.grid'); g.innerHTML = '';
    const list = tab === 'num' ? range(1, 20) : tab === 'abc' ? Object.keys(LETTERS) : tab === 'zy' ? ZHUYIN.map(z => z[0]) : SHAPE_ORDER;
    list.forEach(v => {
      const sl = h('div', 'slot' + (tab === 'zy' ? ' zy' : ''), tab === 'shape' ? `<div style="width:70%">${blockOf(v)}</div><small>${SHAPES[v][0]}</small>` : String(v));
      sl.style.color = ['#FF6B6B', '#FF922B', '#FAB005', '#51CF66', '#4DABF7', '#9775FA', '#F783AC'][list.indexOf(v) % 7];
      sl.onclick = () => showCard(v, tab);
      g.appendChild(sl);
    });
  };
  const showCard = async (v, tab) => {
    Sound.tap(); Voice.stop();
    const old = st.querySelector('.card'); if (old) old.remove();
    let html, speak;
    if (tab === 'zy') ({ html, speak } = zyCard(zyOf(v)));
    else if (tab === 'shape') { html = `<div style="width:42cqw;margin:0 auto">${blockOf(v)}</div><div class="txt">${SHAPES[v][0]}</div><div class="sub">${SHAPES[v][1]}</div>`; speak = SHAPES[v][0]; }
    else if (typeof v === 'number') ({ html, speak } = numCard(v));
    else { const [e, w, zh] = LETTERS[v]; html = `<div class="big">${v}<span style="font-size:.55em"> ${v.toLowerCase()}</span></div><div class="pic">${e}</div><div class="txt">${v} is for ${w}</div><div class="sub">${zh}</div>`; }
    const c = h('div', 'card', html + '<div class="sub">（點一下關閉）</div>'); c.style.zIndex = 900;
    setFocus(st, true);
    c.onclick = () => { Voice.stop(); c.remove(); setFocus(st, false); };
    st.appendChild(c);
    if (tab === 'shape') { await Voice.say(speak); Voice.say(SHAPES[v][1], 'en'); }
    else if (tab === 'zy' || typeof v === 'number') Voice.say(speak);
    else { await Voice.say(`${v}.`, 'en'); await Voice.say(`${v} is for ${LETTERS[v][1]}.`, 'en'); Voice.say(LETTERS[v][2]); }
  };
  draw();
}

// ============ 畫面：勇敢日曆（現實生活戒奶嘴） ============
function screenCalendar(kind = 'paci') {
  const P = kind === 'paci'
    ? { key: 'cal', who: () => Art.zuizui({ guardian: !!S.levels.pacifier }), what: '沒用奶嘴', icon: '🌟', btn: '爸媽按住：今天沒用奶嘴 ✓', intro: '勇敢日曆！每天沒有用嘴嘴，就請爸爸媽媽貼一張貼紙！', done: n => `好勇敢！已經 ${n} 天沒有用嘴嘴了！送你兩個獎勵章！`, bonus: 2 }
    : { key: 'cal2', who: () => Art.penguin(), what: '在馬桶大便', icon: '💩', btn: '爸媽按住：今天馬桶便便 ✓', intro: '馬桶便便日曆！樂妍在馬桶大便，就請爸爸媽媽貼一張貼紙！', done: n => `太棒了！樂妍在馬桶大便了！已經 ${n} 次了！送你三個獎勵章！`, bonus: 3 };
  if (!S[P.key]) S[P.key] = [];
  const st = makeStage('nursery'); app.replaceChildren(st);
  backBar(st, '📅 勇敢日曆');
  const zz = actor(st, P.who(), 22, .02, 30, { cls: 'bob' }); zz.style.top = '30%';
  const me = actor(st, leyanSvg({ pose: 'wave' }), 68, .02, 40, { cls: 'bob' }); me.style.top = '42%';
  const panel = h('div', 'panel'); panel.style.top = '40%'; panel.style.overflowY = 'auto';
  st.appendChild(panel);
  const draw = () => {
    const list = S[P.key];
    const now = new Date(), y = now.getFullYear(), m = now.getMonth();
    const first = new Date(y, m, 1).getDay(), days = new Date(y, m + 1, 0).getDate();
    const total = list.length, got = list.includes(todayKey());
    const ms = kind === 'paci'
      ? Object.keys(ITEMS).filter(k => ITEMS[k].cal).sort((a, b) => ITEMS[a].cal - ITEMS[b].cal).map(k => `<div class="${owns(k) ? '' : total >= ITEMS[k].cal ? 'got' : 'no'}">${ITEMS[k].icon}<small>${ITEMS[k].cal} 天${owns(k) ? ' ✔' : ''}</small></div>`)
      : [3, 7, 14].map(n => `<div class="${total >= n ? 'got' : 'no'}">🏅<small>${n} 次${total >= n ? ' ✔' : ''}</small></div>`);
    panel.innerHTML = `<div class="tabs" style="justify-content:center"><button data-k="paci" class="${kind === 'paci' ? 'on' : ''}">🍼 嘴嘴</button><button data-k="poop" class="${kind === 'poop' ? 'on' : ''}">🚽 馬桶便便</button></div>
      <div style="text-align:center;font-weight:900;font-size:5cqw;padding-top:1cqw">${m + 1} 月　已經 <span style="color:#FF6FA5;font-size:7cqw">${total}</span> ${kind === 'paci' ? '天' : '次'}${P.what}！</div>
      <div class="milestones">${ms.join('')}</div>
      <div class="cal">${['日', '一', '二', '三', '四', '五', '六'].map(d => `<b>${d}</b>`).join('')}${'<span></span>'.repeat(first)}${range(1, days).map(d => { const k = `${y}-${m + 1}-${d}`; return `<i data-k="${k}" class="${list.includes(k) ? 'got' : ''} ${d === now.getDate() ? 'today' : ''}">${list.includes(k) ? P.icon : d}</i>`; }).join('')}</div>
      <div style="padding:2cqw 4cqw 4cqw">${got ? '<div class="pill" style="justify-content:center">今天的貼紙貼好了！繼續加油 💪</div>' : `<button class="bigbtn green" id="addday">${P.btn}</button>`}</div>`;
    panel.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { Sound.tap(); screenCalendar(b.dataset.k); });
    const btn = panel.querySelector('#addday');
    if (btn) holdButton(btn, 1500, () => addDay(todayKey()), () => toast('請爸爸媽媽按住 2 秒'));
    // 家長長按某天可補貼/撕掉
    panel.querySelectorAll('.cal i').forEach(c => holdButton(c, 1200, () => { const k = c.dataset.k; if (S[P.key].includes(k)) { S[P.key] = S[P.key].filter(x => x !== k); save(); draw(); } else addDay(k); }));
  };
  const addDay = async k => {
    if (!S[P.key].includes(k)) S[P.key].push(k);
    save(); Sound.fanfare(); fxOn(st, me, ['🌟', '⭐', '💖', P.icon], 14); emote(me, 'ex-joy ex-cheer', 1600);
    stamp(st, P.bonus);
    draw();
    await Voice.say(P.done(S[P.key].length));
    if (kind === 'paci') for (const id of Object.keys(ITEMS).filter(id => ITEMS[id].cal && S.cal.length >= ITEMS[id].cal && !owns(id))) await giveItem(id, `勇敢 ${ITEMS[id].cal} 天的禮物！`);
    else if ([3, 7, 14].includes(S.cal2.length)) { stamp(st, 5); await modal({ title: '馬桶小英雄！', art: Art.penguin(), text: `在馬桶大便 ${S.cal2.length} 次！再送 5 個獎勵章！`, speak: `樂妍是馬桶小英雄！已經在馬桶大便 ${S.cal2.length} 次了！` }); }
    draw();
  };
  draw();
  Voice.say(P.intro);
}

// ============ 家長設定 ============
function parentMenu() {
  const m = h('div', 'parent', `<div class="box"><h3>⚙️ 家長設定</h3>
    <button id="p_snd">${S.mute ? '🔇 聲音：關' : '🔊 聲音：開'}</button>
    <button id="p_give">🎁 送 5 個獎勵章（現實生活表現好時）</button>
    <button id="p_reset" class="danger">🗑️ 重新開始（清除進度）</button>
    <button id="p_close">關閉</button></div>`);
  app.appendChild(m);
  const $ = id => m.querySelector('#' + id);
  $('p_snd').onclick = () => { S.mute = !S.mute; save(); Voice.stop(); m.remove(); parentMenu(); };
  $('p_give').onclick = () => { m.remove(); screenMap(); stamp(app.querySelector('.stage'), 5); Voice.say('爸爸媽媽送你 5 個獎勵章！'); };
  $('p_reset').onclick = () => { if (confirm('確定要清除所有進度嗎？')) { localStorage.removeItem(SAVE_KEY); location.reload(); } };
  $('p_close').onclick = () => m.remove();
}

// ============ 開始 ============
document.body.insertAdjacentHTML('afterbegin', Art.globalDefs());
Voice.init();
Parallax.init();
// 隨機眨眼
setInterval(() => { const all = document.querySelectorAll('.ch'); if (!all.length) return; const c = all[Math.floor(Math.random() * all.length)]; c.classList.add('blinking'); setTimeout(() => c.classList.remove('blinking'), 160); }, 500);
screenTitle();
