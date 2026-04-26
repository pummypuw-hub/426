import type { Trait } from '@/types'

export const traits: Trait[] = [
  {
    id: 'demacia',
    name: '德玛西亚',
    description: '德玛西亚英雄获得额外的护甲和魔法抗性',
    icon: '🛡️',
    levels: [
      { count: 2, effect: '+20 护甲和魔法抗性', color: '#4CAF50' },
      { count: 4, effect: '+40 护甲和魔法抗性', color: '#2196F3' },
      { count: 6, effect: '+70 护甲和魔法抗性', color: '#FF9800' }
    ],
    heroIds: [1, 2, 8]
  },
  {
    id: 'ionia',
    name: '艾欧尼亚',
    description: '艾欧尼亚英雄获得额外的攻击速度',
    icon: '🌸',
    levels: [
      { count: 2, effect: '+20% 攻击速度', color: '#4CAF50' },
      { count: 4, effect: '+40% 攻击速度', color: '#2196F3' },
      { count: 6, effect: '+70% 攻击速度', color: '#FF9800' }
    ],
    heroIds: [3, 6]
  },
  {
    id: 'void',
    name: '虚空',
    description: '虚空英雄的技能可以造成额外的真实伤害',
    icon: '🌀',
    levels: [
      { count: 2, effect: '+10% 真实伤害', color: '#4CAF50' },
      { count: 4, effect: '+25% 真实伤害', color: '#2196F3' },
      { count: 6, effect: '+50% 真实伤害', color: '#FF9800' }
    ],
    heroIds: [4]
  },
  {
    id: 'shadow_isles',
    name: '暗影岛',
    description: '暗影岛英雄在战斗中可以吸取敌人的生命值',
    icon: '💀',
    levels: [
      { count: 2, effect: '+10% 生命偷取', color: '#4CAF50' },
      { count: 4, effect: '+25% 生命偷取', color: '#2196F3' },
      { count: 6, effect: '+40% 生命偷取', color: '#FF9800' }
    ],
    heroIds: [5]
  },
  {
    id: 'fighter',
    name: '战士',
    description: '战士英雄获得额外的生命值和攻击力',
    icon: '⚔️',
    levels: [
      { count: 2, effect: '+150 生命值, +15 攻击力', color: '#4CAF50' },
      { count: 4, effect: '+300 生命值, +30 攻击力', color: '#2196F3' },
      { count: 6, effect: '+500 生命值, +50 攻击力', color: '#FF9800' }
    ],
    heroIds: [1, 3, 6, 7]
  },
  {
    id: 'mage',
    name: '法师',
    description: '法师英雄获得额外的法术强度',
    icon: '✨',
    levels: [
      { count: 2, effect: '+30 法术强度', color: '#4CAF50' },
      { count: 4, effect: '+60 法术强度', color: '#2196F3' },
      { count: 6, effect: '+100 法术强度', color: '#FF9800' }
    ],
    heroIds: [2, 7]
  },
  {
    id: 'assassin',
    name: '刺客',
    description: '刺客英雄获得额外的暴击几率',
    icon: '🗡️',
    levels: [
      { count: 2, effect: '+15% 暴击几率', color: '#4CAF50' },
      { count: 4, effect: '+30% 暴击几率', color: '#2196F3' },
      { count: 6, effect: '+50% 暴击几率', color: '#FF9800' }
    ],
    heroIds: [3, 4, 6, 8]
  },
  {
    id: 'tank',
    name: '坦克',
    description: '坦克英雄获得额外的生命值',
    icon: '🏰',
    levels: [
      { count: 2, effect: '+200 生命值', color: '#4CAF50' },
      { count: 4, effect: '+400 生命值', color: '#2196F3' },
      { count: 6, effect: '+700 生命值', color: '#FF9800' }
    ],
    heroIds: [1]
  },
  {
    id: 'marksman',
    name: '射手',
    description: '射手英雄获得额外的攻击速度和暴击伤害',
    icon: '🏹',
    levels: [
      { count: 2, effect: '+20% 攻击速度, +10% 暴击伤害', color: '#4CAF50' },
      { count: 4, effect: '+40% 攻击速度, +25% 暴击伤害', color: '#2196F3' },
      { count: 6, effect: '+60% 攻击速度, +40% 暴击伤害', color: '#FF9800' }
    ],
    heroIds: [4, 8]
  },
  {
    id: 'support',
    name: '辅助',
    description: '辅助英雄获得额外的技能急速',
    icon: '🤝',
    levels: [
      { count: 2, effect: '+20 技能急速', color: '#4CAF50' },
      { count: 4, effect: '+40 技能急速', color: '#2196F3' },
      { count: 6, effect: '+60 技能急速', color: '#FF9800' }
    ],
    heroIds: [2, 5]
  }
]

export default traits
