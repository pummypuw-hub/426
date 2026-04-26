export interface Hero {
  id: number
  name: string
  title: string
  avatar: string
  roles: HeroRole[]
  position: HeroPosition
  tags: string[]
  stats: HeroStats
  description: string
  skills: HeroSkill[]
  lore: string
  traits: string[]
}

export interface HeroStats {
  attack: number
  defense: number
  magic: number
  difficulty: number
  hp: number
  mp: number
  moveSpeed: number
  attackRange: number
}

export interface HeroSkill {
  name: string
  key: string
  description: string
  cost: string
  cooldown: string
  icon: string
}

export type HeroRole = '战士' | '法师' | '刺客' | '坦克' | '射手' | '辅助'
export type HeroPosition = '上路' | '打野' | '中路' | '下路' | '辅助'

export interface Trait {
  id: string
  name: string
  description: string
  icon: string
  levels: TraitLevel[]
  heroIds: number[]
}

export interface TraitLevel {
  count: number
  effect: string
  color: string
}

export interface StatsData {
  heroId: number
  heroName: string
  winRate: number
  pickRate: number
  banRate: number
  games: number
  kda: number
}

export interface ChartData {
  name: string
  value: number
  series?: string
}

export interface TeamComp {
  slots: (Hero | null)[]
  traits: ActiveTrait[]
  analysis: TeamAnalysis
}

export interface ActiveTrait {
  trait: Trait
  count: number
  level: number
}

export interface TeamAnalysis {
  overallScore: number
  strengths: string[]
  weaknesses: string[]
  tips: string[]
}

export interface AppState {
  theme: 'light' | 'dark'
  isLoading: boolean
}
