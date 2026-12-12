export const ITEM_GRADES = {
  common:    { name: '一般', color: '#cccccc', safeEnhance: 6 },
  uncommon:  { name: '優良', color: '#2ecc71', safeEnhance: 6 },
  rare:      { name: '稀有', color: '#3498db', safeEnhance: 6 },
  hero:      { name: '英雄', color: '#e74c3c', safeEnhance: 4 },
  legend:    { name: '傳說', color: '#9b59b6', safeEnhance: 4 },
  mythic:    { name: '神話', color: '#f1c40f', safeEnhance: 0 }
};

export const ITEM_DB = {
  w_short_sword: { id: 'w_short_sword', name: '銀長劍', slot: 'weapon', weaponType: 'one_hand_sword', grade: 'common', atk: 8, hit: 2, price: 500 },
  w_two_hand:    { id: 'w_two_hand', name: '瑟魯基之劍', slot: 'weapon', weaponType: 'two_hand_sword', grade: 'rare', atk: 18, hit: 3, price: 3500 },
  w_dagger:      { id: 'w_dagger', name: '幽暗雙刀', slot: 'weapon', weaponType: 'dagger', grade: 'rare', atk: 15, crit: 8, price: 3200 },
  w_bow:         { id: 'w_bow', name: '赤焰之弓', slot: 'weapon', weaponType: 'bow', grade: 'rare', atk: 16, hit: 5, price: 3400 },
  w_staff:       { id: 'w_staff', name: '瑪那魔杖', slot: 'weapon', weaponType: 'staff', grade: 'rare', matk: 18, mp: 50, price: 3600 },
  w_spear:       { id: 'w_spear', name: '激怒長槍', slot: 'weapon', weaponType: 'spear', grade: 'uncommon', atk: 14, price: 1800 },
  w_axe:         { id: 'w_axe', name: '狂戰士斧', slot: 'weapon', weaponType: 'axe', grade: 'uncommon', atk: 15, price: 1900 },
  w_blunt:       { id: 'w_blunt', name: '神聖戰錘', slot: 'weapon', weaponType: 'blunt', grade: 'hero', atk: 24, matk: 12, price: 12000 },
  w_frostmourne: {
    id: 'w_frostmourne', name: '霜之哀傷', slot: 'weapon', weaponType: 'class_frostmourne',
    grade: 'mythic', reqClass: 'paladin', reqLv: 52, atk: 58, matk: 35, hit: 15, crit: 15,
    special: '傷害轉護盾額外增加70個百分點（總計100%）', price: 0
  },

  a_helm:     { id: 'a_helm', name: '抗魔法頭盔', slot: 'helm', grade: 'uncommon', def: 3, mdef: 5, price: 1200 },
  a_armor:    { id: 'a_armor', name: '死亡騎士盔甲', slot: 'armor', grade: 'hero', def: 12, hp: 120, price: 15000 },
  a_cloak:    { id: 'a_cloak', name: '保護斗篷', slot: 'cloak', grade: 'uncommon', def: 2, mdef: 4, price: 1100 },
  a_shield:   { id: 'a_shield', name: '神聖反射盾牌', slot: 'shield', grade: 'rare', def: 5, mdef: 5, price: 4000 },
  a_gloves:   { id: 'a_gloves', name: '力量手套', slot: 'gloves', grade: 'rare', def: 3, atk: 3, price: 4200 },
  a_boots:    { id: 'a_boots', name: '鋼鐵長靴', slot: 'boots', grade: 'uncommon', def: 4, price: 1300 },
  a_belt:     { id: 'a_belt', name: '歐吉皮帶', slot: 'belt', grade: 'rare', def: 2, hp: 60, price: 4500 },
  a_amulet:   { id: 'a_amulet', name: '靈魂護身符', slot: 'amulet', grade: 'rare', mdef: 6, mp: 40, price: 3800 },
  a_ring:     { id: 'a_ring', name: '滅魔戒指', slot: 'ring', grade: 'rare', mdef: 8, price: 3900 },
  a_necklace: { id: 'a_necklace', name: '勇士項鍊', slot: 'necklace', grade: 'rare', atk: 4, hit: 3, price: 4100 },
  a_earring:  { id: 'a_earring', name: '倫提斯耳環', slot: 'earring', grade: 'hero', def: 4, hp: 80, price: 9000 },

  a_arthas_armor: {
    id: 'a_arthas_armor', name: '巫妖王阿薩斯戰甲', slot: 'armor', grade: 'mythic',
    reqClass: 'paladin', reqLv: 52, def: 28, mdef: 25, hp: 500,
    special: '阿薩斯套裝核心：護盾最大值提升200%（基礎3倍）', price: 0
  },

  c_hp_pot:      { id: 'c_hp_pot', name: '濃縮終極治癒藥水', slot: 'consumable', healHp: 180, price: 80 },
  c_mp_pot:      { id: 'c_mp_pot', name: '藍色藥水 (MP)', slot: 'consumable', healMp: 60, price: 120 },
  c_scroll_w:    { id: 'c_scroll_w', name: '對武器施法的卷軸', slot: 'scroll', target: 'weapon', bless: false, price: 2500 },
  c_scroll_wb:   { id: 'c_scroll_wb', name: '受祝福的對武器施法卷軸', slot: 'scroll', target: 'weapon', bless: true, price: 12000 },
  c_scroll_a:    { id: 'c_scroll_a', name: '對盔甲施法的卷軸', slot: 'scroll', target: 'armor', bless: false, price: 2000 },
  c_protect:     { id: 'c_protect', name: '裝備強化保護卷軸', slot: 'protect', price: 18000 },
  c_rebirth_pot: { id: 'c_rebirth_pot', name: '轉生聖水 (99級專用)', slot: 'rebirth', price: 0 }
};

export const COLLECTION_DB = [
  { id: 'col_novice', name: '說話之島新兵', reqItems: ['w_short_sword', 'a_helm'], bonus: { atk: 3, def: 2 }, desc: '物理攻擊 +3, 物理防禦 +2' },
  { id: 'col_knight', name: '亞丁精銳武裝', reqItems: ['w_two_hand', 'a_armor', 'a_shield'], bonus: { hp: 150, atk: 6 }, desc: '最大HP +150, 物理攻擊 +6' },
  { id: 'col_lich',   name: '巫妖王的傳承', reqItems: ['w_frostmourne', 'a_arthas_armor'], bonus: { atk: 20, matk: 20, def: 15 }, desc: '全攻擊 +20, 物理防禦 +15' }
];
