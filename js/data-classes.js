export const CLASS_DB = {
  royal: {
    id: 'royal',
    name: '王族',
    role: '血盟領袖／團隊光環',
    desc: '亞丁王國正統繼承人，具備血盟號召力與全體能力增幅光環。',
    allowedWeapons: ['one_hand_sword', 'dagger', 'spear', 'axe'],
    baseStats: { STR: 13, DEX: 10, CON: 12, INT: 10, WIS: 11, CHA: 19 },
    growth: { hpPerLv: 16, mpPerLv: 5, atkPerLv: 0.4, defPerLv: 0.3 },
    range: 1,
    skills: ['王者之劍', '灼熱武器', '閃亮盾牌', '呼喚盟友']
  },
  knight: {
    id: 'knight',
    name: '騎士',
    role: '近戰衝鋒／高防坦傷',
    desc: '擁有極高體力與物理爆發力，擅長衝擊之暈控制戰場。',
    allowedWeapons: ['one_hand_sword', 'two_hand_sword', 'spear', 'axe', 'blunt'],
    baseStats: { STR: 16, DEX: 12, CON: 16, INT: 8, WIS: 10, CHA: 13 },
    growth: { hpPerLv: 22, mpPerLv: 3, atkPerLv: 0.6, defPerLv: 0.5 },
    range: 1,
    skills: ['衝擊之暈', '增幅防禦', '尖刺盔甲', '反擊屏障']
  },
  elf: {
    id: 'elf',
    name: '精靈',
    role: '遠程狙擊／元素精靈魔法',
    desc: '森林守護者，精通遠距離弓箭射擊與四大自然元素魔法。',
    allowedWeapons: ['bow', 'one_hand_sword', 'dagger'],
    baseStats: { STR: 11, DEX: 17, CON: 12, INT: 12, WIS: 13, CHA: 10 },
    growth: { hpPerLv: 14, mpPerLv: 7, atkPerLv: 0.5, defPerLv: 0.3 },
    range: 6,
    skills: ['三重矢', '暴風神射', '魂體轉換', '生命之泉']
  },
  mage: {
    id: 'mage',
    name: '法師',
    role: '毀滅範圍魔法／強力治癒',
    desc: '掌握究極魔法與神聖治癒術，具備最強範圍清怪與續戰能力。',
    allowedWeapons: ['staff', 'dagger'],
    baseStats: { STR: 8, DEX: 9, CON: 12, INT: 18, WIS: 18, CHA: 10 },
    growth: { hpPerLv: 11, mpPerLv: 12, atkPerLv: 0.2, defPerLv: 0.2 },
    range: 5,
    skills: ['究極光裂術', '流星雨', '高階治癒術', '聖結界']
  },
  darkelf: {
    id: 'darkelf',
    name: '黑暗妖精',
    role: '高暴擊刺客／高迴避爆發',
    desc: '隱匿於暗影中的刺殺者，擁有極致暴擊率與閃避能力。',
    allowedWeapons: ['dagger', 'one_hand_sword'],
    baseStats: { STR: 15, DEX: 16, CON: 11, INT: 11, WIS: 11, CHA: 11 },
    growth: { hpPerLv: 15, mpPerLv: 6, atkPerLv: 0.65, defPerLv: 0.35 },
    range: 1,
    skills: ['暗影閃避', '燃燒鬥志', '雙重破壞', '毒性抵抗']
  },
  dragonknight: {
    id: 'dragonknight',
    name: '龍鬥士',
    role: '弱點曝光／破甲輸出',
    desc: '繼承龍族血脈的戰士，能揭露敵人弱點並造成毀滅性連鎖傷害。',
    allowedWeapons: ['two_hand_sword', 'one_hand_sword', 'blunt'],
    baseStats: { STR: 17, DEX: 12, CON: 15, INT: 10, WIS: 11, CHA: 10 },
    growth: { hpPerLv: 20, mpPerLv: 5, atkPerLv: 0.65, defPerLv: 0.4 },
    range: 2,
    skills: ['屠宰者', '龍之護鎧', '恐懼無助', '覺醒：安塔瑞斯']
  },
  illusionist: {
    id: 'illusionist',
    name: '幻術師',
    role: '精神干擾／真實傷害',
    desc: '操縱幻象與精神力量的智者，攻擊無視部分物理防禦。',
    allowedWeapons: ['staff', 'blunt'],
    baseStats: { STR: 10, DEX: 11, CON: 12, INT: 17, WIS: 15, CHA: 10 },
    growth: { hpPerLv: 13, mpPerLv: 10, atkPerLv: 0.45, defPerLv: 0.3 },
    range: 3,
    skills: ['立方：衝擊', '幻覺：巫妖', '鏡像', '疼痛的歡愉']
  },
  paladin: {
    id: 'paladin',
    name: '聖騎士',
    role: '神聖護盾／傷害轉盾永動機',
    desc: '融合魔獸聖騎士聖光之力的傳奇職業，造成有效傷害可轉化為聖光護盾，52級可承接巫妖王阿薩斯傳承。',
    allowedWeapons: ['one_hand_sword', 'two_hand_sword', 'blunt', 'spear', 'class_frostmourne'],
    baseStats: { STR: 15, DEX: 11, CON: 14, INT: 11, WIS: 14, CHA: 10 },
    growth: { hpPerLv: 19, mpPerLv: 7, atkPerLv: 0.55, defPerLv: 0.45 },
    range: 1,
    skills: [
      '神聖震擊', '聖光術', '神聖治療', '神聖祝福',
      '聖盾術', '正義盾擊', '保護祝福', '神聖壁壘',
      '十字軍打擊', '審判', '神聖風暴', '復仇之怒',
      '神聖化身', '無敵聖盾', '聖光審判'
    ]
  }
};
