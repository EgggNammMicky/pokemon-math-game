/* ============================================================
   POKÉMATH - Complete Game Logic with Background Music
   ============================================================ */

'use strict';

// ============================================================
// POKEMON DATA
// ============================================================

const EVOLUTION_CHAINS = [
  {
    stage1: { id: 4,   name: '小火龍'   },
    stage2: { id: 5,   name: '火恐龍'   },
    stage3: { id: 6,   name: '噴火龍'   }
  },
  {
    stage1: { id: 7,   name: '傑尼龜'   },
    stage2: { id: 8,   name: '卡咪龜'   },
    stage3: { id: 9,   name: '水箭龜'   }
  },
  {
    stage1: { id: 1,   name: '妙蛙種子' },
    stage2: { id: 2,   name: '妙蛙草'   },
    stage3: { id: 3,   name: '妙蛙花'   }
  },
  {
    stage1: { id: 25,  name: '皮卡丘'   },
    stage2: { id: 26,  name: '雷丘'     },
    stage3: null
  },
  {
    stage1: { id: 133, name: '伊布'     },
    stage2: { id: 136, name: '火伊布'   },
    stage3: null
  },
  {
    stage1: { id: 39,  name: '胖丁'     },
    stage2: { id: 40,  name: '胖可丁'   },
    stage3: null
  },
  {
    stage1: { id: 52,  name: '喵喵'     },
    stage2: { id: 53,  name: '貓老大'   },
    stage3: null
  },
  {
    stage1: { id: 54,  name: '可達鴨'   },
    stage2: { id: 55,  name: '哥達鴨'   },
    stage3: null
  },
  {
    stage1: { id: 63,  name: '凱西'     },
    stage2: { id: 64,  name: '勇基拉'   },
    stage3: { id: 65,  name: '胡地'     }
  },
  {
    stage1: { id: 74,  name: '小拳石'   },
    stage2: { id: 75,  name: '隆隆石'   },
    stage3: { id: 76,  name: '隆隆岩'   }
  },
  {
    stage1: { id: 129, name: '鯉魚王'   },
    stage2: { id: 130, name: '暴鯉龍'   },
    stage3: null
  },
  {
    stage1: { id: 147, name: '迷你龍'   },
    stage2: { id: 148, name: '哈克龍'   },
    stage3: { id: 149, name: '快龍'     }
  }
];

const WILD_POOL = [
  { id: 16,  name: '波波'     }, { id: 19,  name: '小拉達'   },
  { id: 23,  name: '阿柏蛇'   }, { id: 27,  name: '穿山鼠'   },
  { id: 29,  name: '尼多蘭'   }, { id: 32,  name: '尼多朗'   },
  { id: 35,  name: '皮皮'     }, { id: 41,  name: '超音蝠'   },
  { id: 43,  name: '走路草'   }, { id: 46,  name: '派拉斯'   },
  { id: 48,  name: '毛球'     }, { id: 50,  name: '地鼠'     },
  { id: 56,  name: '猴怪'     }, { id: 58,  name: '卡蒂狗'   },
  { id: 60,  name: '蚊香蝌蚪' }, { id: 66,  name: '腕力'     },
  { id: 69,  name: '喇叭芽'   }, { id: 72,  name: '瑪瑙水母' },
  { id: 79,  name: '呆呆獸'   }, { id: 81,  name: '小磁怪'   },
  { id: 84,  name: '嘟嘟'     }, { id: 86,  name: '小海獅'   },
  { id: 88,  name: '臭泥'     }, { id: 90,  name: '大舌貝'   },
  { id: 92,  name: '鬼斯'     }, { id: 95,  name: '大岩蛇'   },
  { id: 98,  name: '大鉗蟹'   }, { id: 100, name: '霹靂球'   },
  { id: 102, name: '蛋蛋'     }, { id: 104, name: '卡拉卡拉' },
  { id: 109, name: '瓦斯彈'   }, { id: 111, name: '獨角犀牛' },
  { id: 113, name: '吉利蛋'   }, { id: 114, name: '蔓藤怪'   },
  { id: 116, name: '墨海馬'   }, { id: 118, name: '角金魚'   },
  { id: 120, name: '海星星'   }, { id: 123, name: '飛天螳螂' },
  { id: 124, name: '迷唇姐'   }, { id: 125, name: '電擊獸'   },
  { id: 126, name: '鴨嘴火獸' }, { id: 127, name: '大鍬形蟲' },
  { id: 128, name: '肯泰羅'   }, { id: 131, name: '乘龍'     },
  { id: 137, name: '多邦'     }, { id: 143, name: '卡比獸'   },
  { id: 151, name: '夢幻'     }, { id: 150, name: '超夢'     },
];

// ============================================================
// IMAGE HELPERS
// ============================================================

function artworkUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

function spriteUrl(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

function loadImg(el, id, preferArtwork = true) {
  const primary = preferArtwork ? artworkUrl(id) : spriteUrl(id);
  const fallback = spriteUrl(id);
  el.src = primary;
  el.onerror = () => {
    if (el.src !== fallback) {
      el.src = fallback;
    }
  };
}

// ============================================================
// BACKGROUND MUSIC ENGINE
// ============================================================

const BGM = (() => {
  let ctx = null;
  let isPlaying = false;
  let melodyTimeout = null;

  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function playTone(freq, dur, type = 'sine', vol = 0.12) {
    try {
      const a = ac();
      const osc = a.createOscillator();
      const g = a.createGain();
      osc.connect(g);
      g.connect(a.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, a.currentTime);
      g.gain.setValueAtTime(vol, a.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + dur);
      osc.start(a.currentTime);
      osc.stop(a.currentTime + dur + 0.05);
    } catch(e) {}
  }

  function playMelody() {
    if (!isPlaying) return;
    // 寶可夢風格的簡單旋律
    const melody = [
      { freq: 262, dur: 0.4 },  // C
      { freq: 330, dur: 0.4 },  // E
      { freq: 392, dur: 0.4 },  // G
      { freq: 523, dur: 0.4 },  // C high
      { freq: 392, dur: 0.4 },  // G
      { freq: 330, dur: 0.4 },  // E
      { freq: 262, dur: 0.4 },  // C
      { freq: 294, dur: 0.4 },  // D
    ];

    let time = 0;
    melody.forEach(({ freq, dur }) => {
      if (isPlaying) {
        setTimeout(() => {
          if (isPlaying) playTone(freq, dur, 'sine', 0.12);
        }, time * 1000);
      }
      time += dur + 0.1;
    });

    melodyTimeout = setTimeout(playMelody, time * 1000);
  }

  return {
    start() {
      if (isPlaying) return;
      isPlaying = true;
      playMelody();
    },
    stop() {
      isPlaying = false;
      if (melodyTimeout) clearTimeout(melodyTimeout);
    },
    toggle() {
      if (isPlaying) this.stop();
      else this.start();
      return isPlaying;
    }
  };
})();

// ============================================================
// AUDIO ENGINE
// ============================================================

const SFX = (() => {
  let ctx = null;

  function ac() {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    return ctx;
  }

  function tone(freq, dur, type = 'square', vol = 0.25, delay = 0) {
    try {
      const a = ac();
      const osc = a.createOscillator();
      const g   = a.createGain();
      osc.connect(g); g.connect(a.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, a.currentTime + delay);
      g.gain.setValueAtTime(0, a.currentTime + delay);
      g.gain.linearRampToValueAtTime(vol, a.currentTime + delay + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + delay + dur);
      osc.start(a.currentTime + delay);
      osc.stop(a.currentTime + delay + dur + 0.05);
    } catch(e) {}
  }

  function noise(dur, vol = 0.12, delay = 0) {
    try {
      const a = ac();
      const sz = a.sampleRate * dur;
      const buf = a.createBuffer(1, sz, a.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < sz; i++) d[i] = Math.random() * 2 - 1;
      const src = a.createBufferSource();
      src.buffer = buf;
      const g = a.createGain();
      g.gain.setValueAtTime(vol, a.currentTime + delay);
      g.gain.exponentialRampToValueAtTime(0.001, a.currentTime + delay + dur);
      src.connect(g); g.connect(a.destination);
      src.start(a.currentTime + delay);
    } catch(e) {}
  }

  return {
    battleStart() {
      tone(330, 0.10, 'square', 0.28, 0.00);
      tone(392, 0.10, 'square', 0.28, 0.12);
      tone(494, 0.10, 'square', 0.28, 0.24);
      tone(523, 0.22, 'square', 0.32, 0.36);
      tone(659, 0.38, 'square', 0.32, 0.60);
    },
    correct() {
      tone(523, 0.09, 'square', 0.28, 0.00);
      tone(659, 0.09, 'square', 0.28, 0.10);
      tone(784, 0.20, 'square', 0.32, 0.20);
    },
    wrong() {
      tone(220, 0.09, 'square', 0.28, 0.00);
      tone(196, 0.09, 'square', 0.28, 0.10);
      tone(174, 0.22, 'square', 0.28, 0.20);
    },
    playerAttack() {
      tone(440, 0.04, 'square', 0.22, 0.00);
      tone(550, 0.04, 'square', 0.22, 0.05);
      tone(660, 0.09, 'square', 0.26, 0.10);
      noise(0.07, 0.18, 0.18);
    },
    enemyAttack() {
      tone(300, 0.04, 'sawtooth', 0.22, 0.00);
      tone(250, 0.04, 'sawtooth', 0.22, 0.05);
      tone(200, 0.13, 'sawtooth', 0.26, 0.10);
      noise(0.09, 0.14, 0.10);
    },
    faint() {
      tone(330, 0.09, 'square', 0.26, 0.00);
      tone(294, 0.09, 'square', 0.26, 0.10);
      tone(262, 0.09, 'square', 0.26, 0.20);
      tone(220, 0.28, 'square', 0.26, 0.30);
    },
    catch() {
      tone(523,  0.09, 'square', 0.28, 0.00);
      tone(659,  0.09, 'square', 0.28, 0.10);
      tone(784,  0.09, 'square', 0.28, 0.20);
      tone(1047, 0.28, 'square', 0.32, 0.30);
      noise(0.12, 0.08, 0.60);
    },
    evolve() {
      [262,294,330,349,392,440,494,523,587,659,784,880].forEach((f,i) => {
        tone(f, 0.13, 'square', 0.22, i * 0.07);
      });
    },
    victory() {
      [[659,0.11],[659,0.11],[659,0.11],[523,0.07],[659,0.11],
       [784,0.23],[392,0.23]].reduce((t,[f,d]) => {
        tone(f, d, 'square', 0.28, t);
        return t + d + 0.04;
      }, 0);
    },
    defeat() {
      tone(392, 0.18, 'square', 0.26, 0.00);
      tone(370, 0.18, 'square', 0.26, 0.20);
      tone(349, 0.18, 'square', 0.26, 0.40);
      tone(330, 0.45, 'square', 0.26, 0.60);
    },
    click()    { tone(440, 0.04, 'square', 0.12, 0); },
    navigate() { tone(523, 0.03, 'square', 0.09, 0); }
  };
})();

// ============================================================
// GAME STATE
// ============================================================

const GS = {
  chainIdx:    0,
  stage:       1,
  playerHP:    3,
  opponentHP:  3,
  maxHP:       3,
  wins:        0,
  totalWins:   0,
  evolutions:  0,
  collection:  [],
  playerMon:   null,
  opponentMon: null,
  question:    null,
  busy:        false,

  reset() {
    this.chainIdx   = Math.floor(Math.random() * EVOLUTION_CHAINS.length);
    this.stage      = 1;
    this.playerHP   = this.maxHP;
    this.opponentHP = this.maxHP;
    this.wins       = 0;
    this.totalWins  = 0;
    this.evolutions = 0;
    this.collection = [];
    this.busy       = false;
  },

  chain()      { return EVOLUTION_CHAINS[this.chainIdx]; },

  playerData() {
    const c = this.chain();
    return this.stage === 1 ? c.stage1
         : this.stage === 2 ? c.stage2
         : (c.stage3 || c.stage2);
  },

  canEvolve() {
    const c = this.chain();
    return (this.stage === 1 && c.stage2 != null) ||
           (this.stage === 2 && c.stage3 != null);
  },

  doEvolve() {
    if (!this.canEvolve()) return false;
    this.stage++;
    this.wins = 0;
    this.evolutions++;
    return true;
  },

  nextStageData() {
    const c = this.chain();
    return this.stage === 1 ? c.stage2 : c.stage3;
  }
};

// ============================================================
// MATH ENGINE
// ============================================================

function makeQuestion() {
  const isMul = Math.random() < 0.6;
  let q, ans, a, b;

  if (isMul) {
    a = rnd(1, 12); b = rnd(1, 12);
    ans = a * b;
    q = `${a} × ${b} = ?`;
  } else {
    b   = rnd(2, 12);
    ans = rnd(1, 12);
    a   = b * ans;
    q   = `${a} ÷ ${b} = ?`;
  }

  const wrongs = new Set();
  while (wrongs.size < 3) {
    const off  = rnd(1, 9) * (Math.random() < 0.5 ? 1 : -1);
    const cand = ans + off;
    if (cand > 0 && cand <= 144 && cand !== ans) wrongs.add(cand);
  }

  const pool = shuffle([ans, ...[...wrongs]]);
  const labels = ['A', 'B', 'C', 'D'];

  return {
    text:    q,
    answer:  ans,
    choices: pool.map((v, i) => ({ label: labels[i], value: v })),
    correct: pool.indexOf(ans)
  };
}

function rnd(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ============================================================
// UI HELPERS
// ============================================================

function $id(id) { return document.getElementById(id); }

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = $id(id);
  if (el) el.classList.add('active');
}

function setMsg(text) {
  const el = $id('message-text');
  if (el) el.textContent = text;
}

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

function updateHP(barId, numId, cur, max) {
  const bar = $id(barId);
  const num = $id(numId);
  const pct = Math.max(0, cur / max * 100);
  bar.style.width = pct + '%';
  bar.classList.remove('hp-mid', 'hp-low');
  if (pct <= 33) bar.classList.add('hp-low');
  else if (pct <= 66) bar.classList.add('hp-mid');
  if (num) num.textContent = `${Math.max(0, cur)} / ${max}`;
}

function updateWinDots() {
  for (let i = 0; i < 2; i++) {
    const dot = $id(`dot-${i}`);
    if (dot) dot.classList.toggle('filled', i < GS.wins);
  }
}

function updateBattleBackground(stage) {
  const themes = {
    1: { layer1: 'linear-gradient(180deg, #87ceeb 0%, #b0e0ff 35%, #7ab87a 35%, #5a9a5a 55%, #4a7a4a 55%, #3a6a3a 100%)', name: 'Forest' },
    2: { layer1: 'linear-gradient(180deg, #4a5a8a 0%, #6a7aaa 40%, #8a9aba 40%, #5a7a9a 70%, #3a5a7a 100%)', name: 'Sky' },
    3: { layer1: 'linear-gradient(180deg, #6a4a2a 0%, #8a6a4a 35%, #aa8a6a 35%, #7a6a5a 65%, #5a4a3a 100%)', name: 'Mountain' }
  };
  const theme = themes[stage] || themes[1];
  const layer1 = $id('bg-layer-1');
  const indicator = $id('stage-indicator');
  if (layer1) layer1.style.background = theme.layer1;
  if (indicator) indicator.textContent = `Stage ${stage}`;
}

function flashTransition() {
  const el = document.createElement('div');
  el.className = 'battle-flash';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}

function spawnDmgNum(isPlayer) {
  const area = document.querySelector(isPlayer ? '.battle-player-side' : '.battle-opponent-side');
  if (!area) return;
  const el = document.createElement('div');
  el.className = `dmg-num ${isPlayer ? 'dmg-player' : 'dmg-opponent'}`;
  el.textContent = '-1';
  area.style.position = 'relative';
  area.appendChild(el);
  setTimeout(() => el.remove(), 1200);
}

async function animateAttack(attackerWrap, defenderWrap) {
  attackerWrap.classList.add('do-attack');
  await sleep(200);
  attackerWrap.classList.remove('do-attack');
  defenderWrap.classList.add('take-hit');
  await sleep(550);
  defenderWrap.classList.remove('take-hit');
}

async function animateFaint(wrap) {
  wrap.classList.add('do-faint');
  await sleep(900);
}

// ============================================================
// BATTLE FLOW
// ============================================================

async function startBattle() {
  GS.busy = false;
  GS.playerHP   = GS.maxHP;
  GS.opponentHP = GS.maxHP;

  GS.playerMon   = GS.playerData();
  GS.opponentMon = WILD_POOL[rnd(0, WILD_POOL.length - 1)];

  $id('player-name').textContent   = GS.playerMon.name;
  $id('opponent-name').textContent = GS.opponentMon.name;

  loadImg($id('player-img'),   GS.playerMon.id,   false);
  loadImg($id('opponent-img'), GS.opponentMon.id, true);

  updateHP('player-hp-bar',   'player-hp-num',   GS.playerHP,   GS.maxHP);
  updateHP('opponent-hp-bar', 'opponent-hp-num', GS.opponentHP, GS.maxHP);
  updateWinDots();
  updateBattleBackground(GS.stage);

  $id('player-wrap').classList.remove('do-faint');
  $id('opponent-wrap').classList.remove('do-faint');

  flashTransition();
  await sleep(300);
  showScreen('battle-screen');
  SFX.battleStart();

  await sleep(900);
  setMsg(`野生的 ${GS.opponentMon.name} 出現了！`);
  await sleep(1100);
  setMsg(`${GS.playerMon.name}，去吧！`);
  await sleep(900);

  askQuestion();
}

function askQuestion() {
  if (GS.busy) return;
  GS.question = makeQuestion();
  const q = GS.question;

  $id('question-text').textContent = q.text;

  const btns = document.querySelectorAll('.choice-btn');
  btns.forEach((btn, i) => {
    btn.innerHTML = `<span class="key-hint">${q.choices[i].label}</span> ${q.choices[i].value}`;
    btn.disabled    = false;
    btn.className   = 'choice-btn';
  });

  setMsg(`${GS.opponentMon.name} 發動挑戰！答對才能攻擊！`);
}

async function onAnswer(idx) {
  if (GS.busy) return;
  GS.busy = true;
  SFX.click();

  const q    = GS.question;
  const ok   = idx === q.correct;
  const btns = document.querySelectorAll('.choice-btn');

  btns.forEach(b => b.disabled = true);
  btns[idx].classList.add(ok ? 'correct' : 'wrong');
  if (!ok) btns[q.correct].classList.add('correct');

  await sleep(280);

  const pWrap = $id('player-wrap');
  const oWrap = $id('opponent-wrap');

  if (ok) {
    SFX.correct();
    setMsg(`正確！${GS.playerMon.name} 發動攻擊！`);
    await sleep(500);
    SFX.playerAttack();
    await animateAttack(pWrap, oWrap);
    spawnDmgNum(false);
    GS.opponentHP--;
    updateHP('opponent-hp-bar', 'opponent-hp-num', GS.opponentHP, GS.maxHP);
    if (GS.opponentHP <= 0) { await onWin(); return; }
  } else {
    SFX.wrong();
    setMsg(`答錯了！${GS.opponentMon.name} 發動反擊！`);
    await sleep(500);
    SFX.enemyAttack();
    await animateAttack(oWrap, pWrap);
    spawnDmgNum(true);
    GS.playerHP--;
    updateHP('player-hp-bar', 'player-hp-num', GS.playerHP, GS.maxHP);
    if (GS.playerHP <= 0) { await onLose(); return; }
  }

  await sleep(350);
  GS.busy = false;
  askQuestion();
}

async function onWin() {
  SFX.faint();
  setMsg(`${GS.opponentMon.name} 倒下了！`);
  await animateFaint($id('opponent-wrap'));

  GS.wins++;
  GS.totalWins++;
  updateWinDots();
  SFX.victory();
  setMsg(`${GS.playerMon.name} 獲勝！`);
  await sleep(1100);

  if (!GS.collection.find(p => p.id === GS.opponentMon.id)) {
    GS.collection.push({ id: GS.opponentMon.id, name: GS.opponentMon.name });
  }

  await showCatch();
}

async function onLose() {
  SFX.faint();
  setMsg(`${GS.playerMon.name} 倒下了...`);
  await animateFaint($id('player-wrap'));
  SFX.defeat();
  await sleep(600);
  showGameOver();
}

// ============================================================
// CATCH SCREEN
// ============================================================

async function showCatch() {
  const mon = GS.opponentMon;

  $id('catch-name').textContent    = mon.name;
  $id('catch-message').textContent = '加入了你的收藏！';
  loadImg($id('catch-pokemon-img'), mon.id, true);

  const ball = document.querySelector('.catch-pokeball-anim');
  ball.style.animation = 'none';
  void ball.offsetHeight;
  ball.style.animation = '';

  showScreen('catch-screen');
  SFX.catch();

  await sleep(1800);

  if (GS.wins >= 2 && GS.canEvolve()) {
    await sleep(400);
    showEvolve();
  } else {
    $id('continue-btn').style.display = 'block';
  }
}

// ============================================================
// EVOLVE SCREEN
// ============================================================

function showEvolve() {
  const before = GS.playerData();
  const after  = GS.nextStageData();
  if (!after) { $id('continue-btn').style.display = 'block'; return; }

  loadImg($id('evolve-before-img'), before.id, false);
  loadImg($id('evolve-after-img'),  after.id,  false);
  $id('evolve-before-name').textContent = before.name;
  $id('evolve-after-name').textContent  = after.name;
  $id('evolve-text').textContent = `恭喜！${before.name} 進化成 ${after.name}！`;

  const flash = $id('evolve-flash');
  flash.style.animation = 'none';
  void flash.offsetHeight;
  flash.style.animation = '';

  GS.doEvolve();
  showScreen('evolve-screen');
  SFX.evolve();
}

// ============================================================
// GAME OVER
// ============================================================

function showGameOver() {
  const title = $id('gameover-title');
  title.className = 'gameover-title pixel-text lose';
  title.textContent = '💔 戰鬥失敗';

  $id('gameover-text').textContent =
    `${GS.playerMon.name} 需要休息了...`;

  $id('stat-wins').textContent      = GS.totalWins;
  $id('stat-caught').textContent    = GS.collection.length;
  $id('stat-evolutions').textContent = GS.evolutions;

  loadImg($id('gameover-img'), GS.playerMon.id, false);
  showScreen('gameover-screen');
}

// ============================================================
// COLLECTION
// ============================================================

function renderCollection() {
  const grid  = $id('collection-grid');
  const empty = $id('collection-empty');
  const count = $id('collection-count');
  grid.innerHTML = '';

  if (count) count.textContent = `${GS.collection.length} / ${WILD_POOL.length}`;

  if (GS.collection.length === 0) {
    grid.style.display   = 'none';
    empty.style.display  = 'flex';
    return;
  }

  grid.style.display   = 'grid';
  empty.style.display  = 'none';

  GS.collection.forEach(mon => {
    const card = document.createElement('div');
    card.className = 'collection-card';

    const img = document.createElement('img');
    loadImg(img, mon.id, false);
    img.alt = mon.name;

    const name = document.createElement('div');
    name.className = 'card-name';
    name.textContent = mon.name;

    card.appendChild(img);
    card.appendChild(name);
    grid.appendChild(card);
  });
}

// ============================================================
// TITLE SETUP
// ============================================================

function setupTitle() {
  const starters = [4, 7, 1, 25, 133, 147];
  loadImg($id('title-pokemon-img'), starters[rnd(0, starters.length - 1)], false);
}

// ============================================================
// EVENT BINDING
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
  setupTitle();

  // Start game
  $id('start-btn').addEventListener('click', async () => {
    SFX.click();
    GS.reset();
    await startBattle();
  });

  // How to play
  $id('how-to-btn').addEventListener('click', () => {
    SFX.click();
    showScreen('howto-screen');
  });

  $id('close-howto').addEventListener('click', () => {
    SFX.click();
    showScreen('start-screen');
  });

  $id('start-from-howto').addEventListener('click', async () => {
    SFX.click();
    GS.reset();
    await startBattle();
  });

  // Music toggle
  $id('music-toggle').addEventListener('click', () => {
    const btn = $id('music-toggle');
    const isPlaying = BGM.toggle();
    btn.classList.toggle('muted', !isPlaying);
    btn.title = isPlaying ? '背景音樂開/關' : '背景音樂已關閉';
  });

  // Collection from title
  $id('collection-btn').addEventListener('click', () => {
    SFX.click();
    renderCollection();
    showScreen('collection-screen');
  });

  $id('back-from-collection').addEventListener('click', () => {
    SFX.click();
    showScreen('start-screen');
  });

  // Answer buttons
  document.querySelectorAll('.choice-btn').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      if (!btn.disabled) onAnswer(i);
    });
  });

  // Continue after catch
  $id('continue-btn').addEventListener('click', async () => {
    SFX.click();
    $id('continue-btn').style.display = 'none';
    await startBattle();
  });

  // After evolve
  $id('evolve-continue-btn').addEventListener('click', () => {
    SFX.click();
    showScreen('catch-screen');
    $id('continue-btn').style.display = 'block';
  });

  // Restart
  $id('restart-btn').addEventListener('click', async () => {
    SFX.click();
    GS.reset();
    await startBattle();
  });

  // Game over → collection
  $id('gameover-collection-btn').addEventListener('click', () => {
    SFX.click();
    renderCollection();
    showScreen('collection-screen');
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    const map = { a:0, b:1, c:2, d:3, A:0, B:1, C:2, D:3, '1':0, '2':1, '3':2, '4':3 };
    if (map[e.key] !== undefined) {
      const btns = document.querySelectorAll('.choice-btn');
      const idx  = map[e.key];
      if (btns[idx] && !btns[idx].disabled) btns[idx].click();
    }
  });

  // Auto-start background music on first interaction
  document.addEventListener('click', () => {
    if (!BGM.isPlaying) {
      BGM.start();
      $id('music-toggle').classList.remove('muted');
    }
  }, { once: true });
});
