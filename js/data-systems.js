import { getTaipeiDateStr } from './data-gacha.js';

export const DAILY_QUEST_TEMPLATES = [
  { id: 'dq_kill_30',    name: '狩獵行動：擊殺 30 隻怪物', type: 'kill', target: 30, reward: 10 },
  { id: 'dq_kill_100',   name: '清剿魔物：擊殺 100 隻怪物', type: 'kill', target: 100, reward: 10 },
  { id: 'dq_skill_15',   name: '奧義修煉：施放技能 15 次', type: 'skill', target: 15, reward: 10 },
  { id: 'dq_enhance_1',  name: '鐵匠試煉：進行裝備強化 1 次', type: 'enhance', target: 1, reward: 10 },
  { id: 'dq_gacha_10',   name: '命運召喚：抽取變身或娃娃 10 次', type: 'gacha', target: 10, reward: 10 },
  { id: 'dq_boss_1',     name: '強敵討伐：擊敗 1 隻 BOSS', type: 'boss', target: 1, reward: 10 },
  { id: 'dq_map_2',      name: '大陸探索：切換地圖區域 2 次', type: 'map', target: 2, reward: 10 },
  { id: 'dq_pk_1',       name: '榮耀對決：進行競技場 PK 1 次', type: 'pk', target: 1, reward: 10 },
  { id: 'dq_potion_10',  name: '戰場補給：使用藥水 10 次', type: 'potion', target: 10, reward: 10 },
  { id: 'dq_collect_5',  name: '戰利品搜集：拾取 5 件戰利品', type: 'loot', target: 5, reward: 10 }
];

export const ARENA_RIVALS = [
  { name: '說話之島守衛長', classId: 'knight', level: 25, atk: 95, def: 35, hp: 1800, rewardGold: 5000 },
  { name: '森林暗殺者',     classId: 'darkelf', level: 42, atk: 185, def: 52, hp: 4200, rewardGold: 15000 },
  { name: '紅騎士團團長',   classId: 'paladin', level: 55, atk: 290, def: 90, hp: 9500, rewardGold: 40000 },
  { name: '傲慢之塔支配者', classId: 'dragonknight', level: 80, atk: 580, def: 170, hp: 28000, rewardGold: 120000 }
];

export const GameSystems = {
  syncDailyState(char) {
    const today = getTaipeiDateStr();
    if (char.dailyDate !== today) {
      char.dailyDate = today;
      char.dailyMorphTickets = 50;
      char.dailyDollTickets = 50;
      char.dailyProgress = {};
      char.dailyClaimed = {};
      char.dailyAllClaimed = false;
    }
  },

  addQuestProgress(char, type, amount = 1) {
    this.syncDailyState(char);
    char.dailyProgress[type] = (char.dailyProgress[type] || 0) + amount;
  },

  calcOfflineReward(char, derivedStats) {
    if (!char.lastSaved) return null;
    const elapsedSec = Math.floor((Date.now() - char.lastSaved) / 1000);
    if (elapsedSec < 60) return null;
    const cappedSec = Math.min(elapsedSec, 8 * 3600);
    const kills = Math.floor((cappedSec / 5) * Math.min(2.5, derivedStats.atkSpeed));
    const expGain = Math.floor(kills * (25 + char.level * 18) * derivedStats.expRate);
    const adenaGain = Math.floor(kills * (45 + char.level * 22));
    return { minutes: Math.floor(cappedSec / 60), kills, expGain, adenaGain };
  }
};
