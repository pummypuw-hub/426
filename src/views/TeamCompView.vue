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
            :class="{ 'has-hero': hero, 'target-slot': targetSlotIndex === index }"
            @click="handleSlotClick(index)"
          >
            <div class="slot-label">
              <el-tag :type="getPositionTagType(teamCompStore.positions[index])" size="small">
                {{ teamCompStore.positions[index] }}
              </el-tag>
            </div>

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
              <div class="hero-actions">
                <el-tooltip content="查看详情" placement="top">
                  <el-button
                    type="primary"
                    text
                    size="small"
                    @click.stop="viewHeroDetail(hero)"
                  >
                    <el-icon><View /></el-icon>
                  </el-button>
                </el-tooltip>
                <el-tooltip content="移除英雄" placement="top">
                  <el-button
                    type="danger"
                    text
                    size="small"
                    @click.stop="removeHeroFromSlot(index)"
                  >
                    <el-icon><Delete /></el-icon>
                  </el-button>
                </el-tooltip>
              </div>
            </div>

            <div v-else class="slot-empty">
              <el-icon :size="32"><Plus /></el-icon>
              <span>点击下方英雄添加</span>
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
              <div class="filter-actions">
                <el-select
                  v-model="filterRole"
                  placeholder="按职业筛选"
                  clearable
                  size="small"
                  style="width: 120px"
                >
                  <el-option
                    v-for="role in heroStore.roles"
                    :key="role"
                    :label="role"
                    :value="role"
                  />
                </el-select>
                <el-input
                  v-model="searchKeyword"
                  placeholder="搜索英雄"
                  prefix-icon="Search"
                  clearable
                  size="small"
                  class="hero-search"
                />
              </div>
            </div>
          </template>

          <div class="hero-list">
            <transition-group name="list" tag="div" class="hero-grid">
              <div
                v-for="hero in filteredHeroes"
                :key="hero.id"
                class="hero-item"
                :class="{
                  'hero-selected': isHeroSelected(hero.id),
                  'hero-disabled': isHeroSelected(hero.id) && teamCompStore.isFull
                }"
                @click="selectHero(hero)"
              >
                <div class="hero-card-mini">
                  <el-image
                    :src="hero.avatar"
                    :alt="hero.name"
                    fit="cover"
                    class="hero-avatar-mini"
                  />
                  <div class="hero-overlay-mini">
                    <span v-if="isHeroSelected(hero.id)" class="selected-badge">
                      <el-icon><Check /></el-icon>
                    </span>
                  </div>
                </div>
                <div class="hero-info-mini">
                  <span class="hero-name-mini">{{ hero.name }}</span>
                  <div class="hero-tags-mini">
                    <el-tag
                      v-for="role in hero.roles.slice(0, 2)"
                      :key="role"
                      :type="getRoleTagType(role)"
                      size="small"
                      effect="plain"
                    >
                      {{ role }}
                    </el-tag>
                  </div>
                </div>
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

    <el-dialog
      v-model="showHeroDetail"
      :title="selectedHeroForDetail?.name"
      width="600px"
      :close-on-click-modal="false"
    >
      <div v-if="selectedHeroForDetail" class="hero-detail-dialog-content">
        <div class="hero-header">
          <el-image
            :src="selectedHeroForDetail.avatar"
            :alt="selectedHeroForDetail.name"
            fit="cover"
            class="detail-avatar"
          />
          <div class="detail-info">
            <h2>{{ selectedHeroForDetail.name }}</h2>
            <p>{{ selectedHeroForDetail.title }}</p>
            <div class="detail-tags">
              <el-tag
                v-for="role in selectedHeroForDetail.roles"
                :key="role"
                :type="getRoleTagType(role)"
              >
                {{ role }}
              </el-tag>
              <el-tag type="info">{{ selectedHeroForDetail.position }}</el-tag>
            </div>
          </div>
        </div>

        <el-divider />

        <div class="hero-stats-section">
          <h4>属性评分</h4>
          <el-row :gutter="20">
            <el-col :span="12">
              <div class="stat-row">
                <span>攻击力</span>
                <el-progress
                  :percentage="selectedHeroForDetail.stats.attack * 10"
                  :stroke-width="8"
                  color="#f56c6c"
                />
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-row">
                <span>魔法力</span>
                <el-progress
                  :percentage="selectedHeroForDetail.stats.magic * 10"
                  :stroke-width="8"
                  color="#409eff"
                />
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-row">
                <span>防御力</span>
                <el-progress
                  :percentage="selectedHeroForDetail.stats.defense * 10"
                  :stroke-width="8"
                  color="#67c23a"
                />
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-row">
                <span>操作难度</span>
                <el-progress
                  :percentage="selectedHeroForDetail.stats.difficulty * 10"
                  :stroke-width="8"
                  color="#e6a23c"
                />
              </div>
            </el-col>
          </el-row>
        </div>

        <el-divider />

        <div class="hero-traits-section">
          <h4>羁绊</h4>
          <div class="traits-tags">
            <el-tag
              v-for="trait in selectedHeroForDetail.traits"
              :key="trait"
              type="warning"
              effect="plain"
            >
              {{ trait }}
            </el-tag>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useTeamCompStore } from '@/stores/teamComp'
import { useHeroStore } from '@/stores/hero'
import type { Hero, HeroRole, HeroPosition } from '@/types'
import { ElMessage } from 'element-plus'

const teamCompStore = useTeamCompStore()
const heroStore = useHeroStore()

const searchKeyword = ref('')
const filterRole = ref<HeroRole | ''>('')
const targetSlotIndex = ref<number | null>(null)
const showHeroDetail = ref(false)
const selectedHeroForDetail = ref<Hero | null>(null)

const filteredHeroes = computed(() => {
  let result = heroStore.heroes

  if (filterRole.value) {
    result = result.filter(hero => hero.roles.includes(filterRole.value!))
  }

  if (searchKeyword.value.trim()) {
    const keyword = searchKeyword.value.toLowerCase()
    result = result.filter(hero =>
      hero.name.toLowerCase().includes(keyword) ||
      hero.title.toLowerCase().includes(keyword) ||
      hero.tags.some(tag => tag.toLowerCase().includes(keyword))
    )
  }

  return result
})

const isHeroSelected = (heroId: number): boolean => {
  return teamCompStore.selectedHeroes.some(h => h?.id === heroId)
}

const getRoleTagType = (role: HeroRole): string => {
  const map: Record<HeroRole, string> = {
    '战士': 'danger',
    '法师': 'primary',
    '刺客': 'warning',
    '坦克': 'success',
    '射手': '',
    '辅助': 'info'
  }
  return map[role] || ''
}

const getPositionTagType = (position: HeroPosition): string => {
  const map: Record<HeroPosition, string> = {
    '上路': 'danger',
    '打野': 'warning',
    '中路': 'primary',
    '下路': 'success',
    '辅助': 'info'
  }
  return map[position] || 'info'
}

const getScoreColor = (score: number): string => {
  if (score >= 80) return '#67c23a'
  if (score >= 60) return '#e6a23c'
  return '#f56c6c'
}

const handleSlotClick = (index: number) => {
  if (teamCompStore.selectedHeroes[index]) {
    return
  }
  targetSlotIndex.value = index
  ElMessage.info(`已选择第 ${index + 1} 个位置，点击下方英雄添加`)
}

const selectHero = (hero: Hero) => {
  console.log('selectHero called:', hero.name)

  if (isHeroSelected(hero.id)) {
    ElMessage.warning(`${hero.name} 已在阵容中`)
    return
  }

  if (teamCompStore.isFull) {
    ElMessage.warning('阵容已满，请先移除一个英雄')
    return
  }

  const success = teamCompStore.addHero(hero, targetSlotIndex.value ?? undefined)

  if (success) {
    ElMessage.success(`已添加 ${hero.name} 到阵容`)
    targetSlotIndex.value = null
  } else {
    ElMessage.error(`添加 ${hero.name} 失败`)
  }
}

const removeHeroFromSlot = (index: number) => {
  const hero = teamCompStore.selectedHeroes[index]
  if (hero) {
    teamCompStore.removeHero(index)
    ElMessage.info(`已移除 ${hero.name}`)
  }
}

const viewHeroDetail = (hero: Hero) => {
  selectedHeroForDetail.value = hero
  showHeroDetail.value = true
}

watch(showHeroDetail, (val) => {
  if (!val) {
    selectedHeroForDetail.value = null
  }
})

onMounted(() => {
  console.log('TeamCompView mounted')
  console.log('heroStore.heroes.length:', heroStore.heroes.length)

  if (heroStore.heroes.length === 0) {
    console.log('Fetching heroes...')
    heroStore.fetchHeroes().then(() => {
      console.log('Heroes fetched, count:', heroStore.heroes.length)
    })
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
  min-height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all $transition-normal ease;
  cursor: pointer;

  &:hover:not(.has-hero) {
    border-color: $primary-color;
    background-color: rgba($primary-color, 0.05);
  }

  &.has-hero {
    border-style: solid;
    border-color: $primary-color;
  }

  &.target-slot {
    border-color: #67c23a;
    background-color: rgba(103, 194, 58, 0.1);
    box-shadow: 0 0 10px rgba(103, 194, 58, 0.3);
  }

  .slot-label {
    position: absolute;
    top: $spacing-sm;
    left: $spacing-sm;
  }

  .slot-hero {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
    width: 100%;
    position: relative;
    padding-top: $spacing-md;

    .hero-avatar {
      width: 56px;
      height: 56px;
      border-radius: $border-radius-sm;
      overflow: hidden;
      flex-shrink: 0;
      border: 2px solid $primary-color;

      :deep(.el-image) {
        width: 100%;
        height: 100%;
      }
    }

    .hero-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: $spacing-xs;
      overflow: hidden;
      min-width: 0;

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

    .hero-actions {
      display: flex;
      gap: $spacing-xs;
      flex-shrink: 0;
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
    text-align: center;
    padding-top: $spacing-md;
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
        flex-wrap: wrap;
        gap: $spacing-sm;

        > span {
          font-size: $font-size-lg;
          font-weight: bold;
          color: var(--text-color);
          transition: color $transition-normal ease;
        }

        .filter-actions {
          display: flex;
          gap: $spacing-sm;
          align-items: center;

          .hero-search {
            width: 150px;
          }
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
    grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    gap: $spacing-md;
  }

  .hero-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: $spacing-xs;
    cursor: pointer;
    padding: $spacing-sm;
    border-radius: $border-radius-md;
    border: 2px solid transparent;
    transition: all $transition-normal ease;

    &:hover:not(.hero-disabled) {
      background-color: rgba($primary-color, 0.1);
      border-color: $primary-color;
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &.hero-selected {
      background-color: rgba(103, 194, 58, 0.1);
      border-color: #67c23a;
    }

    &.hero-disabled {
      opacity: 0.5;
      cursor: not-allowed;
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
        display: flex;
        align-items: flex-end;
        justify-content: center;
        padding-bottom: $spacing-sm;

        .selected-badge {
          background-color: #67c23a;
          color: white;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
      }

      &:hover .hero-overlay-mini {
        opacity: 1;
      }
    }

    &.hero-selected .hero-card-mini .hero-overlay-mini {
      opacity: 1;
    }

    .hero-info-mini {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: $spacing-xs;
      width: 100%;

      .hero-name-mini {
        font-size: $font-size-sm;
        font-weight: bold;
        color: var(--text-color);
        transition: color $transition-normal ease;
        @include ellipsis;
        max-width: 100%;
        text-align: center;
      }

      .hero-tags-mini {
        display: flex;
        gap: $spacing-xs;
        flex-wrap: wrap;
        justify-content: center;
      }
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

.hero-detail-dialog-content {
  .hero-header {
    display: flex;
    gap: $spacing-lg;
    align-items: center;

    .detail-avatar {
      width: 80px;
      height: 80px;
      border-radius: $border-radius-md;
      overflow: hidden;
      border: 3px solid $primary-color;
    }

    .detail-info {
      flex: 1;

      h2 {
        margin: 0 0 $spacing-xs;
        font-size: $font-size-2xl;
        color: var(--text-color);
        transition: color $transition-normal ease;
      }

      p {
        margin: 0 0 $spacing-md;
        color: var(--text-secondary-color);
        transition: color $transition-normal ease;
      }

      .detail-tags {
        display: flex;
        gap: $spacing-sm;
        flex-wrap: wrap;
      }
    }
  }

  .hero-stats-section {
    h4 {
      margin: 0 0 $spacing-md;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .stat-row {
      display: flex;
      flex-direction: column;
      gap: $spacing-xs;
      margin-bottom: $spacing-md;

      span {
        font-size: $font-size-sm;
        color: var(--text-secondary-color);
        transition: color $transition-normal ease;
      }
    }
  }

  .hero-traits-section {
    h4 {
      margin: 0 0 $spacing-md;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .traits-tags {
      display: flex;
      gap: $spacing-sm;
      flex-wrap: wrap;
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
          align-items: stretch;

          .filter-actions {
            flex-wrap: wrap;

            .hero-search {
              flex: 1;
              min-width: 120px;
            }
          }
        }
      }
    }
  }
}
</style>
