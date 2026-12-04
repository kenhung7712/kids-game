// ============ 遊戲資料 ============
const ITEMS = {
  // 衣服
  dress_flower: { cat: 'outfit', name: '紅花洋裝', icon: '👗', own: 1 },
  plaid: { cat: 'outfit', name: '格子洋裝', icon: '🧡', own: 1 },
  explorer: { cat: 'outfit', name: '探險家吊帶褲', icon: '🎒', lv: 'numbers' },
  abc_tee: { cat: 'outfit', name: 'ABC T恤', icon: '👕', lv: 'letters' },
  rainbow: { cat: 'outfit', name: '彩虹裙', icon: '🌈', lv: 'colors' },
  pajama_star: { cat: 'outfit', name: '星星睡衣', icon: '🌙', lv: 'pacifier' },
  princess: { cat: 'outfit', name: '粉紅公主裙', icon: '👸', price: 12 },
  big_sister: { cat: 'outfit', name: '大姐姐洋裝', icon: '💜', cal: 7 },
  mermaid: { cat: 'outfit', name: '美人魚裙', icon: '🧜', lv: 'ocean' },
  melon: { cat: 'outfit', name: '西瓜洋裝', icon: '🍉', lv: 'shapes' },
  doctor: { cat: 'outfit', name: '小醫生白袍', icon: '🥼', lv: 'doctor' },
  strawberry: { cat: 'outfit', name: '草莓洋裝', icon: '🍓', price: 8 },
  raincoat: { cat: 'outfit', name: '黃色雨衣', icon: '🧥', price: 8 },
  sailor: { cat: 'outfit', name: '水手服', icon: '⚓', price: 10 },
  denim: { cat: 'outfit', name: '牛仔吊帶褲', icon: '👖', price: 10 },
  ballet: { cat: 'outfit', name: '芭蕾舞裙', icon: '🩰', price: 12 },
  winter: { cat: 'outfit', name: '紅色冬天裙', icon: '❄️', price: 12 },
  // 髮型
  long: { cat: 'hair', name: '長頭髮', icon: '👧', own: 1 },
  braids: { cat: 'hair', name: '雙辮子', icon: '🪢', own: 1 },
  buns: { cat: 'hair', name: '包包頭', icon: '🍡', price: 5 },
  ponytail: { cat: 'hair', name: '高馬尾', icon: '🎀', price: 5 },
  pigtails: { cat: 'hair', name: '雙馬尾', icon: '💁', price: 5 },
  bob: { cat: 'hair', name: '短髮妹妹頭', icon: '💇', price: 5 },
  curly: { cat: 'hair', name: '捲捲長髮', icon: '🌀', price: 6 },
  // 頭飾
  acc_none: { cat: 'acc', name: '不戴', icon: '🚫', own: 1, val: 'none' },
  bow_pink: { cat: 'acc', name: '粉紅蝴蝶結', icon: '🎀', own: 1 },
  starclip: { cat: 'acc', name: '星星髮夾', icon: '⭐', lv: 'numbers' },
  flower: { cat: 'acc', name: '小紅花', icon: '🌺', price: 4 },
  bunny: { cat: 'acc', name: '兔耳朵', icon: '🐰', lv: 'potty' },
  tiara: { cat: 'acc', name: '公主皇冠', icon: '💎', price: 8 },
  crown: { cat: 'acc', name: '勇敢金皇冠', icon: '👑', lv: 'pacifier' },
  shell: { cat: 'acc', name: '貝殼髮夾', icon: '🐚', lv: 'ocean' },
  bow_purple: { cat: 'acc', name: '紫色蝴蝶結', icon: '💜', lv: 'poop' },
  heart_clip: { cat: 'acc', name: '愛心髮夾', icon: '💗', price: 3 },
  headband: { cat: 'acc', name: '粉紅髮箍', icon: '🩷', price: 4 },
  cat_ears: { cat: 'acc', name: '貓耳朵', icon: '🐱', price: 6 },
  sunglasses: { cat: 'acc', name: '愛心太陽眼鏡', icon: '😎', price: 6 },
  flower_crown: { cat: 'acc', name: '花環', icon: '💐', price: 8 },
  unicorn: { cat: 'acc', name: '獨角獸角', icon: '🦄', price: 10 },
  // 鞋子
  shoes_pink: { cat: 'shoes', name: '粉紅鞋', icon: '🩰', own: 1 },
  shoes_white: { cat: 'shoes', name: '白皮鞋', icon: '👞', price: 4 },
  boots_yellow: { cat: 'shoes', name: '黃色雨鞋', icon: '🥾', lv: 'letters' },
  shoes_glitter: { cat: 'shoes', name: '亮晶晶鞋', icon: '✨', cal: 14 },
  sneakers: { cat: 'shoes', name: '藍色球鞋', icon: '👟', price: 5 },
  red_shoes: { cat: 'shoes', name: '紅色皮鞋', icon: '👠', price: 5 },
  ballet_shoes: { cat: 'shoes', name: '芭蕾舞鞋', icon: '🩰', price: 6, val: 'ballet' },
  // 配件
  extra_none: { cat: 'extra', name: '不拿', icon: '🚫', own: 1, val: 'none' },
  balloon: { cat: 'extra', name: '紅氣球', icon: '🎈', lv: 'colors' },
  wand: { cat: 'extra', name: '魔法棒', icon: '🪄', cal: 3 },
  cape: { cat: 'extra', name: '超人披風', icon: '🦸', price: 10 },
  wings: { cat: 'extra', name: '仙子翅膀', icon: '🧚', price: 15 },
  stethoscope: { cat: 'extra', name: '聽診器', icon: '🩺', lv: 'doctor' },
  teddy: { cat: 'extra', name: '抱抱熊', icon: '🧸', lv: 'poop' },
  lollipop: { cat: 'extra', name: '棒棒糖', icon: '🍭', price: 3 },
  umbrella: { cat: 'extra', name: '粉紅雨傘', icon: '☂️', price: 6 },
  // 玩具
  t_teddy: { cat: 'toy', name: '泰迪熊', icon: '🧸', price: 3 },
  t_ball: { cat: 'toy', name: '皮球', icon: '⚽', price: 3 },
  t_yoyo: { cat: 'toy', name: '溜溜球', icon: '🪀', price: 4 },
  t_paint: { cat: 'toy', name: '畫畫組', icon: '🎨', price: 5 },
  t_kite: { cat: 'toy', name: '風箏', icon: '🪁', price: 6 },
  t_train: { cat: 'toy', name: '小火車', icon: '🚂', price: 8 },
  t_piano: { cat: 'toy', name: '小鋼琴', icon: '🎹', price: 10 },
  t_castle: { cat: 'toy', name: '城堡', icon: '🏰', price: 12 },
  t_unicorn: { cat: 'toy', name: '獨角獸', icon: '🦄', price: 15 },
  t_carousel: { cat: 'toy', name: '旋轉木馬', icon: '🎠', price: 20 },
  t_blocks: { cat: 'toy', name: '積木組', icon: '🧱', lv: 'shapes' },
};
const CATS = [['outfit', '👗 衣服'], ['hair', '💇 髮型'], ['acc', '🎀 頭飾'], ['shoes', '👟 鞋子'], ['extra', '✨ 配件']];

const FRIENDS = {
  cloud: { name: '小雲朵', line: '軟綿綿～抱抱我就不怕黑了！', svg: () => Art.cloud(), w: 30 },
  owl: { name: '貓頭鷹博士', line: 'A B C D，學英文好好玩！', svg: () => Art.owl(), w: 24 },
  bunny: { name: '彩虹兔', line: '紅橙黃綠藍紫，我最喜歡彩虹了！', svg: () => Art.bunny(), w: 22 },
  pig: { name: '小豬', line: '我是大孩子了，想尿尿我會說！', svg: () => Art.pig({ pants: S.levels.potty ? 'brief' : 'diaper' }), w: 24 },
  zuizui: { name: '嘴嘴天使', line: '我在照顧小寶寶，也一直幫樂妍加油喔！', svg: () => Art.zuizui({ guardian: !!S.levels.pacifier }), w: 22 },
  // 新朋友
  xigua: { name: '喜瓜瓜', line: '我是喜瓜瓜！圓滾滾、甜滋滋的西瓜熊！', svg: () => Art.xigua(), w: 26 },
  goose: { name: '鵝鵝醫生', line: '鵝鵝鵝！看醫生一點都不可怕喔！', svg: () => Art.goose({ doctor: !!S.levels.doctor }), w: 24 },
  penguin: { name: '企鵝寶寶', line: '我是企鵝寶寶，我最喜歡我的蝴蝶結！', svg: () => Art.penguin(), w: 22 },
  shark: { name: '鯊鯊', line: '我是鯊鯊！我的牙齒很可愛，不會咬人喔！', svg: () => Art.shark(), w: 24 },
};

const NUM_MN = {
  1: ['✏️', '1 像鉛筆細又長'], 2: ['🦆', '2 像小鴨水上游'], 3: ['👂', '3 像耳朵聽聲音'],
  4: ['⛵', '4 像帆船迎風飄'], 5: ['🪝', '5 像秤鉤來買菜'], 6: ['PIG', '6 像大肚子圓滾滾'],
  7: ['🦯', '7 像拐杖彎彎頭'], 8: ['⛄', '8 像雪人胖嘟嘟'], 9: ['🎈', '9 像氣球飛上天'], 10: ['✏️🥚', '10 像鉛筆加雞蛋'],
};
const COUNT_ITEMS = [['🍎', '蘋果'], ['🦆', '小鴨'], ['⭐', '星星'], ['🐟', '小魚'], ['🌸', '花朵'], ['🍓', '草莓'], ['🐞', '瓢蟲'], ['🧁', '杯子蛋糕']];

const LETTERS = {
  A: ['🍎', 'Apple', '蘋果'], B: ['🐻', 'Bear', '熊'], C: ['🐱', 'Cat', '貓咪'], D: ['🐶', 'Dog', '小狗'], E: ['🐘', 'Elephant', '大象'],
  F: ['🐟', 'Fish', '魚'], G: ['🍇', 'Grapes', '葡萄'], H: ['🎩', 'Hat', '帽子'], I: ['🍦', 'Ice cream', '冰淇淋'], J: ['🧃', 'Juice', '果汁'],
  K: ['🪁', 'Kite', '風箏'], L: ['🦁', 'Lion', '獅子'], M: ['🌙', 'Moon', '月亮'], N: ['👃', 'Nose', '鼻子'], O: ['🍊', 'Orange', '橘子'],
  P: ['🐷', 'Pig', '小豬'], Q: ['👸', 'Queen', '皇后'], R: ['🐰', 'Rabbit', '兔子'], S: ['☀️', 'Sun', '太陽'], T: ['🌳', 'Tree', '樹'],
  U: ['☂️', 'Umbrella', '雨傘'], V: ['🎻', 'Violin', '小提琴'], W: ['🍉', 'Watermelon', '西瓜'], X: ['🦊', 'Fox', '狐狸'], Y: ['🪀', 'Yo-yo', '溜溜球'], Z: ['🦓', 'Zebra', '斑馬'],
};

const COLORS = [
  { zh: '紅色', en: 'Red', c: '#FF6B6B', items: [['🍎', '蘋果'], ['🍓', '草莓'], ['🌹', '玫瑰'], ['🚒', '消防車']] },
  { zh: '黃色', en: 'Yellow', c: '#FFD43B', items: [['🍌', '香蕉'], ['🌻', '向日葵'], ['🐥', '小雞'], ['🌽', '玉米']] },
  { zh: '藍色', en: 'Blue', c: '#4DABF7', items: [['🐳', '鯨魚'], ['💧', '水滴'], ['👖', '牛仔褲'], ['🧢', '帽子']] },
  { zh: '綠色', en: 'Green', c: '#51CF66', items: [['🐸', '青蛙'], ['🥦', '花椰菜'], ['🍀', '幸運草'], ['🦖', '恐龍']] },
  { zh: '橘色', en: 'Orange', c: '#FF922B', items: [['🍊', '橘子'], ['🥕', '紅蘿蔔'], ['🎃', '南瓜'], ['🏀', '籃球']] },
  { zh: '紫色', en: 'Purple', c: '#9775FA', items: [['🍇', '葡萄'], ['🍆', '茄子'], ['🔮', '水晶球'], ['☂️', '雨傘']] },
  { zh: '粉紅色', en: 'Pink', c: '#F783AC', items: [['🌸', '櫻花'], ['🐷', '小豬'], ['🎀', '蝴蝶結'], ['🦩', '紅鶴']] },
];

const POTTY_STEPS = [
  { e: '🚶', t: '走去廁所' }, { e: '👖', t: '脫褲子' }, { e: '🚽', t: '坐上馬桶' }, { e: '💦', t: '噓噓尿尿' },
  { e: '🧻', t: '擦屁屁' }, { e: '🌊', t: '按沖水' }, { e: '🩲', t: '穿褲子' }, { e: '🧼', t: '洗手手' },
];

const LV_TITLES = ['', '小小探險家', '勇敢探險家', '聰明探險家', '閃亮探險家', '大姐姐探險家', '超級探險家', '彩虹探險家', '星星探險家', '公主探險家', '傳說大英雄'];
const PRAISE = ['答對了！', '好棒喔！', '太厲害了！', '樂妍好聰明！', '完全正確！', '哇！你好棒！'];
