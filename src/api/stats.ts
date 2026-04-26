import { statsData, getWinRateRanking, getPickRateRanking, getBanRateRanking, getKdaRanking } from '@/data/stats'
import type { StatsData, ChartData } from '@/types'

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const getStatsData = async (): Promise<StatsData[]> => {
  await delay(300)
  return statsData
}

export const getWinRateChartData = async (): Promise<ChartData[]> => {
  await delay(200)
  return getWinRateRanking().map(item => ({
    name: item.heroName,
    value: item.winRate
  }))
}

export const getPickRateChartData = async (): Promise<ChartData[]> => {
  await delay(200)
  return getPickRateRanking().map(item => ({
    name: item.heroName,
    value: item.pickRate
  }))
}

export const getBanRateChartData = async (): Promise<ChartData[]> => {
  await delay(200)
  return getBanRateRanking().map(item => ({
    name: item.heroName,
    value: item.banRate
  }))
}

export const getKdaChartData = async (): Promise<ChartData[]> => {
  await delay(200)
  return getKdaRanking().map(item => ({
    name: item.heroName,
    value: item.kda
  }))
}

export const getComparisonData = async (heroIds: number[]): Promise<StatsData[]> => {
  await delay(200)
  return statsData.filter(item => heroIds.includes(item.heroId))
}
