<template>
  <el-card
    class="hero-card"
    shadow="hover"
    @click="$emit('click', hero)"
  >
    <div class="hero-image">
      <el-image
        :src="hero.avatar"
        :alt="hero.name"
        fit="cover"
        lazy
        :preview-src-list="[hero.avatar]"
      />
      <div class="hero-overlay">
        <div class="hero-actions">
          <el-button type="primary" circle size="small">
            <el-icon><View /></el-icon>
          </el-button>
        </div>
      </div>
    </div>

    <div class="hero-info">
      <div class="hero-header">
        <h3 class="hero-name">{{ hero.name }}</h3>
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

      <p class="hero-title">{{ hero.title }}</p>

      <div class="hero-stats">
        <div class="stat-item">
          <span class="stat-label">攻击</span>
          <el-progress
            :percentage="hero.stats.attack * 10"
            :stroke-width="6"
            :show-text="false"
            color="#f56c6c"
          />
        </div>
        <div class="stat-item">
          <span class="stat-label">魔法</span>
          <el-progress
            :percentage="hero.stats.magic * 10"
            :stroke-width="6"
            :show-text="false"
            color="#409eff"
          />
        </div>
        <div class="stat-item">
          <span class="stat-label">防御</span>
          <el-progress
            :percentage="hero.stats.defense * 10"
            :stroke-width="6"
            :show-text="false"
            color="#67c23a"
          />
        </div>
        <div class="stat-item">
          <span class="stat-label">难度</span>
          <el-progress
            :percentage="hero.stats.difficulty * 10"
            :stroke-width="6"
            :show-text="false"
            color="#e6a23c"
          />
        </div>
      </div>

      <div class="hero-position">
        <el-tag size="small" effect="dark" type="info">
          {{ hero.position }}
        </el-tag>
      </div>
    </div>
  </el-card>
</template>

<script setup lang="ts">
import type { Hero, HeroRole } from '@/types'

interface Props {
  hero: Hero
}

const props = defineProps<Props>()

defineEmits<{
  (e: 'click', hero: Hero): void
}>()

const roleTagTypeMap: Record<HeroRole, string> = {
  '战士': 'danger',
  '法师': 'primary',
  '刺客': 'warning',
  '坦克': 'success',
  '射手': '',
  '辅助': 'info'
}

const getRoleTagType = (role: HeroRole): string => {
  return roleTagTypeMap[role] || ''
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.hero-card {
  cursor: pointer;
  transition: all $transition-normal ease;
  overflow: hidden;
  background-color: var(--card-bg-color);
  border-color: var(--border-color);
  transition: background-color $transition-normal ease, border-color $transition-normal ease;

  :deep(.el-card__body) {
    padding: 0;
  }

  @include hover-lift;
}

.hero-image {
  position: relative;
  height: 160px;
  overflow: hidden;

  :deep(.el-image) {
    width: 100%;
    height: 100%;
  }

  .hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent 60%);
    opacity: 0;
    transition: opacity $transition-normal ease;
    display: flex;
    align-items: flex-end;
    justify-content: center;
    padding-bottom: $spacing-lg;
  }

  &:hover .hero-overlay {
    opacity: 1;
  }
}

.hero-info {
  padding: $spacing-md;
}

.hero-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: $spacing-sm;
  margin-bottom: $spacing-sm;

  .hero-name {
    margin: 0;
    font-size: $font-size-lg;
    font-weight: bold;
    color: var(--text-color);
    transition: color $transition-normal ease;
    @include ellipsis;
  }
}

.hero-title {
  margin: 0 0 $spacing-md;
  font-size: $font-size-sm;
  color: var(--text-secondary-color);
  transition: color $transition-normal ease;
  @include ellipsis;
}

.hero-stats {
  display: flex;
  flex-direction: column;
  gap: $spacing-xs;

  .stat-item {
    display: flex;
    align-items: center;
    gap: $spacing-sm;

    .stat-label {
      width: 40px;
      font-size: $font-size-xs;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }

    :deep(.el-progress) {
      flex: 1;
    }
  }
}

.hero-position {
  margin-top: $spacing-md;
  padding-top: $spacing-md;
  border-top: 1px solid var(--border-color);
  transition: border-color $transition-normal ease;
}
</style>
