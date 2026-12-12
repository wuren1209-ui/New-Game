export const MAP_DB = [
  { id: 'village',  name: '說話之島村莊', type: '安全區', safeZone: true,  reqLv: 1,  monsters: [] },
  { id: 'field',    name: '說話之島野外', type: '野外地區', safeZone: false, reqLv: 1,  monsters: ['m_slime', 'm_goblin', 'm_orc'] },
  { id: 'forest',   name: '妖精森林',     type: '森林',     safeZone: false, reqLv: 12, monsters: ['m_orc_archer', 'm_arachne'] },
  { id: 'cave',     name: '歐瑞雪壁洞穴', type: '洞穴',     safeZone: false, reqLv: 25, monsters: ['m_yeti', 'm_ice_golem'] },
  { id: 'desert',   name: '風木沙漠',     type: '沙漠',     safeZone: false, reqLv: 35, monsters: ['m_scorpion', 'm_basilisk'] },
  { id: 'dungeon',  name: '古魯丁地下城', type: '地下城',   safeZone: false, reqLv: 45, monsters: ['m_skeleton_guard', 'm_ghoul', 'boss_dk'] },
  { id: 'ruins',    name: '古代巨人遺跡', type: '古代遺跡', safeZone: false, reqLv: 55, monsters: ['m_ancient_giant', 'm_lich_servant'] },
  { id: 'highland', name: '傲慢之塔頂層', type: '高等狩獵區', safeZone: false, reqLv: 75, monsters: ['m_grim_reaper_guard'] },
  { id: 'boss_lair',name: '冰封王座禁地', type: 'BOSS專屬區', safeZone: false, reqLv: 52, monsters: ['boss_lich_king', 'boss_antharas'] }
];

export const MONSTER_DB = {
  m_slime:      { id: 'm_slime', name: '變形怪史萊姆', category: '一般怪物', lv: 2, hp: 90, mp: 10, atk: 10, def: 2, spd: 60, exp: 35, adena: 80, respawnSec: 4, drops: [{ itemId: 'c_hp_pot', rate: 0.4 }, { itemId: 'w_short_sword', rate: 0.08 }] },
  m_goblin:     { id: 'm_goblin', name: '妖魔巡守', category: '一般怪物', lv: 5, hp: 160, mp: 20, atk: 18, def: 4, spd: 75, exp: 75, adena: 160, respawnSec: 4, drops: [{ itemId: 'c_hp_pot', rate: 0.45 }, { itemId: 'a_helm', rate: 0.06 }] },
  m_orc:        { id: 'm_orc', name: '狂暴妖魔鬥士', category: '精英怪物', lv: 10, hp: 320, mp: 30, atk: 28, def: 8, spd: 80, exp: 160, adena: 350, respawnSec: 6, drops: [{ itemId: 'c_scroll_a', rate: 0.1 }, { itemId: 'a_boots', rate: 0.08 }] },
  m_orc_archer: { id: 'm_orc_archer', name: '黑暗森林射手', category: '一般怪物', lv: 16, hp: 480, mp: 40, atk: 42, def: 10, spd: 85, exp: 290, adena: 600, respawnSec: 5, drops: [{ itemId: 'w_bow', rate: 0.05 }, { itemId: 'c_mp_pot', rate: 0.35 }] },
  m_arachne:    { id: 'm_arachne', name: '巨型毒蜘蛛', category: '稀有怪物', lv: 22, hp: 820, mp: 60, atk: 58, def: 15, spd: 95, exp: 520, adena: 1100, respawnSec: 8, drops: [{ itemId: 'w_dagger', rate: 0.05 }, { itemId: 'c_scroll_w', rate: 0.12 }] },
  m_yeti:       { id: 'm_yeti', name: '暴風雪人', category: '精英怪物', lv: 30, hp: 1450, mp: 80, atk: 82, def: 22, spd: 75, exp: 950, adena: 2100, respawnSec: 6, drops: [{ itemId: 'a_cloak', rate: 0.1 }, { itemId: 'a_shield', rate: 0.06 }] },
  m_ice_golem:  { id: 'm_ice_golem', name: '寒冰魔像', category: '稀有怪物', lv: 34, hp: 2100, mp: 100, atk: 98, def: 32, spd: 55, exp: 1350, adena: 2800, respawnSec: 8, drops: [{ itemId: 'w_blunt', rate: 0.04 }] },
  m_scorpion:   { id: 'm_scorpion', name: '沙漠巨蠍', category: '一般怪物', lv: 40, hp: 2800, mp: 100, atk: 120, def: 36, spd: 90, exp: 1900, adena: 3800, respawnSec: 5, drops: [{ itemId: 'a_belt', rate: 0.06 }] },
  m_basilisk:   { id: 'm_basilisk', name: '石化蜥蜴', category: '精英怪物', lv: 44, hp: 3600, mp: 120, atk: 145, def: 42, spd: 85, exp: 2500, adena: 4900, respawnSec: 7, drops: [{ itemId: 'a_ring', rate: 0.06 }] },
  m_skeleton_guard: { id: 'm_skeleton_guard', name: '地監骷髏警衛', category: '精英怪物', lv: 48, hp: 4800, mp: 150, atk: 175, def: 50, spd: 95, exp: 3400, adena: 6500, respawnSec: 6, drops: [{ itemId: 'w_two_hand', rate: 0.07 }] },
  m_ghoul:      { id: 'm_ghoul', name: '食屍鬼領主', category: '稀有怪物', lv: 51, hp: 6200, mp: 200, atk: 205, def: 58, spd: 90, exp: 4500, adena: 8200, respawnSec: 8, drops: [{ itemId: 'c_scroll_wb', rate: 0.08 }] },
  boss_dk:      { id: 'boss_dk', name: '死亡騎士 (區域BOSS)', category: '區域BOSS', lv: 55, hp: 28000, mp: 1000, atk: 320, def: 85, spd: 110, exp: 25000, adena: 50000, respawnSec: 30, drops: [{ itemId: 'a_armor', rate: 0.35 }, { itemId: 'c_protect', rate: 0.4 }] },
  m_ancient_giant: { id: 'm_ancient_giant', name: '古代守護巨人', category: '精英怪物', lv: 65, hp: 14000, mp: 400, atk: 360, def: 95, spd: 70, exp: 11000, adena: 18000, respawnSec: 7, drops: [{ itemId: 'a_earring', rate: 0.07 }] },
  m_lich_servant:  { id: 'm_lich_servant', name: '天譴軍團大法師', category: '稀有怪物', lv: 72, hp: 19500, mp: 800, atk: 430, def: 110, spd: 85, exp: 16500, adena: 26000, respawnSec: 9, drops: [{ itemId: 'w_staff', rate: 0.1 }] },
  m_grim_reaper_guard: { id: 'm_grim_reaper_guard', name: '鐮刀死神親衛隊', category: '精英怪物', lv: 85, hp: 42000, mp: 1200, atk: 650, def: 160, spd: 115, exp: 42000, adena: 65000, respawnSec: 8, drops: [{ itemId: 'c_scroll_wb', rate: 0.15 }] },
  boss_lich_king: { id: 'boss_lich_king', name: '巫妖王阿薩斯幻影 (BOSS)', category: '隱藏BOSS', lv: 60, hp: 45000, mp: 3000, atk: 420, def: 115, spd: 105, exp: 55000, adena: 100000, respawnSec: 45, drops: [{ itemId: 'c_protect', rate: 0.6 }] },
  boss_antharas:  { id: 'boss_antharas', name: '地龍安塔瑞斯 (世界BOSS)', category: '世界BOSS', lv: 95, hp: 180000, mp: 9999, atk: 1150, def: 280, spd: 100, exp: 250000, adena: 500000, respawnSec: 60, drops: [{ itemId: 'c_scroll_wb', rate: 0.8 }] }
};
