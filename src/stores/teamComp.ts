import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { calculateActiveTraits } from '@/api/traits'
import type { Hero, ActiveTrait, TeamAnalysis } from '@/types'

export const useTeamCompStore = defineStore('teamComp', () => {
  const selectedHeroes = ref<(Hero | null)[]>([null, null, null, null, null])
  const positions = ['上路', '打野', '中路', '下路', '辅助']

  const activeTraits = computed<ActiveTrait[]>(() => {
    const heroIds = selectedHeroes.value.filter(h => h !== null).map(h => h!.id)
    return calculateActiveTraits(heroIds)
  })

  const selectedCount = computed(() => {
    return selectedHeroes.value.filter(h => h !== null).length
  })

  const isFull = computed(() => {
    return selectedCount.value === 5
  })

  const teamAnalysis = computed<TeamAnalysis>(() => {
    const heroes = selectedHeroes.value.filter(h => h !== null) as Hero[]
    const strengths: string[] = []
    const weaknesses: string[] = []
    const tips: string[] = []

    const roles: Record<string, number> = {}
    heroes.forEach(hero => {
      hero.roles.forEach(role => {
        roles[role] = (roles[role] || 0) + 1
      })
    })

    let overallScore = 50

    if (heroes.length >= 2) {
      if (roles['射手'] && roles['辅助']) {
        strengths.push('下路组合完整，发育有保障')
        overallScore += 10
      }

      if (roles['刺客'] || roles['战士']) {
        strengths.push('拥有切后排能力')
        overallScore += 5
      }

      if (roles['坦克'] || roles['战士']) {
        strengths.push('阵容有一定坦度')
        overallScore += 5
      }

      if (roles['法师'] && roles['射手']) {
        strengths.push('双C输出，伤害类型全面')
        overallScore += 10
      }

      if (activeTraits.value.length > 0) {
        strengths.push(`激活 ${activeTraits.value.length} 个羁绊`)
        overallScore += activeTraits.value.length * 3
      }

      if (!roles['坦克'] && heroes.length >= 3) {
        weaknesses.push('阵容缺乏前排，开团能力弱')
        overallScore -= 10
      }

      if (!roles['法师'] && !roles['射手']) {
        weaknesses.push('输出类型单一，容易被针对')
        overallScore -= 10
      }

      if (!roles['辅助'] && heroes.length >= 4) {
        weaknesses.push('缺少保护型英雄')
        overallScore -= 5
      }
    }

    if (heroes.length < 5) {
      tips.push('继续选择英雄完善阵容')
    }

    if (!isFull.value && roles['射手']) {
      tips.push('建议搭配辅助英雄保护ADC')
    }

    return {
      overallScore: Math.min(100, Math.max(0, overallScore)),
      strengths,
      weaknesses,
      tips
    }
  })

  const addHero = (hero: Hero, position?: number): boolean => {
    if (selectedHeroes.value.some(h => h?.id === hero.id)) {
      return false
    }

    if (position !== undefined && selectedHeroes.value[position] === null) {
      selectedHeroes.value[position] = hero
      return true
    }

    const emptySlot = selectedHeroes.value.findIndex(h => h === null)
    if (emptySlot !== -1) {
      selectedHeroes.value[emptySlot] = hero
      return true
    }

    return false
  }

  const removeHero = (index: number) => {
    if (index >= 0 && index < 5) {
      selectedHeroes.value[index] = null
    }
  }

  const swapHeroes = (index1: number, index2: number) => {
    if (index1 >= 0 && index1 < 5 && index2 >= 0 && index2 < 5) {
      const temp = selectedHeroes.value[index1]
      selectedHeroes.value[index1] = selectedHeroes.value[index2]
      selectedHeroes.value[index2] = temp
    }
  }

  const clearTeam = () => {
    selectedHeroes.value = [null, null, null, null, null]
  }

  return {
    selectedHeroes,
    positions,
    activeTraits,
    selectedCount,
    isFull,
    teamAnalysis,
    addHero,
    removeHero,
    swapHeroes,
    clearTeam
  }
})
