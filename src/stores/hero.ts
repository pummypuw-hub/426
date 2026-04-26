import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getHeroes, searchHeroes, getHeroRoles, getHeroPositions } from '@/api/hero'
import type { Hero, HeroRole, HeroPosition } from '@/types'

export const useHeroStore = defineStore('hero', () => {
  const heroes = ref<Hero[]>([])
  const filteredHeroes = ref<Hero[]>([])
  const selectedHero = ref<Hero | null>(null)
  const isLoading = ref(false)
  const searchKeyword = ref('')
  const selectedRole = ref<HeroRole | ''>('')
  const selectedPosition = ref<HeroPosition | ''>('')
  const roles = ref<HeroRole[]>([])
  const positions = ref<HeroPosition[]>([])

  const hasFilter = computed(() => {
    return searchKeyword.value !== '' || selectedRole.value !== '' || selectedPosition.value !== ''
  })

  const fetchHeroes = async () => {
    isLoading.value = true
    try {
      heroes.value = await getHeroes()
      roles.value = getHeroRoles()
      positions.value = getHeroPositions()
      applyFilters()
    } catch (error) {
      console.error('Failed to fetch heroes:', error)
    } finally {
      isLoading.value = false
    }
  }

  const applyFilters = () => {
    let result = [...heroes.value]

    if (selectedRole.value) {
      result = result.filter(hero => hero.roles.includes(selectedRole.value!))
    }

    if (selectedPosition.value) {
      result = result.filter(hero => hero.position === selectedPosition.value)
    }

    if (searchKeyword.value.trim()) {
      const keyword = searchKeyword.value.toLowerCase()
      result = result.filter(hero =>
        hero.name.toLowerCase().includes(keyword) ||
        hero.title.toLowerCase().includes(keyword) ||
        hero.tags.some(tag => tag.toLowerCase().includes(keyword))
      )
    }

    filteredHeroes.value = result
  }

  const setSearchKeyword = (keyword: string) => {
    searchKeyword.value = keyword
    applyFilters()
  }

  const setSelectedRole = (role: HeroRole | '') => {
    selectedRole.value = role
    applyFilters()
  }

  const setSelectedPosition = (position: HeroPosition | '') => {
    selectedPosition.value = position
    applyFilters()
  }

  const selectHero = (hero: Hero | null) => {
    selectedHero.value = hero
  }

  const clearFilters = () => {
    searchKeyword.value = ''
    selectedRole.value = ''
    selectedPosition.value = ''
    filteredHeroes.value = [...heroes.value]
  }

  return {
    heroes,
    filteredHeroes,
    selectedHero,
    isLoading,
    searchKeyword,
    selectedRole,
    selectedPosition,
    roles,
    positions,
    hasFilter,
    fetchHeroes,
    setSearchKeyword,
    setSelectedRole,
    setSelectedPosition,
    selectHero,
    clearFilters
  }
})
