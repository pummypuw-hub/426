import { heroes } from '@/data/heroes'
import type { Hero, HeroRole, HeroPosition } from '@/types'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const getHeroes = async (): Promise<Hero[]> => {
  await delay(300)
  return heroes
}

export const getHeroById = async (id: number): Promise<Hero | undefined> => {
  await delay(200)
  return heroes.find(hero => hero.id === id)
}

export const getHeroesByRole = async (role: HeroRole): Promise<Hero[]> => {
  await delay(200)
  return heroes.filter(hero => hero.roles.includes(role))
}

export const getHeroesByPosition = async (position: HeroPosition): Promise<Hero[]> => {
  await delay(200)
  return heroes.filter(hero => hero.position === position)
}

export const searchHeroes = async (keyword: string): Promise<Hero[]> => {
  await delay(100)
  const lowerKeyword = keyword.toLowerCase()
  return heroes.filter(hero =>
    hero.name.toLowerCase().includes(lowerKeyword) ||
    hero.title.toLowerCase().includes(lowerKeyword) ||
    hero.tags.some(tag => tag.toLowerCase().includes(lowerKeyword))
  )
}

export const getHeroRoles = (): HeroRole[] => {
  return ['战士', '法师', '刺客', '坦克', '射手', '辅助']
}

export const getHeroPositions = (): HeroPosition[] => {
  return ['上路', '打野', '中路', '下路', '辅助']
}
