import { traits } from '@/data/traits'
import { heroes } from '@/data/heroes'
import type { Trait, ActiveTrait } from '@/types'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const getTraits = async (): Promise<Trait[]> => {
  await delay(200)
  return traits
}

export const getTraitById = async (id: string): Promise<Trait | undefined> => {
  await delay(100)
  return traits.find(trait => trait.id === id)
}

export const calculateActiveTraits = (heroIds: number[]): ActiveTrait[] => {
  const selectedHeroes = heroes.filter(hero => heroIds.includes(hero.id))
  const traitCounts: Record<string, number> = {}

  selectedHeroes.forEach(hero => {
    hero.traits.forEach(traitName => {
      const trait = traits.find(t => t.name === traitName)
      if (trait) {
        traitCounts[trait.id] = (traitCounts[trait.id] || 0) + 1
      }
    })
  })

  const activeTraits: ActiveTrait[] = []

  Object.entries(traitCounts).forEach(([traitId, count]) => {
    const trait = traits.find(t => t.id === traitId)
    if (trait && count > 0) {
      const activeLevel = trait.levels.reduce((max, level, index) => {
        if (count >= level.count) {
          return index
        }
        return max
      }, -1)

      if (activeLevel >= 0) {
        activeTraits.push({
          trait,
          count,
          level: activeLevel
        })
      }
    }
  })

  return activeTraits.sort((a, b) => {
    if (b.level !== a.level) {
      return b.level - a.level
    }
    return b.count - a.count
  })
}

export const getTraitsByHeroId = async (heroId: number): Promise<Trait[]> => {
  await delay(100)
  const hero = heroes.find(h => h.id === heroId)
  if (!hero) return []

  return traits.filter(trait => hero.traits.includes(trait.name))
}
