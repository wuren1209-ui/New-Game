import { GameDB } from './db.js';
import { CLASS_DB } from './data-classes.js';
import { ITEM_DB, ITEM_GRADES, COLLECTION_DB } from './data-items.js';
import { MAP_DB, MONSTER_DB } from './data-world.js';
import { MORPH_DB, DOLL_DB, rollPool } from './data-gacha.js';
import { DAILY_QUEST_TEMPLATES, ARENA_RIVALS, GameSystems } from './data-systems.js';
import { CombatFormula, PALADIN_SKILLS } from './combat-formula.js';

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

let selectedClassId = 'paladin';
let rolledStats = {};
let char = null;
let autoHunt = false;
let pkMode = false;
let activeMonsters = new Array();
let skillCooldowns = {};
let lastSaveTime = Date.now();

function generateValidDiceStats() {
  const keys = Array.of('STR', 'DEX', 'CON', 'INT', 'WIS', 'CHA');
  const stats = { STR: 7, DEX: 7, CON: 7, INT: 7, WIS: 7, CHA: 7 };
  let remaining = 75 - 42;
  while (remaining > 0) {
    const k = keys.at(Math.floor(Math.random() * keys.length));
    if (stats[k] < 20) {
      stats[k]++;
      remaining--;
    }
  }
  return stats;
}

function logMsg(text, color = '#ddd') {
  const box = document.getElementById('sys-log');
  if (!box) return;
  const line = document.createElement('div');
  line.style.color = color;
  line.innerText = text;
  box.appendChild(line);
  if (box.children.length > 5) box.removeChild(box.firstChild);
}

function getExpNeed(lv, rebirth) {
  return Math.floor((100 + lv * lv * 35) * Math.pow(2, rebirth));
}

function renderClassSelection() {
  const grid = document.getElementById('class-grid');
  grid.innerHTML = Object.values(CLASS_DB).map(c =>
    `<div class="cls-btn ${c.id === selectedClassId ? 'active' : ''}" data-id="${c.id}">${c.name}</div>`
  ).join('');
  grid.querySelectorAll('.cls-btn').forEach(btn => {
    btn.onclick = () => {
      selectedClassId = btn.dataset.id;
      renderClassSelection();
    };
  });
  const cls = CLASS_DB[selectedClassId];
  document.getElementById('cls-title').innerText = `${cls.name} (${cls.id.toUpperCase()})`;
  document.getElementById('cls-role').innerText = `定位：${cls.role}`;
  document.getElementById('cls-desc').innerText = cls.desc;
}

function renderDiceGrid() {
  rolledStats = generateValidDiceStats();
  const names = { STR: '力量', DEX: '敏捷', CON: '體質', INT: '智力', WIS: '精神', CHA: '魅力' };
  document.getElementById('dice-grid').innerHTML = Object.entries(rolledStats).map(([k, v]) =>
    `<div class="dice-item"><div style="font-size:11px;color:#aaa;">${k} ${names[k]}</div><div style="font-size:16px;color:var(--gold-bright);font-weight:bold;">${v}</div></div>`
  ).join('');
}

document.getElementById('btn-reroll').onclick = renderDiceGrid;

document.getElementById('btn-start-game').onclick = async () => {
  const name = document.getElementById('char-name').value.trim() || '無名勇者';
  char = {
    name,
    classId: selectedClassId,
    level: 1,
    rebirth: 0,
    exp: 0,
    initialStats: { ...rolledStats },
    stats: { ...rolledStats },
    freeStatPoints: 0,
    hp: 0,
    mp: 0,
    shield: 0,
    adena: 20000,
    diamonds: 100,
    karma: 0,
    mapId: 'field',
    pos: { x: 0, y: 0 },
    equipped: {},
    bag: Array.of(
      { itemId: 'c_hp_pot', count: 50 },
      { itemId: 'c_mp_pot', count: 30 },
      { itemId: 'c_scroll_w', count: 3 },
      { itemId: 'c_scroll_a', count: 3 },
      { itemId: 'w_short_sword', enhance: 0 }
    ),
    ownedMorphs: Array.of('m_knight_base'),
    activeMorph: 'm_knight_base',
    ownedDolls: Array.of('d_slime'),
    activeDoll: 'd_slime',
    completedCollections: new Array(),
    arthasQuestDone: false,
    autoHpPct: 60,
    autoSellCommon: true
  };
  GameSystems.syncDailyState(char);
  const d = CombatFormula.calcDerivedStats(char);
  char.hp = d.maxHp;
  char.mp = d.maxMp;
  char.shield = d.maxShield;
  await GameDB.saveCharacter(char);
  enterGameWorld();
};

window.addBagItem = (itemId, count = 1, enhance = 0) => {
  const base = ITEM_DB[itemId];
  if (!base) return;
  if (base.slot === 'consumable' || base.slot === 'scroll' || base.slot === 'protect' || base.slot === 'rebirth') {
    const ex = char.bag.find(x => x.itemId === itemId);
    if (ex) ex.count += count;
    else char.bag.push({ itemId, count });
  } else {
    if (char.bag.length >= 60) return logMsg('背包已滿，停止拾取！', '#e74c3c');
    char.bag.push({ itemId, enhance });
  }
};

function gainExpAndGold(exp, adena) {
  const d = CombatFormula.calcDerivedStats(char);
  char.exp += Math.floor(exp * d.expRate);
  char.adena += adena;
  while (char.level < 99 && char.exp >= getExpNeed(char.level, char.rebirth)) {
    char.exp -= getExpNeed(char.level, char.rebirth);
    char.level++;
    if (char.level > 50) char.freeStatPoints++;
    const nd = CombatFormula.calcDerivedStats(char);
    char.hp = nd.maxHp;
    char.mp = nd.maxMp;
    char.shield = nd.maxShield;
    logMsg(`升級至 Lv.${char.level}！${char.level > 50 ? '(獲得1點能力配點)' : ''}`, '#f1c40f');
    if (char.level === 52 && char.classId === 'paladin' && !char.arthasQuestDone) {
      logMsg('已解鎖 52 級專屬【巫妖王阿薩斯傳承任務】！請至任務欄查看！', '#ff9ff3');
    }
    if (char.level === 99) {
      logMsg('已達 99 級巔峰！可於任務欄接取【轉生聖水任務】！', '#f1c40f');
    }
  }
}

function spawnMapMonsters() {
  activeMonsters = new Array();
  const map = MAP_DB.find(m => m.id === char.mapId) || MAP_DB.at(0);
  if (map.safeZone || !map.monsters.length) return;
  for (let i = 0; i < 10; i++) {
    const mid = map.monsters.at(i % map.monsters.length);
    const tpl = MONSTER_DB[mid];
    activeMonsters.push({
      uid: i + '_' + mid,
      ...tpl,
      curHp: tpl.hp,
      deadUntil: 0,
      x: (Math.random() - 0.5) * 14,
      y: (Math.random() - 0.5) * 14
    });
  }
}

function renderSkillBar() {
  const bar = document.getElementById('skill-bar');
  const unlocked = char.classId === 'paladin'
    ? PALADIN_SKILLS.filter(s => char.level >= s.reqLv).slice(0, 4)
    : Array.of({ id: 'slash', name: '強力斬擊', mp: 10, cd: 3, mult: 1.6, isMagic: false });

  let html = `<div class="skill-slot" onclick="window.useQuickPot('c_hp_pot')">🧪<br>紅水</div>` +
             `<div class="skill-slot" onclick="window.useQuickPot('c_mp_pot')">💧<br>藍水</div>`;
  unlocked.forEach(sk => {
    const cdLeft = Math.max(0, Math.ceil(((skillCooldowns[sk.id] || 0) - Date.now()) / 1000));
    html += `<div class="skill-slot" onclick="window.castSkill('${sk.id}')">⚡<br>${sk.name.slice(0, 4)}` +
            (cdLeft > 0 ? `<div class="skill-cd">${cdLeft}</div>` : '') + `</div>`;
  });
  bar.innerHTML = html;
}

window.useQuickPot = (potId) => {
  const item = char.bag.find(x => x.itemId === potId && x.count > 0);
  if (!item) return logMsg('藥水不足！', '#e74c3c');
  const d = CombatFormula.calcDerivedStats(char);
  const info = ITEM_DB[potId];
  item.count--;
  if (item.count <= 0) char.bag = char.bag.filter(x => x !== item);
  if (info.healHp) char.hp = Math.min(d.maxHp, char.hp + info.healHp);
  if (info.healMp) char.mp = Math.min(d.maxMp, char.mp + info.healMp);
  GameSystems.addQuestProgress(char, 'potion', 1);
  window.updateHUD();
};

window.castSkill = (skId) => {
  const sk = PALADIN_SKILLS.find(s => s.id === skId) || { id: 'slash', name: '強力斬擊', mp: 10, cd: 3, mult: 1.6, isMagic: false };
  if ((skillCooldowns[sk.id] || 0) > Date.now()) return;
  const d = CombatFormula.calcDerivedStats(char);
  if (char.mp < sk.mp) return logMsg('MP 不足！', '#3498db');

  char.mp -= sk.mp;
  skillCooldowns[sk.id] = Date.now() + sk.cd * 1000;
  GameSystems.addQuestProgress(char, 'skill', 1);

  if (sk.healRatio) {
    const heal = Math.floor(d.maxHp * sk.healRatio);
    char.hp = Math.min(d.maxHp, char.hp + heal);
    logMsg(`施放【${sk.name}】恢復 ${heal} HP`, '#2ecc71');
  }
  if (sk.shieldBoost && char.classId === 'paladin') {
    const addSh = Math.floor(d.maxShield * sk.shieldBoost);
    char.shield = Math.min(d.maxShield, char.shield + addSh);
    logMsg(`【${sk.name}】聖光護盾 +${addSh}`, '#f1c40f');
  }
  if (sk.mult > 0) {
    const targets = activeMonsters.filter(m => m.deadUntil === 0);
    const hitList = sk.aoe ? targets.slice(0, 4) : targets.slice(0, 1);
    hitList.forEach(m => executeHitOnMonster(m, sk.mult, sk.isMagic, sk.name));
  }
  window.updateHUD();
};

function executeHitOnMonster(m, mult, isMagic, skillName = '普攻') {
  const d = CombatFormula.calcDerivedStats(char);
  const res = CombatFormula.resolveAttack(
    { ...d, classId: char.classId, hasFrostmourne: d.hasFrostmourne },
    { dodgeRate: 5, physDef: m.def, magicDef: m.def, isInvulnerable: false },
    mult,
    isMagic
  );
  if (!res.hit) return logMsg(`攻擊 ${m.name} 未命中！`, '#999');

  m.curHp -= res.effectiveDamage;
  if (res.shieldGained > 0) {
    char.shield = Math.min(d.maxShield, char.shield + res.shieldGained);
  }
  logMsg(`${skillName} 擊中 ${m.name} -${res.effectiveDamage}${res.shieldGained > 0 ? ` (護盾+${res.shieldGained})` : ''}`, res.crit ? '#f1c40f' : '#fff');

  if (m.curHp <= 0) {
    m.deadUntil = Date.now() + m.respawnSec * 1000;
    gainExpAndGold(m.exp, m.adena);
    GameSystems.addQuestProgress(char, 'kill', 1);
    if (m.category.includes('BOSS')) GameSystems.addQuestProgress(char, 'boss', 1);

    (m.drops || new Array()).forEach(dr => {
      if (Math.random() < dr.rate) {
        const it = ITEM_DB[dr.itemId];
        if (char.autoSellCommon && it && it.grade === 'common' && it.slot !== 'consumable') {
          char.adena += it.price;
          logMsg(`自動出售一般裝備【${it.name}】+${it.price}金幣`, '#aaa');
        } else {
          window.addBagItem(dr.itemId, 1, 0);
          GameSystems.addQuestProgress(char, 'loot', 1);
          logMsg(`獲得戰利品：【${it.name}】`, ITEM_GRADES[it.grade]?.color || '#2ecc71');
        }
      }
    });
  }
}

window.updateHUD = () => {
  const d = CombatFormula.calcDerivedStats(char);
  const cls = CLASS_DB[char.classId];
  const map = MAP_DB.find(m => m.id === char.mapId) || MAP_DB.at(0);
