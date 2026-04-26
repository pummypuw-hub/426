import type { StatsData } from '@/types'

export const statsData: StatsData[] = [
  {
    heroId: 1,
    heroName: '盖伦',
    winRate: 51.23,
    pickRate: 12.45,
    banRate: 3.21,
    games: 124567,
    kda: 2.8
  },
  {
    heroId: 2,
    heroName: '拉克丝',
    winRate: 49.87,
    pickRate: 8.92,
    banRate: 1.56,
    games: 89234,
    kda: 3.5
  },
  {
    heroId: 3,
    heroName: '亚索',
    winRate: 48.56,
    pickRate: 15.67,
    banRate: 8.90,
    games: 156789,
    kda: 2.1
  },
  {
    heroId: 4,
    heroName: '卡莎',
    winRate: 52.34,
    pickRate: 18.90,
    banRate: 5.67,
    games: 189012,
    kda: 3.2
  },
  {
    heroId: 5,
    heroName: '锤石',
    winRate: 50.12,
    pickRate: 10.34,
    banRate: 2.34,
    games: 103456,
    kda: 2.9
  },
  {
    heroId: 6,
    heroName: '盲僧',
    winRate: 49.45,
    pickRate: 20.12,
    banRate: 12.34,
    games: 201234,
    kda: 2.5
  },
  {
    heroId: 7,
    heroName: '瑞兹',
    winRate: 47.89,
    pickRate: 6.78,
    banRate: 1.23,
    games: 67890,
    kda: 2.6
  },
  {
    heroId: 8,
    heroName: '薇恩',
    winRate: 50.78,
    pickRate: 14.56,
    banRate: 6.78,
    games: 145678,
    kda: 2.7
  }
]

export const getWinRateRanking = (): StatsData[] => {
  return [...statsData].sort((a, b) => b.winRate - a.winRate)
}

export const getPickRateRanking = (): StatsData[] => {
  return [...statsData].sort((a, b) => b.pickRate - a.pickRate)
}

export const getBanRateRanking = (): StatsData[] => {
  return [...statsData].sort((a, b) => b.banRate - a.banRate)
}

export const getKdaRanking = (): StatsData[] => {
  return [...statsData].sort((a, b) => b.kda - a.kda)
}

export default statsData
