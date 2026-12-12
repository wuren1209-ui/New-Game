import { CLASS_DB } from './data-classes.js';
import { ITEM_DB, COLLECTION_DB } from './data-items.js';
import { MORPH_DB, DOLL_DB } from './data-gacha.js';

export const PALADIN_SKILLS = [
  { id: 'holy_shock',    name: '神聖震擊', branch: '神聖系', reqLv: 1,  mp: 12, cd: 3,  mult: 1.45, isMagic: true,  healRatio: 0.25 },
  { id: 'holy_light',    name: '聖光術',   branch: '神聖系', reqLv: 5,  mp: 18, cd: 5,  mult: 0,    isMagic: true,  healRatio: 0.45 },
  { id: 'divine_heal',   name: '神聖治療', branch: '神聖系', reqLv: 20, mp: 35, cd: 8,  mult: 0,    isMagic: true,  healRatio: 0.85 },
  { id: 'holy_blessing', name: '神聖祝福', branch: '神聖系', reqLv: 30, mp: 30, cd: 15, mult: 1.1,  isMagic: true,  shieldBoost: 0.2 },
  { id: 'sacred_shield', name: '聖盾術',   branch: '防禦系', reqLv: 8,  mp: 20, cd: 10, mult: 0,    isMagic: false, shieldBoost: 0.5 },
  { id: 'shield_of_right',name:'正義盾擊', branch: '防禦系', reqLv: 15, mp: 16, cd: 4,  mult: 1.65, isMagic: false },
  { id: 'blessing_prot', name: '保護祝福', branch: '防禦系', reqLv: 28, mp: 28, cd: 14, mult: 0,    isMagic: false, shieldBoost: 0.4 },
  { id: 'divine_bulwark',name: '神聖壁壘', branch: '防禦系', reqLv: 40, mp: 40, cd: 18, mult: 1.2,  isMagic: false, shieldBoost: 0.75 },
  { id: 'crusader_strike',name:'十字軍打擊',branch:'戰鬥系', reqLv: 3,  mp: 10, cd: 2.5,mult: 1.5,  isMagic: false },
  { id: 'judgment',      name: '審判',     branch: '戰鬥系', reqLv: 12, mp: 18, cd: 4.5,mult: 1.85, isMagic: true },
  { id: 'divine_storm',  name: '神聖風暴', branch: '戰鬥系', reqLv: 25, mp: 28, cd: 6,  mult: 2.1,  isMagic: false, aoe: true },
  { id: 'avenging_wrath',name: '復仇之怒', branch: '戰鬥系', reqLv: 38, mp: 45, cd: 16, mult: 2.6,  isMagic: false },
  { id: 'divine_avatar', name: '神聖化身', branch: '終極系', reqLv: 48, mp: 60, cd: 22, mult: 2.8,  isMagic: true,  shieldBoost: 0.6 },
  { id: 'invincible_sh', name: '無敵聖盾', branch: '終極系', reqLv: 52, mp: 70, cd: 25, mult: 0,    isMagic: false, shieldBoost: 1.0 },
  { id: 'light_verdict', name: '聖光審判', branch: '終極系', reqLv: 60, mp: 85, cd: 20, mult: 3.6,  isMagic: true,  aoe: true }
];

export const CombatFormula = {
  calcDerivedStats(char) {
    const cls = CLASS_DB[char.classId];
    const s = char.stats;
    const lv = char.level;

    let eq = { atk: 0, matk: 0, def: 0, mdef: 0, hp: 0, mp: 0, hit: 0, eva: 0, crit: 0 };
    const equipped = char.equipped || {};
    Object.values(equipped).forEach(entry => {
      if (!entry) return;
      const base = ITEM_DB[entry.itemId];
      if (!base) return;
      const enh = entry.enhance || 0;
      eq.atk  += (base.atk || 0) + (base.slot === 'weapon' ? enh * 3 : 0);
      eq.matk += (base.matk || 0) + (base.slot === 'weapon' ? enh * 2 : 0);
      eq.def  += (base.def || 0) + (base.slot !== 'weapon' ? enh * 2 : 0);
      eq.mdef += (base.mdef || 0) + (base.slot !== 'weapon' ? enh * 1 : 0);
      eq.hp   += (base.hp || 0);
      eq.mp   += (base.mp || 0);
      eq.hit  += (base.hit || 0) + (base.slot === 'weapon' ? Math.floor(enh / 2) : 0);
      eq.crit += (base.crit || 0);
    });

    (char.completedCollections || new Array()).forEach(colId => {
      const col = COLLECTION_DB.find(c => c.id === colId);
      if (col && col.bonus) {
        eq.atk += col.bonus.atk || 0;
        eq.matk += col.bonus.matk || 0;
        eq.def += col.bonus.def || 0;
        eq.hp += col.bonus.hp || 0;
      }
    });

    const morph = MORPH_DB.find(m => m.id === char.activeMorph) || { atkSpd: 0, moveSpd: 0, atk: 0, def: 0 };
    const doll = DOLL_DB.find(d => d.id === char.activeDoll) || { expBonus: 0, atk: 0, def: 0, weight: 0 };
    const chaMult = 1 + (s.CHA - 10) * 0.02;

    const maxHp = Math.floor(100 + lv * cls.growth.hpPerLv + s.CON * 18 + eq.hp);
    const maxMp = Math.floor(40 + lv * cls.growth.mpPerLv + s.INT * 8 + s.WIS * 6 + eq.mp);

    let maxShield = 0;
    const hasArthasSet = equipped.armor?.itemId === 'a_arthas_armor';
    const hasFrostmourne = equipped.weapon?.itemId === 'w_frostmourne';

    if (char.classId === 'paladin') {
      const initWis = char.initialStats.WIS;
      const baseShield = Math.floor(((initWis + lv) * lv) / 2);
      maxShield = hasArthasSet ? baseShield * 3 : baseShield;
    }

    const physAtk = Math.floor(10 + lv * cls.growth.atkPerLv + s.STR * 2.2 + (char.classId === 'elf' ? s.DEX * 1.8 : 0) + eq.atk + morph.atk + Math.floor(doll.atk * chaMult));
    const magicAtk = Math.floor(8 + lv * 0.4 + s.INT * 2.5 + eq.matk);
    const physDef = Math.floor(lv * cls.growth.defPerLv + Math.floor(s.CON * 0.8) + Math.floor(s.DEX * 0.5) + eq.def + morph.def + Math.floor(doll.def * chaMult));
    const magicDef = Math.floor(lv * 0.3 + s.WIS * 1.8 + eq.mdef);

    const hitRate = Math.min(99, Math.floor(75 + lv * 0.5 + s.DEX * 1.2 + eq.hit));
    const dodgeRate = Math.min(75, Math.floor(5 + lv * 0.3 + s.DEX * 1.1 + eq.eva));
    const critRate = Math.min(80, Math.floor(5 + s.DEX * 0.9 + eq.crit));
    const atkSpeed = +(1.0 + s.DEX * 0.025 + morph.atkSpd).toFixed(2);
    const moveSpeed = Math.floor(120 + s.DEX * 1.5 + morph.moveSpd);
    const maxWeight = 1000 + s.STR * 60 + s.CON * 40 + Math.floor((doll.weight || 0) * chaMult);
    const expRate = +(1.0 + (doll.expBonus || 0) * chaMult).toFixed(2);

    return {
      maxHp, maxMp, maxShield, hasArthasSet, hasFrostmourne,
      physAtk, magicAtk, physDef, magicDef,
      hitRate, dodgeRate, critRate,
      atkSpeed, moveSpeed, maxWeight, expRate
    };
  },

  resolveAttack(attacker, target, skillMultiplier = 1.0, isMagic = false) {
    const finalHit = Math.max(15, Math.min(98, attacker.hitRate - (target.dodgeRate || 5)));
    if (Math.random() * 100 > finalHit) {
      return { hit: false, damage: 0, effectiveDamage: 0, crit: false, shieldGained: 0 };
    }

    const rawAtk = isMagic ? attacker.magicAtk : attacker.physAtk;
    const rawDef = isMagic ? (target.magicDef || target.def || 0) : (target.physDef || target.def || 0);
    let dmg = Math.max(1, Math.floor(rawAtk * skillMultiplier - rawDef * 0.55));

    const isCrit = Math.random() * 100 < attacker.critRate;
    if (isCrit) dmg = Math.floor(dmg * 1.65);

    const effectiveDamage = target.isInvulnerable ? 0 : dmg;

    let shieldGained = 0;
    if (attacker.classId === 'paladin' && effectiveDamage > 0) {
      const convertRate = attacker.hasFrostmourne ? 1.0 : 0.30;
      shieldGained = Math.floor(effectiveDamage * convertRate);
    }

    return { hit: true, damage: dmg, effectiveDamage, crit: isCrit, shieldGained };
  },

  applyIncomingDamage(charState, maxShield, incomingDmg) {
    let remaining = incomingDmg;
    let absorbed = 0;
    if (charState.shield > 0) {
      absorbed = Math.min(charState.shield, remaining);
      charState.shield -= absorbed;
      remaining -= absorbed;
    }
    charState.hp = Math.max(0, charState.hp - remaining);
    return { absorbed, hpLost: remaining };
  }
};
