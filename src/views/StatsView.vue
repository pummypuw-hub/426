<template>
  <div class="stats-view">
    <el-tabs v-model="activeTab" class="stats-tabs">
      <el-tab-pane label="胜率排行" name="winrate">
        <div class="tab-content">
          <el-row :gutter="20">
            <el-col :span="12" :xs="24">
              <el-card class="chart-card">
                <template #header>
                  <div class="card-header">
                    <span>胜率图表</span>
                  </div>
                </template>
                <div ref="winRateChartRef" class="chart-container"></div>
              </el-card>
            </el-col>

            <el-col :span="12" :xs="24">
              <el-card class="ranking-card">
                <template #header>
                  <div class="card-header">
                    <span>胜率排行榜</span>
                    <el-tag type="success">按胜率排序</el-tag>
                  </div>
                </template>
                <div class="ranking-list">
                  <div
                    v-for="(item, index) in winRateRanking"
                    :key="item.heroId"
                    class="ranking-item"
                  >
                    <div class="rank-number" :class="`rank-${index + 1}`">
                      {{ index + 1 }}
                    </div>
                    <div class="hero-info">
                      <span class="hero-name">{{ item.heroName }}</span>
                      <span class="games-count">出场 {{ formatNumber(item.games) }} 场</span>
                    </div>
                    <div class="stat-value winrate">
                      <span class="value">{{ item.winRate.toFixed(2) }}%</span>
                      <el-progress
                        :percentage="item.winRate - 40"
                        :stroke-width="6"
                        :show-text="false"
                        :color="getWinRateColor(item.winRate)"
                      />
                    </div>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
      </el-tab-pane>

      <el-tab-pane label="热门英雄" name="popular">
        <div class="tab-content">
          <el-row :gutter="20">
            <el-col :span="12" :xs="24">
              <el-card class="chart-card">
                <template #header>
                  <div class="card-header">
                    <span>出场率图表</span>
                  </div>
                </template>
                <div ref="pickRateChartRef" class="chart-container"></div>
              </el-card>
            </el-col>

            <el-col :span="12" :xs="24">
              <el-card class="ranking-card">
                <template #header>
                  <div class="card-header">
                    <span>禁用率排行榜</span>
                    <el-tag type="warning">按禁用率排序</el-tag>
                  </div>
                </template>
                <div class="ranking-list">
                  <div
                    v-for="(item, index) in banRateRanking"
                    :key="item.heroId"
                    class="ranking-item"
                  >
                    <div class="rank-number" :class="`rank-${index + 1}`">
                      {{ index + 1 }}
                    </div>
                    <div class="hero-info">
                      <span class="hero-name">{{ item.heroName }}</span>
                      <span class="ban-info">禁用率 {{ item.banRate.toFixed(2) }}%</span>
                    </div>
                    <div class="stat-value banrate">
                      <span class="value">{{ item.pickRate.toFixed(2) }}%</span>
                      <span class="label">出场率</span>
                    </div>
                  </div>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </div>
      </el-tab-pane>

      <el-tab-pane label="英雄对比" name="compare">
        <div class="tab-content">
          <el-card class="compare-card">
            <template #header>
              <div class="card-header">
                <span>英雄数据对比</span>
                <div class="hero-selectors">
                  <el-select
                    v-model="compareHero1"
                    placeholder="选择英雄1"
                    style="width: 150px"
                    @change="updateComparison"
                  >
                    <el-option
                      v-for="hero in statsData"
                      :key="hero.heroId"
                      :label="hero.heroName"
                      :value="hero.heroId"
                    />
                  </el-select>
                  <el-select
                    v-model="compareHero2"
                    placeholder="选择英雄2"
                    style="width: 150px"
                    @change="updateComparison"
                  >
                    <el-option
                      v-for="hero in statsData"
                      :key="hero.heroId"
                      :label="hero.heroName"
                      :value="hero.heroId"
                    />
                  </el-select>
                </div>
              </div>
            </template>

            <el-row :gutter="20">
              <el-col :span="14" :xs="24">
                <div ref="compareChartRef" class="chart-container"></div>
              </el-col>

              <el-col :span="10" :xs="24">
                <div v-if="compareData.length === 2" class="compare-details">
                  <el-row :gutter="20">
                    <el-col :span="12">
                      <div class="hero-stat-card" style="border-color: #409eff">
                        <h4 class="hero-title">{{ compareData[0].heroName }}</h4>
                        <div class="stat-row">
                          <span class="stat-label">胜率</span>
                          <span class="stat-highlight">{{ compareData[0].winRate.toFixed(2) }}%</span>
                        </div>
                        <div class="stat-row">
                          <span class="stat-label">出场率</span>
                          <span>{{ compareData[0].pickRate.toFixed(2) }}%</span>
                        </div>
                        <div class="stat-row">
                          <span class="stat-label">禁用率</span>
                          <span>{{ compareData[0].banRate.toFixed(2) }}%</span>
                        </div>
                        <div class="stat-row">
                          <span class="stat-label">KDA</span>
                          <span>{{ compareData[0].kda.toFixed(1) }}</span>
                        </div>
                      </div>
                    </el-col>

                    <el-col :span="12">
                      <div class="hero-stat-card" style="border-color: #f56c6c">
                        <h4 class="hero-title">{{ compareData[1].heroName }}</h4>
                        <div class="stat-row">
                          <span class="stat-label">胜率</span>
                          <span class="stat-highlight">{{ compareData[1].winRate.toFixed(2) }}%</span>
                        </div>
                        <div class="stat-row">
                          <span class="stat-label">出场率</span>
                          <span>{{ compareData[1].pickRate.toFixed(2) }}%</span>
                        </div>
                        <div class="stat-row">
                          <span class="stat-label">禁用率</span>
                          <span>{{ compareData[1].banRate.toFixed(2) }}%</span>
                        </div>
                        <div class="stat-row">
                          <span class="stat-label">KDA</span>
                          <span>{{ compareData[1].kda.toFixed(1) }}</span>
                        </div>
                      </div>
                    </el-col>
                  </el-row>

                  <div class="comparison-summary">
                    <el-alert
                      :title="getComparisonSummary()"
                      :type="getComparisonAlertType()"
                      show-icon
                      :closable="false"
                    />
                  </div>
                </div>

                <el-empty
                  v-else
                  description="请选择两个英雄进行对比"
                  :image-size="80"
                />
              </el-col>
            </el-row>
          </el-card>
        </div>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, onUnmounted, nextTick } from 'vue'
import * as echarts from 'echarts'
import type { ECharts } from 'echarts'
import { statsData, getWinRateRanking, getPickRateRanking, getBanRateRanking } from '@/data/stats'
import type { StatsData } from '@/types'
import { useAppStore } from '@/stores/app'

const appStore = useAppStore()

const activeTab = ref('winrate')

const winRateChartRef = ref<HTMLElement>()
const pickRateChartRef = ref<HTMLElement>()
const compareChartRef = ref<HTMLElement>()

let winRateChart: ECharts | null = null
let pickRateChart: ECharts | null = null
let compareChart: ECharts | null = null

const compareHero1 = ref<number | null>(null)
const compareHero2 = ref<number | null>(null)

const winRateRanking = computed(() => getWinRateRanking())
const pickRateRanking = computed(() => getPickRateRanking())
const banRateRanking = computed(() => getBanRateRanking())

const compareData = computed(() => {
  const data: StatsData[] = []
  if (compareHero1.value) {
    const hero = statsData.find(h => h.heroId === compareHero1.value)
    if (hero) data.push(hero)
  }
  if (compareHero2.value) {
    const hero = statsData.find(h => h.heroId === compareHero2.value)
    if (hero) data.push(hero)
  }
  return data
})

const formatNumber = (num: number): string => {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  return num.toString()
}

const getWinRateColor = (winRate: number): string => {
  if (winRate >= 52) return '#67c23a'
  if (winRate >= 50) return '#409eff'
  if (winRate >= 48) return '#e6a23c'
  return '#f56c6c'
}

const getChartColors = (): string[] => {
  return ['#409eff', '#67c23a', '#e6a23c', '#f56c6c', '#909399', '#00d4ff', '#ff6b9d', '#9b59b6']
}

const initWinRateChart = () => {
  if (!winRateChartRef.value) return

  winRateChart = echarts.init(winRateChartRef.value)

  const data = winRateRanking.value.slice(0, 8)
  const names = data.map(d => d.heroName)
  const values = data.map(d => d.winRate)

  const option: echarts.EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: '{b}: {c}%'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: {
        rotate: 30,
        color: appStore.theme === 'dark' ? '#a0a0a0' : '#606266'
      },
      axisLine: {
        lineStyle: {
          color: appStore.theme === 'dark' ? '#2a2a4a' : '#dcdfe6'
        }
      }
    },
    yAxis: {
      type: 'value',
      min: 45,
      max: 55,
      axisLabel: {
        formatter: '{value}%',
        color: appStore.theme === 'dark' ? '#a0a0a0' : '#606266'
      },
      axisLine: {
        lineStyle: {
          color: appStore.theme === 'dark' ? '#2a2a4a' : '#dcdfe6'
        }
      },
      splitLine: {
        lineStyle: {
          color: appStore.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
        }
      }
    },
    series: [
      {
        type: 'bar',
        data: values,
        itemStyle: {
          color: (params) => {
            return getWinRateColor(params.value as number)
          },
          borderRadius: [4, 4, 0, 0]
        },
        label: {
          show: true,
          position: 'top',
          formatter: '{c}%',
          color: appStore.theme === 'dark' ? '#e1e1e6' : '#303133'
        }
      }
    ]
  }

  winRateChart.setOption(option)
}

const initPickRateChart = () => {
  if (!pickRateChartRef.value) return

  pickRateChart = echarts.init(pickRateChartRef.value)

  const data = pickRateRanking.value.slice(0, 8)
  const names = data.map(d => d.heroName)
  const values = data.map(d => d.pickRate)

  const option: echarts.EChartsOption = {
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c}% ({d}%)'
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: {
        color: appStore.theme === 'dark' ? '#a0a0a0' : '#606266'
      }
    },
    series: [
      {
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: appStore.theme === 'dark' ? '#1a1a2e' : '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 16,
            fontWeight: 'bold',
            color: appStore.theme === 'dark' ? '#e1e1e6' : '#303133'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        },
        labelLine: {
          show: false
        },
        data: names.map((name, index) => ({
          value: values[index],
          name,
          itemStyle: {
            color: getChartColors()[index]
          }
        }))
      }
    ]
  }

  pickRateChart.setOption(option)
}

const updateComparison = () => {
  if (!compareChartRef.value || compareData.value.length < 2) return

  if (!compareChart) {
    compareChart = echarts.init(compareChartRef.value)
  }

  const hero1 = compareData.value[0]
  const hero2 = compareData.value[1]

  const option: echarts.EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {
      data: [hero1.heroName, hero2.heroName],
      textStyle: {
        color: appStore.theme === 'dark' ? '#a0a0a0' : '#606266'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: appStore.theme === 'dark' ? '#a0a0a0' : '#606266'
      },
      axisLine: {
        lineStyle: {
          color: appStore.theme === 'dark' ? '#2a2a4a' : '#dcdfe6'
        }
      },
      splitLine: {
        lineStyle: {
          color: appStore.theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.05)'
        }
      }
    },
    yAxis: {
      type: 'category',
      data: ['胜率(%)', '出场率(%)', '禁用率(%)', 'KDA'],
      axisLabel: {
        color: appStore.theme === 'dark' ? '#a0a0a0' : '#606266'
      },
      axisLine: {
        lineStyle: {
          color: appStore.theme === 'dark' ? '#2a2a4a' : '#dcdfe6'
        }
      }
    },
    series: [
      {
        name: hero1.heroName,
        type: 'bar',
        data: [hero1.winRate, hero1.pickRate, hero1.banRate, hero1.kda * 10],
        itemStyle: {
          color: '#409eff',
          borderRadius: [0, 4, 4, 0]
        }
      },
      {
        name: hero2.heroName,
        type: 'bar',
        data: [hero2.winRate, hero2.pickRate, hero2.banRate, hero2.kda * 10],
        itemStyle: {
          color: '#f56c6c',
          borderRadius: [0, 4, 4, 0]
        }
      }
    ]
  }

  compareChart.setOption(option, true)
}

const getComparisonSummary = (): string => {
  if (compareData.value.length < 2) return ''

  const [hero1, hero2] = compareData.value
  const hero1Score = hero1.winRate + hero1.kda
  const hero2Score = hero2.winRate + hero2.kda

  if (hero1Score > hero2Score) {
    return `${hero1.heroName} 在当前版本表现更优，胜率和KDA均高于 ${hero2.heroName}`
  } else if (hero2Score > hero1Score) {
    return `${hero2.heroName} 在当前版本表现更优，胜率和KDA均高于 ${hero1.heroName}`
  } else {
    return `${hero1.heroName} 和 ${hero2.heroName} 表现相近，可根据阵容选择`
  }
}

const getComparisonAlertType = (): 'success' | 'warning' | 'info' => {
  if (compareData.value.length < 2) return 'info'

  const [hero1, hero2] = compareData.value
  const hero1Score = hero1.winRate + hero1.kda
  const hero2Score = hero2.winRate + hero2.kda

  if (Math.abs(hero1Score - hero2Score) >= 3) return 'warning'
  return 'info'
}

const resizeCharts = () => {
  winRateChart?.resize()
  pickRateChart?.resize()
  compareChart?.resize()
}

onMounted(() => {
  nextTick(() => {
    initWinRateChart()
    initPickRateChart()
  })

  window.addEventListener('resize', resizeCharts)
})

onUnmounted(() => {
  winRateChart?.dispose()
  pickRateChart?.dispose()
  compareChart?.dispose()
  window.removeEventListener('resize', resizeCharts)
})

watch(
  () => appStore.theme,
  () => {
    nextTick(() => {
      winRateChart?.dispose()
      pickRateChart?.dispose()
      compareChart?.dispose()
      initWinRateChart()
      initPickRateChart()
      if (compareData.value.length >= 2) {
        updateComparison()
      }
    })
  }
)

watch(activeTab, (newTab) => {
  nextTick(() => {
    if (newTab === 'winrate' && !winRateChart) {
      initWinRateChart()
    } else if (newTab === 'popular' && !pickRateChart) {
      initPickRateChart()
    }
    resizeCharts()
  })
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.stats-view {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.stats-tabs {
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;

  :deep(.el-tabs__header) {
    flex-shrink: 0;
  }

  :deep(.el-tabs__content) {
    flex: 1;
    overflow-y: auto;
    @include scrollbar;
  }

  :deep(.el-tab-pane) {
    height: 100%;
  }
}

.tab-content {
  padding: $spacing-sm 0;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  span {
    font-size: $font-size-lg;
    font-weight: bold;
    color: var(--text-color);
    transition: color $transition-normal ease;
  }
}

.chart-card,
.ranking-card,
.compare-card {
  height: 100%;

  :deep(.el-card__header) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;
  }

  :deep(.el-card__body) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;
  }
}

.chart-container {
  height: 350px;
  width: 100%;
}

.ranking-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  max-height: 350px;
  overflow-y: auto;

  @include scrollbar;
}

.ranking-item {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md;
  background-color: var(--bg-color);
  border-radius: $border-radius-md;
  transition: all $transition-normal ease;

  &:hover {
    background-color: rgba($primary-color, 0.05);
  }

  .rank-number {
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--border-color);
    border-radius: 50%;
    font-size: $font-size-sm;
    font-weight: bold;
    color: var(--text-secondary-color);
    transition: all $transition-normal ease;

    &.rank-1 {
      background: linear-gradient(135deg, #ffd700, #ffed4e);
      color: #fff;
      box-shadow: 0 2px 8px rgba(255, 215, 0, 0.4);
    }

    &.rank-2 {
      background: linear-gradient(135deg, #c0c0c0, #e0e0e0);
      color: #fff;
      box-shadow: 0 2px 8px rgba(192, 192, 192, 0.4);
    }

    &.rank-3 {
      background: linear-gradient(135deg, #cd7f32, #daa520);
      color: #fff;
      box-shadow: 0 2px 8px rgba(205, 127, 50, 0.4);
    }
  }

  .hero-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: $spacing-xs;

    .hero-name {
      font-size: $font-size-md;
      font-weight: bold;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .games-count,
    .ban-info {
      font-size: $font-size-sm;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }
  }

  .stat-value {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: $spacing-xs;
    min-width: 120px;

    .value {
      font-size: $font-size-lg;
      font-weight: bold;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .label {
      font-size: $font-size-xs;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }

    :deep(.el-progress) {
      width: 100px;
    }
  }
}

.hero-selectors {
  display: flex;
  gap: $spacing-md;
}

.compare-details {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.hero-stat-card {
  padding: $spacing-md;
  border: 2px solid;
  border-radius: $border-radius-md;
  background-color: var(--bg-color);
  transition: background-color $transition-normal ease;

  .hero-title {
    margin: 0 0 $spacing-md;
    font-size: $font-size-lg;
    font-weight: bold;
    color: var(--text-color);
    transition: color $transition-normal ease;
    text-align: center;
  }

  .stat-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: $spacing-sm 0;
    border-bottom: 1px solid var(--border-color);
    transition: border-color $transition-normal ease;

    &:last-child {
      border-bottom: none;
    }

    .stat-label {
      font-size: $font-size-sm;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }

    span {
      font-size: $font-size-md;
      font-weight: bold;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .stat-highlight {
      color: $primary-color;
    }
  }
}

.comparison-summary {
  margin-top: $spacing-md;
}

@media (max-width: 768px) {
  .hero-selectors {
    flex-direction: column;
  }

  .hero-selectors .el-select {
    width: 100% !important;
  }

  .chart-container {
    height: 280px;
  }
}
</style>
