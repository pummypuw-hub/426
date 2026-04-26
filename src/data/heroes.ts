import type { Hero } from '@/types'

export const heroes: Hero[] = [
  {
    id: 1,
    name: '盖伦',
    title: '德玛西亚之力',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Garen.png',
    roles: ['战士', '坦克'],
    position: '上路',
    tags: ['德玛西亚', '坦克', '战士'],
    stats: {
      attack: 7,
      defense: 9,
      magic: 1,
      difficulty: 2,
      hp: 620,
      mp: 0,
      moveSpeed: 345,
      attackRange: 175
    },
    description: '盖伦是一名强大的战士，擅长在战场上冲锋陷阵，保护队友并打击敌人。',
    skills: [
      {
        name: '致命打击',
        key: 'Q',
        description: '盖伦移除身上的所有减速效果，并获得移动速度加成，下一次普通攻击将造成额外伤害并沉默目标。',
        cost: '无消耗',
        cooldown: '8/7/6/5/4秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/GarenQ.png'
      },
      {
        name: '勇气',
        key: 'W',
        description: '被动：击杀单位后永久增加护甲和魔法抗性。主动：获得一层护盾，减少受到的所有伤害。',
        cost: '无消耗',
        cooldown: '24/23/22/21/20秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/GarenW.png'
      },
      {
        name: '审判',
        key: 'E',
        description: '盖伦快速地旋舞大剑，持续3秒，对周围敌人造成物理伤害。',
        cost: '无消耗',
        cooldown: '9/8/7/6/5秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/GarenE.png'
      },
      {
        name: '德玛西亚正义',
        key: 'R',
        description: '盖伦召唤德玛西亚之力，试图杀死一名敌方英雄，目标损失的生命越多，此技能造成的伤害越大。',
        cost: '无消耗',
        cooldown: '120/100/80秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/GarenR.png'
      }
    ],
    lore: '作为一名自豪的德玛西亚士兵，盖伦是德玛西亚军队的骄傲，是无畏先锋军团的领袖。他与他的部队一同在战场上厮杀，誓死保卫他的家园。',
    traits: ['德玛西亚', '重装战士']
  },
  {
    id: 2,
    name: '拉克丝',
    title: '光辉女郎',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Lux.png',
    roles: ['法师', '辅助'],
    position: '中路',
    tags: ['德玛西亚', '法师', '辅助'],
    stats: {
      attack: 2,
      defense: 3,
      magic: 9,
      difficulty: 6,
      hp: 520,
      mp: 480,
      moveSpeed: 330,
      attackRange: 550
    },
    description: '拉克丝是一名拥有强大控制和爆发能力的法师，同时也是一名出色的辅助。',
    skills: [
      {
        name: '光之束缚',
        key: 'Q',
        description: '朝目标区域发射一枚光球，光球在命中第一个敌人后爆炸，将附近的敌人禁锢并造成魔法伤害。',
        cost: '50/60/70/80/90法力',
        cooldown: '13/12.5/12/11.5/11秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LuxQ.png'
      },
      {
        name: '曲光屏障',
        key: 'W',
        description: '朝目标区域掷出拉克丝的魔杖并收回来，为她自己和魔杖触摸到的友军提供护盾。',
        cost: '60法力',
        cooldown: '14秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LuxW.png'
      },
      {
        name: '透光奇点',
        key: 'E',
        description: '创建一个光能奇点，暴露区域内的敌人并减速他们。在5秒后或再次激活后，奇点会爆炸，对区域内的敌人造成魔法伤害。',
        cost: '70/80/90/100/110法力',
        cooldown: '10/9.5/9/8.5/8秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LuxE.png'
      },
      {
        name: '终极闪光',
        key: 'R',
        description: '发射一束纯净的能量光束，对所有命中的敌人造成魔法伤害。如果该技能击杀了任何敌方单位，那么它的冷却时间会减少80%。',
        cost: '100/100/100法力',
        cooldown: '50/40/30秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LuxR.png'
      }
    ],
    lore: '拉克丝出生于享有声望的冕卫家族，在德玛西亚军队模范家庭的氛围里，她注定是不平凡的。她是家里唯一的女孩，接受了高等教育，参加只有名门望族才能参加的奢华宴会。',
    traits: ['德玛西亚', '法师']
  },
  {
    id: 3,
    name: '亚索',
    title: '疾风剑豪',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Yasuo.png',
    roles: ['刺客', '战士'],
    position: '中路',
    tags: ['艾欧尼亚', '刺客', '战士'],
    stats: {
      attack: 8,
      defense: 4,
      magic: 3,
      difficulty: 10,
      hp: 550,
      mp: 320,
      moveSpeed: 345,
      attackRange: 175
    },
    description: '亚索是一名极具操作空间的刺客战士，擅长利用风墙和多段位移在战场上穿梭。',
    skills: [
      {
        name: '斩钢闪',
        key: 'Q',
        description: '向前出剑，造成物理伤害。在命中时，斩钢闪会获得一层旋风烈斩效果，持续6秒。在积攒2层旋风烈斩效果后，斩钢闪会形成一阵能够击飞敌人的旋风。',
        cost: '无消耗',
        cooldown: '4秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/YasuoQ.png'
      },
      {
        name: '风之障壁',
        key: 'W',
        description: '形成一个气流之墙，来阻挡敌方的飞行道具，持续4秒。',
        cost: '无消耗',
        cooldown: '26/24/22/20/18秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/YasuoW.png'
      },
      {
        name: '踏前斩',
        key: 'E',
        description: '向目标敌人突进，造成魔法伤害。每次施放都会让你的下次施放的伤害提升50%。在命中时，获得一层向敌人的移动速度加成。',
        cost: '无消耗',
        cooldown: '0.5/0.4/0.3/0.2/0.1秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/YasuoE.png'
      },
      {
        name: '狂风绝息斩',
        key: 'R',
        description: '闪现到一个被击飞的敌方英雄身边，造成物理伤害，并使范围内的所有被击飞的敌人在空中多停留1秒。获得满额的护盾值，并在接下来的15秒里获得暴击几率加成。',
        cost: '无消耗',
        cooldown: '80/55/30秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/YasuoR.png'
      }
    ],
    lore: '亚索曾是艾欧尼亚某所知名剑术道场的天才学徒，并且还是同辈中唯一能够掌握传说中的御风剑术的学生。大部分人曾相信他注定会成为一位伟大的英雄。',
    traits: ['艾欧尼亚', '刺客', '战士']
  },
  {
    id: 4,
    name: '卡莎',
    title: '虚空之女',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Kaisa.png',
    roles: ['射手', '刺客'],
    position: '下路',
    tags: ['虚空', '射手', '刺客'],
    stats: {
      attack: 8,
      defense: 3,
      magic: 4,
      difficulty: 8,
      hp: 550,
      mp: 300,
      moveSpeed: 335,
      attackRange: 550
    },
    description: '卡莎是一名机动性极强的ADC，能够在团战中灵活穿梭，对敌方后排造成巨大威胁。',
    skills: [
      {
        name: '艾卡西亚暴雨',
        key: 'Q',
        description: '发射6颗导弹，对附近的敌人造成物理伤害。如果有敌方英雄被孤立，那么他们会受到额外伤害。',
        cost: '40/45/50/55/60法力',
        cooldown: '10/9/8/7/6秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/KaisaQ.png'
      },
      {
        name: '虚空索敌',
        key: 'W',
        description: '发射一道虚空震波，对命中的第一个敌人造成魔法伤害，并提供他们的真实视野。如果这个技能命中了一名敌方英雄，那么卡莎会获得一层可叠加的标记。',
        cost: '55/60/65/70/75法力',
        cooldown: '18/17/16/15/14秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/KaisaW.png'
      },
      {
        name: '极限超载',
        key: 'E',
        description: '卡莎花1秒来为她的虚空 suit 充能，并获得移动速度加成。在充能完毕后，卡莎获得攻击速度加成，并且她的普通攻击会施加额外的魔法伤害。',
        cost: '30法力',
        cooldown: '16/15/14/13/12秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/KaisaE.png'
      },
      {
        name: '猎手本能',
        key: 'R',
        description: '卡莎跃迁到一个位置上，该位置处于一名身上带有被卡莎施加的电浆效果的敌方英雄的附近。跃迁至目标处会给予卡莎一层护盾。',
        cost: '100法力',
        cooldown: '110/90/70秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/KaisaR.png'
      }
    ],
    lore: '为了在掠食者中求得生机，卡莎自己成为了其中一员。在毫无获救希望的情况下，她在虚空世界中被迫与一套活体装甲共生，这套装甲在为她的生存提供保障的同时，也在缓慢地将她吞没。',
    traits: ['虚空', '射手']
  },
  {
    id: 5,
    name: '锤石',
    title: '魂锁典狱长',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Thresh.png',
    roles: ['辅助', '战士'],
    position: '辅助',
    tags: ['暗影岛', '辅助', '战士'],
    stats: {
      attack: 5,
      defense: 6,
      magic: 7,
      difficulty: 7,
      hp: 560,
      mp: 274,
      moveSpeed: 330,
      attackRange: 450
    },
    description: '锤石是一名极具操作空间的辅助，能够通过钩子和灯笼创造出精彩的开团和保护。',
    skills: [
      {
        name: '死亡判决',
        key: 'Q',
        description: '拖拽并禁锢一名敌人，同时将你拉向敌人。再次激活此技能会将你拉向被束缚的目标。',
        cost: '70/75/80/85/90法力',
        cooldown: '18/16.5/15/13.5/12秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/ThreshQ.png'
      },
      {
        name: '魂引之灯',
        key: 'W',
        description: '朝目标位置扔出一个灯笼。友方英雄可以点击这个灯笼，来让自己被拉到你的身边。',
        cost: '50/55/60/65/70法力',
        cooldown: '22/20.5/19/17.5/16秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/ThreshW.png'
      },
      {
        name: '厄运钟摆',
        key: 'E',
        description: '被动：每次普通攻击会造成基于已收集灵魂数量的额外魔法伤害。主动：将附近的敌人向前推。',
        cost: '60/65/70/75/80法力',
        cooldown: '9/8/7/6/5秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/ThreshE.png'
      },
      {
        name: '幽冥监牢',
        key: 'R',
        description: '创造一个环绕着你的由灵魂组成的监牢，使敌人减速并且在接触墙壁时受到魔法伤害。',
        cost: '100法力',
        cooldown: '120/90/60秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/ThreshR.png'
      }
    ],
    lore: '锤石是一个残暴的幽灵，他搜寻着活人的灵魂，并用他们的苦难来供自己取乐。在他作为人类的那段日子里，他是暗影岛上的守卫长，负责看守那些被禁止入内的秘密。',
    traits: ['暗影岛', '辅助']
  },
  {
    id: 6,
    name: '盲僧',
    title: '李青',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/LeeSin.png',
    roles: ['战士', '刺客'],
    position: '打野',
    tags: ['艾欧尼亚', '战士', '刺客'],
    stats: {
      attack: 8,
      defense: 5,
      magic: 3,
      difficulty: 9,
      hp: 575,
      mp: 200,
      moveSpeed: 345,
      attackRange: 125
    },
    description: '盲僧是一名极具机动性的打野英雄，擅长通过多段位移和技能组合在野区和团战中穿梭。',
    skills: [
      {
        name: '天音波/回音击',
        key: 'Q',
        description: '天音波：发出声波攻击敌人，造成伤害并标记目标3秒。如果目标被标记，李青可以再次施放该技能，冲向目标并造成额外伤害。',
        cost: '50/55/60/65/70 能量',
        cooldown: '11/10/9/8/7 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LeeSinQ.png'
      },
      {
        name: '金钟罩/铁布衫',
        key: 'W',
        description: '金钟罩：李青突进至一名友方英雄或小兵身旁，为自己和目标提供一层护盾，并获得生命偷取和法术吸血。铁布衫：李青的普通攻击会造成额外伤害并治疗他自己。',
        cost: '50 能量',
        cooldown: '14/12/10/8/6 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LeeSinW.png'
      },
      {
        name: '天雷破/摧筋断骨',
        key: 'E',
        description: '天雷破：李青撞击地面，发出声波，对附近敌人造成魔法伤害并暴露他们的位置。摧筋断骨：李青扭曲附近敌人的筋骨，造成伤害并减速他们。',
        cost: '50 能量',
        cooldown: '10/9/8/7/6 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LeeSinE.png'
      },
      {
        name: '猛龙摆尾',
        key: 'R',
        description: '李青用强力的回旋踢击退一名敌方英雄，对目标以及被目标撞到的任何敌人造成物理伤害。',
        cost: '无消耗',
        cooldown: '110/85/60 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/LeeSinR.png'
      }
    ],
    lore: '李青是艾欧尼亚古老武术的大师，他的能力根植于精神。很久以前，他是一名自负的召唤师学徒，他的傲慢和鲁莽导致了一场悲剧。',
    traits: ['艾欧尼亚', '战士', '刺客']
  },
  {
    id: 7,
    name: '瑞兹',
    title: '符文法师',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Ryze.png',
    roles: ['法师', '战士'],
    position: '中路',
    tags: ['符文之地', '法师', '战士'],
    stats: {
      attack: 2,
      defense: 6,
      magic: 8,
      difficulty: 9,
      hp: 580,
      mp: 320,
      moveSpeed: 340,
      attackRange: 550
    },
    description: '瑞兹是一名拥有强大持续输出和团队机动性的法师，擅长在团战中穿梭并造成高额伤害。',
    skills: [
      {
        name: '超负荷',
        key: 'Q',
        description: '主动：发射一颗浮动在法术位面中的能量弹，对首个命中的敌人造成魔法伤害。',
        cost: '40/45/50/55/60 法力',
        cooldown: '6 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/RyzeQ.png'
      },
      {
        name: '符文禁锢',
        key: 'W',
        description: '主动：使一名敌方英雄陷入无法移动的状态，持续1秒，并造成魔法伤害。',
        cost: '40/50/60/70/80 法力',
        cooldown: '13/12/11/10/9 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/RyzeW.png'
      },
      {
        name: '法术涌动',
        key: 'E',
        description: '主动：释放一股纯净的奥术能量，对目标敌人造成魔法伤害，并将其标记为涌动状态，持续5秒。',
        cost: '40/45/50/55/60 法力',
        cooldown: '3.25/3/2.75/2.5/2.25 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/RyzeE.png'
      },
      {
        name: '曲境折跃',
        key: 'R',
        description: '主动：开辟一条通往目的地的奥术通道，2秒后将站在通道入口处的所有友方英雄传送至通道出口。',
        cost: '100 法力',
        cooldown: '210/180/150 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/RyzeR.png'
      }
    ],
    lore: '瑞兹是符文之地的守护者，他用自己的生命来守护这片土地上最珍贵的财富——奥术魔法。作为一名行走在大陆上的行者，瑞兹见证了无数世界的兴衰。',
    traits: ['符文之地', '法师']
  },
  {
    id: 8,
    name: '薇恩',
    title: '暗夜猎手',
    avatar: 'https://game.gtimg.cn/images/lol/act/img/champion/Vayne.png',
    roles: ['射手', '刺客'],
    position: '下路',
    tags: ['德玛西亚', '射手', '刺客'],
    stats: {
      attack: 9,
      defense: 2,
      magic: 1,
      difficulty: 8,
      hp: 515,
      mp: 231,
      moveSpeed: 330,
      attackRange: 550
    },
    description: '薇恩是一名极具操作性的ADC，擅长通过翻滚和真实伤害在团战中击杀敌方坦克。',
    skills: [
      {
        name: '闪避突袭',
        key: 'Q',
        description: '薇恩翻滚一小段距离，在6秒内的下一次普通攻击会造成额外伤害。',
        cost: '30 法力',
        cooldown: '6/5.5/5/4.5/4 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/VayneQ.png'
      },
      {
        name: '圣银弩箭',
        key: 'W',
        description: '被动：薇恩用稀有金属制作箭矢，让邪恶敌人中毒。对同一目标的第三次攻击或施法会造成基于目标最大生命值的额外真实伤害。',
        cost: '无消耗',
        cooldown: '6/5/4/3/2 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/VayneW.png'
      },
      {
        name: '恶魔审判',
        key: 'E',
        description: '薇恩发射巨箭，将敌人击退并造成伤害。如果目标在击退途中撞上地形障碍，那么目标会被晕眩并受到额外伤害。',
        cost: '90 法力',
        cooldown: '20/18/16/14/12 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/VayneE.png'
      },
      {
        name: '终极时刻',
        key: 'R',
        description: '薇恩获得额外的攻击力，并且在闪避突袭期间进入潜行状态，同时获得移动速度加成。',
        cost: '80 法力',
        cooldown: '120/90/60 秒',
        icon: 'https://game.gtimg.cn/images/lol/act/img/spell/VayneR.png'
      }
    ],
    lore: '肖娜·薇恩是一位无情的德玛西亚怪物猎手。她终其一生都在寻找那个夺去她一切的恶魔。薇恩将她的一生奉献给了狩猎怪物和黑暗势力的事业。',
    traits: ['德玛西亚', '射手']
  }
]

export default heroes
