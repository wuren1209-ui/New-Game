export const MORPH_DB = [
  { id: 'm_knight_base', name: '見習騎士', grade: '一般', atkSpd: 0.05, moveSpd: 5, atk: 2, def: 1 },
  { id: 'm_orc_scout',   name: '妖魔斥候', grade: '高級', atkSpd: 0.12, moveSpd: 12, atk: 5, def: 2 },
  { id: 'm_dark_ranger', name: '黑暗巡守', grade: '稀有', atkSpd: 0.22, moveSpd: 18, atk: 10, def: 5 },
  { id: 'm_death_knight',name: '真·死亡騎士', grade: '英雄', atkSpd: 0.35, moveSpd: 25, atk: 20, def: 12 },
  { id: 'm_baphomet',    name: '巴風特', grade: '傳說', atkSpd: 0.50, moveSpd: 35, atk: 35, def: 20 },
  { id: 'm_arthas_morph',name: '巫妖王化身', grade: '神話', atkSpd: 0.75, moveSpd: 45, atk: 60, def: 35 }
];

export const DOLL_DB = [
  { id: 'd_slime',   name: '史萊姆娃娃', grade: '一般', expBonus: 0.05, atk: 1, def: 1, weight: 100 },
  { id: 'd_elder',   name: '長老娃娃',   grade: '高級', expBonus: 0.10, atk: 3, def: 2, weight: 200 },
  { id: 'd_succubus',name: '思克巴娃娃', grade: '稀有', expBonus: 0.18, atk: 6, def: 4, weight: 350 },
  { id: 'd_dk',      name: '死亡騎士娃娃', grade: '英雄', expBonus: 0.30, atk: 14, def: 8, weight: 500 },
  { id: 'd_demon',   name: '惡魔娃娃',   grade: '傳說', expBonus: 0.45, atk: 25, def: 15, weight: 800 },
  { id: 'd_antharas',name: '安塔瑞斯龍娃娃', grade: '神話', expBonus: 0.70, atk: 45, def: 28, weight: 1500 }
];

export function getTaipeiDateStr() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
}

export function rollPool(poolList) {
  const r = Math.random() * 100;
  let targetGrade = '一般';
  if (r < 1.5) targetGrade = '神話';
  else if (r < 5) targetGrade = '傳說';
  else if (r < 14) targetGrade = '英雄';
  else if (r < 34) targetGrade = '稀有';
  else if (r < 64) targetGrade = '高級';
  const candidates = poolList.filter(x => x.grade === targetGrade);
  return candidates.at(Math.floor(Math.random() * candidates.length)) || poolList.at(0);
}
