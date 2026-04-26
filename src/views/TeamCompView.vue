<template>
  <div class="team-comp-view">
    <div class="team-section">
      <el-card class="team-card">
        <template #header>
          <div class="card-header">
            <span>阵容编辑</span>
            <div class="header-actions">
              <span class="hero-count">{{ teamCompStore.selectedCount }}/5</span>
              <el-button type="danger" text @click="teamCompStore.clearTeam">
                清空阵容
              </el-button>
            </div>
          </div>
        </template>

        <div class="team-slots">
          <div
            v-for="(hero, index) in teamCompStore.selectedHeroes"
            :key="index"
            class="team-slot"
            :class="{ 'has-hero': hero, 'drag-over': dragOverIndex === index }"
            :data-index="index"
            @dragover.prevent="handleDragOver(index)"
            @dragleave="handleDragLeave"
            @drop="handleDrop($event, index)"
          >
            <div class="slot-label">{{ teamCompStore.positions[index] }}</div>

            <div v-if="hero" class="slot-hero">
              <div class="hero-avatar">
                <el-image
                  :src="hero.avatar"
                  :alt="hero.name"
                  fit="cover"
                />
              </div>
              <div class="hero-info">
                <span class="hero-name">{{ hero.name }}</span>
                <span class="hero-title">{{ hero.title }}</span>
              </div>
              <el-button
                type="danger"
                text
                size="small"
                class="remove-btn"
                @click.stop="teamCompStore.removeHero(index)"
              >
                <el-icon><Close /></el-icon>
              </el-button>
            </div>

            <div v-else class="slot-empty">
              <el-icon :size="32"><Plus /></el-icon>
              <span>拖拽英雄到此处</span>
            </div>
          </div>
        </div>
      </el-card>
    </div>

    <div class="content-section">
      <div class="hero-selection">
        <el-card>
          <template #header>
            <div class="card-header">
              <span>选择英雄</span>
              <el-input
                v-model="searchKeyword"
                placeholder="搜索英雄"
                prefix-icon="Search"
                clearable
                class="hero-search"
              />
            </div>
          </template>

          <div class="hero-list">
            <transition-group name="list" tag="div" class="hero-grid">
              <div
                v-for="hero in filteredHeroes"
                :key="hero.id"
                class="hero-item"
                :class="{ 'hero-disabled': isHeroSelected(hero.id) }"
                draggable="true"
                @dragstart="handleDragStart($event, hero)"
                @click="handleHeroClick(hero)"
              >
                <el-tooltip :content="getHeroTooltip(hero)" placement="top">
                  <div class="hero-card-mini">
                    <el-image
                      :src="hero.avatar"
                      :alt="hero.name"
                      fit="cover"
                      class="hero-avatar-mini"
                    />
                    <div class="hero-overlay-mini"></div>
                  </div>
                </el-tooltip>
                <span class="hero-name-mini">{{ hero.name }}</span>
              </div>
            </transition-group>
          </div>
        </el-card>
      </div>

      <div class="info-panel">
        <el-card class="traits-card">
          <template #header>
            <span>激活羁绊</span>
          </template>

          <div v-if="teamCompStore.activeTraits.length > 0" class="traits-list">
            <div
              v-for="activeTrait in teamCompStore.activeTraits"
              :key="activeTrait.trait.id"
              class="trait-item"
              :style="{ '--trait-color': activeTrait.trait.levels[activeTrait.level].color }"
            >
              <div class="trait-icon">
                {{ activeTrait.trait.icon }}
              </div>
              <div class="trait-info">
                <span class="trait-name">{{ activeTrait.trait.name }}</span>
                <span class="trait-count">
                  {{ activeTrait.count }}/{{ activeTrait.trait.levels[activeTrait.level].count }}
                </span>
              </div>
              <div
                class="trait-level"
                :style="{ backgroundColor: activeTrait.trait.levels[activeTrait.level].color }"
              >
                {{ activeTrait.level + 1 }}
              </div>
            </div>
          </div>

          <el-empty
            v-else
            description="暂无激活羁绊"
            :image-size="80"
          />
        </el-card>

        <el-card class="analysis-card">
          <template #header>
            <span>阵容分析</span>
          </template>

          <div class="analysis-content">
            <div class="score-display">
              <el-progress
                type="dashboard"
                :percentage="teamCompStore.teamAnalysis.overallScore"
                :width="120"
                :color="getScoreColor(teamCompStore.teamAnalysis.overallScore)"
              >
                <template #default="{ percentage }">
                  <span class="percentage-value">{{ percentage }}</span>
                  <span class="percentage-label">分</span>
                </template>
              </el-progress>
            </div>

            <div class="analysis-details">
              <div v-if="teamCompStore.teamAnalysis.strengths.length > 0" class="analysis-section">
                <div class="section-title">
                  <el-icon color="#67c23a"><CircleCheck /></el-icon>
                  <span>优势</span>
                </div>
                <ul class="section-list">
                  <li v-for="(strength, index) in teamCompStore.teamAnalysis.strengths" :key="index">
                    {{ strength }}
                  </li>
                </ul>
              </div>

              <div v-if="teamCompStore.teamAnalysis.weaknesses.length > 0" class="analysis-section">
                <div class="section-title">
                  <el-icon color="#f56c6c"><CircleClose /></el-icon>
                  <span>劣势</span>
                </div>
                <ul class="section-list">
                  <li v-for="(weakness, index) in teamCompStore.teamAnalysis.weaknesses" :key="index">
                    {{ weakness }}
                  </li>
                </ul>
              </div>

              <div v-if="teamCompStore.teamAnalysis.tips.length > 0" class="analysis-section">
                <div class="section-title">
                  <el-icon color="#409eff"><InfoFilled /></el-icon>
                  <span>建议</span>
                </div>
                <ul class="section-list">
                  <li v-for="(tip, index) in teamCompStore.teamAnalysis.tips" :key="index">
                    {{ tip }}
                  </li>
                </ul>
              </div>

              <el-empty
                v-if="teamCompStore.selectedCount === 0"
                description="选择英雄开始分析"
                :image-size="60"
              />
            </div>
          </div>
        </el-card>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useTeamCompStore } from '@/stores/teamComp'
import { useHeroStore } from '@/stores/hero'
import type { Hero } from '@/types'

const teamCompStore = useTeamCompStore()
const heroStore = useHeroStore()

const searchKeyword = ref('')
const dragOverIndex = ref(-1)
const draggedHero = ref<Hero | null>(null)

const filteredHeroes = computed(() => {
  if (!searchKeyword.value.trim()) {
    return heroStore.heroes
  }

  const keyword = searchKeyword.value.toLowerCase()
  return heroStore.heroes.filter(hero =>
    hero.name.toLowerCase().includes(keyword) ||
    hero.title.toLowerCase().includes(keyword) ||
    hero.tags.some(tag => tag.toLowerCase().includes(keyword))
  )
})

const isHeroSelected = (heroId: number): boolean => {
  return teamCompStore.selectedHeroes.some(h => h?.id === heroId)
}

const getHeroTooltip = (hero: Hero): string => {
  return `${hero.name} - ${hero.title}\n位置：${hero.position}\n职业：${hero.roles.join('、')}`
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return '#67c23a'
  if (score >= 60) return '#e6a23c'
  return '#f56c6c'
}

const handleDragStart = (event: DragEvent, hero: Hero) => {
  if (isHeroSelected(hero.id)) return
  draggedHero.value = hero
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = 'move'
    event.dataTransfer.setData('text/plain', JSON.stringify(hero))
  }
}

const handleDragOver = (index: number) => {
  dragOverIndex.value = index
}

const handleDragLeave = () => {
  dragOverIndex.value = -1
}

const handleDrop = (event: DragEvent, index: number) => {
  event.preventDefault()
  dragOverIndex.value = -1

  try {
    if (event.dataTransfer) {
      const heroData = event.dataTransfer.getData('text/plain')
      const hero = JSON.parse(heroData) as Hero
      if (hero && !isHeroSelected(hero.id)) {
        teamCompStore.addHero(hero, index)
      }
    }
  } catch (e) {
    console.error('Failed to parse hero data:', e)
  }
}

const handleHeroClick = (hero: Hero) => {
  if (isHeroSelected(hero.id)) return
  if (teamCompStore.isFull) {
    return
  }
  teamCompStore.addHero(hero)
}

onMounted(() => {
  if (heroStore.heroes.length === 0) {
    heroStore.fetchHeroes()
  }
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.team-comp-view {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  height: 100%;
}

.team-section {
  flex-shrink: 0;
}

.team-card {
  :deep(.el-card__header) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;
  }

  :deep(.el-card__body) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;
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

    .header-actions {
      display: flex;
      align-items: center;
      gap: $spacing-md;

      .hero-count {
        font-size: $font-size-md;
        color: var(--text-secondary-color);
        transition: color $transition-normal ease;
      }
    }
  }
}

.team-slots {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: $spacing-md;
}

.team-slot {
  position: relative;
  padding: $spacing-md;
  background-color: var(--bg-color);
  border: 2px dashed var(--border-color);
  border-radius: $border-radius-md;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all $transition-normal ease;

  &.has-hero {
    border-style: solid;
    border-color: $primary-color;
  }

  &.drag-over {
    background-color: rgba($primary-color, 0.1);
    border-color: $primary-color;
  }

  .slot-label {
    position: absolute;
    top: $spacing-xs;
    left: $spacing-sm;
    font-size: $font-size-xs;
    color: var(--text-secondary-color);
    transition: color $transition-normal ease;
  }

  .slot-hero {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    width: 100%;
    position: relative;

    .hero-avatar {
      width: 48px;
      height: 48px;
      border-radius: $border-radius-sm;
      overflow: hidden;
      flex-shrink: 0;

      :deep(.el-image) {
        width: 100%;
        height: 100%;
      }
    }

    .hero-info {
      display: flex;
      flex-direction: column;
      gap: $spacing-xs;
      overflow: hidden;

      .hero-name {
        font-size: $font-size-md;
        font-weight: bold;
        color: var(--text-color);
        transition: color $transition-normal ease;
        @include ellipsis;
      }

      .hero-title {
        font-size: $font-size-xs;
        color: var(--text-secondary-color);
        transition: color $transition-normal ease;
        @include ellipsis;
      }
    }

    .remove-btn {
      position: absolute;
      top: -$spacing-sm;
      right: -$spacing-sm;
    }
  }

  .slot-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-sm;
    color: var(--text-secondary-color);
    transition: color $transition-normal ease;
    font-size: $font-size-sm;
  }
}

.content-section {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: $spacing-lg;
  flex: 1;
  min-height: 0;
}

.hero-selection {
  display: flex;
  flex-direction: column;
  min-height: 0;

  :deep(.el-card) {
    height: 100%;
    display: flex;
    flex-direction: column;

    .el-card__header {
      background-color: var(--card-bg-color);
      transition: background-color $transition-normal ease;
      flex-shrink: 0;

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

        .hero-search {
          width: 200px;
        }
      }
    }

    .el-card__body {
      background-color: var(--card-bg-color);
      transition: background-color $transition-normal ease;
      flex: 1;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }
  }

  .hero-list {
    flex: 1;
    overflow-y: auto;
    padding-right: $spacing-sm;

    @include scrollbar;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
    gap: $spacing-md;
  }

  .hero-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-xs;
    cursor: grab;
    padding: $spacing-sm;
    border-radius: $border-radius-sm;
    transition: all $transition-normal ease;

    &:hover:not(.hero-disabled) {
      background-color: rgba($primary-color, 0.1);
    }

    &.hero-disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }

    &:active {
      cursor: grabbing;
    }

    .hero-card-mini {
      position: relative;
      width: 64px;
      height: 64px;
      border-radius: $border-radius-sm;
      overflow: hidden;

      .hero-avatar-mini {
        width: 100%;
        height: 100%;
      }

      .hero-overlay-mini {
        position: absolute;
        inset: 0;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.5), transparent);
        opacity: 0;
        transition: opacity $transition-normal ease;
      }

      &:hover .hero-overlay-mini {
        opacity: 1;
      }
    }

    .hero-name-mini {
      font-size: $font-size-xs;
      color: var(--text-color);
      transition: color $transition-normal ease;
      @include ellipsis;
      max-width: 64px;
      text-align: center;
    }
  }
}

.info-panel {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  flex-shrink: 0;
}

.traits-card,
.analysis-card {
  :deep(.el-card__header) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;

    span {
      font-size: $font-size-lg;
      font-weight: bold;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }
  }

  :deep(.el-card__body) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;
  }
}

.traits-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  max-height: 200px;
  overflow-y: auto;

  @include scrollbar;

  .trait-item {
    display: flex;
    align-items: center;
    gap: $spacing-md;
    padding: $spacing-sm $spacing-md;
    background-color: var(--bg-color);
    border-radius: $border-radius-sm;
    border-left: 3px solid var(--trait-color);
    transition: background-color $transition-normal ease;

    .trait-icon {
      font-size: $font-size-2xl;
    }

    .trait-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: $spacing-xs;

      .trait-name {
        font-size: $font-size-md;
        font-weight: bold;
        color: var(--text-color);
        transition: color $transition-normal ease;
      }

      .trait-count {
        font-size: $font-size-sm;
        color: var(--text-secondary-color);
        transition: color $transition-normal ease;
      }
    }

    .trait-level {
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      font-size: $font-size-sm;
      font-weight: bold;
      color: white;
    }
  }
}

.analysis-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.score-display {
  display: flex;
  justify-content: center;

  :deep(.percentage-value) {
    font-size: $font-size-3xl;
    font-weight: bold;
  }

  :deep(.percentage-label) {
    font-size: $font-size-sm;
    color: var(--text-secondary-color);
    transition: color $transition-normal ease;
  }
}

.analysis-details {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;

  .analysis-section {
    .section-title {
      display: flex;
      align-items: center;
      gap: $spacing-sm;
      margin-bottom: $spacing-sm;
      font-size: $font-size-md;
      font-weight: bold;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .section-list {
      list-style: none;
      padding: 0;
      margin: 0;

      li {
        font-size: $font-size-sm;
        color: var(--text-secondary-color);
        transition: color $transition-normal ease;
        padding: $spacing-xs 0;
        padding-left: $spacing-md;
        position: relative;

        &::before {
          content: '•';
          position: absolute;
          left: 0;
          color: var(--text-secondary-color);
          transition: color $transition-normal ease;
        }
      }
    }
  }
}

@media (max-width: 1200px) {
  .content-section {
    grid-template-columns: 1fr;
  }

  .info-panel {
    flex-direction: row;
  }

  .traits-card,
  .analysis-card {
    flex: 1;
  }
}

@media (max-width: 768px) {
  .team-slots {
    grid-template-columns: repeat(2, 1fr);
  }

  .info-panel {
    flex-direction: column;
  }

  .hero-selection {
    :deep(.el-card) {
      .el-card__header {
        .card-header {
          flex-direction: column;
          gap: $spacing-md;
          align-items: flex-start;

          .hero-search {
            width: 100%;
          }
        }
      }
    }
  }
}
</style>
