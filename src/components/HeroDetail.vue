<template>
  <el-dialog
    v-model="dialogVisible"
    :title="hero?.name"
    width="800px"
    :close-on-click-modal="false"
    class="hero-detail-dialog"
    :before-close="handleClose"
  >
    <template v-if="hero">
      <div class="hero-detail">
        <div class="hero-header-section">
          <div class="hero-avatar">
            <el-image
              :src="hero.avatar"
              :alt="hero.name"
              fit="cover"
            />
          </div>

          <div class="hero-basic-info">
            <h2 class="hero-name">{{ hero.name }}</h2>
            <p class="hero-title">{{ hero.title }}</p>

            <div class="hero-tags">
              <el-tag
                v-for="role in hero.roles"
                :key="role"
                :type="getRoleTagType(role)"
                size="large"
              >
                {{ role }}
              </el-tag>
              <el-tag type="info" size="large">
                {{ hero.position }}
              </el-tag>
            </div>

            <div class="hero-traits">
              <span class="label">羁绊：</span>
              <el-tag
                v-for="trait in hero.traits"
                :key="trait"
                type="warning"
                effect="plain"
                size="small"
              >
                {{ trait }}
              </el-tag>
            </div>
          </div>
        </div>

        <el-tabs v-model="activeTab" class="hero-tabs">
          <el-tab-pane label="属性" name="stats">
            <div class="stats-content">
              <div class="stats-grid">
                <div class="stat-card">
                <div class="stat-icon" style="color: #f56c6c">
                  <el-icon :size="24"><Sword /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-name">攻击力</span>
                  <span class="stat-value">{{ hero.stats.attack }}</span>
                </div>
                <el-progress
                  :percentage="hero.stats.attack * 10"
                  :stroke-width="8"
                  :show-text="false"
                  color="#f56c6c"
                />
              </div>

              <div class="stat-card">
                <div class="stat-icon" style="color: #67c23a">
                  <el-icon :size="24"><Shield /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-name">防御力</span>
                  <span class="stat-value">{{ hero.stats.defense }}</span>
                </div>
                <el-progress
                  :percentage="hero.stats.defense * 10"
                  :stroke-width="8"
                  :show-text="false"
                  color="#67c23a"
                />
              </div>

              <div class="stat-card">
                <div class="stat-icon" style="color: #409eff">
                  <el-icon :size="24"><MagicStick /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-name">魔法力</span>
                  <span class="stat-value">{{ hero.stats.magic }}</span>
                </div>
                <el-progress
                  :percentage="hero.stats.magic * 10"
                  :stroke-width="8"
                  :show-text="false"
                  color="#409eff"
                />
              </div>

              <div class="stat-card">
                <div class="stat-icon" style="color: #e6a23c">
                  <el-icon :size="24"><Cpu /></el-icon>
                </div>
                <div class="stat-info">
                  <span class="stat-name">难度</span>
                  <span class="stat-value">{{ hero.stats.difficulty }}</span>
                </div>
                <el-progress
                  :percentage="hero.stats.difficulty * 10"
                  :stroke-width="8"
                  :show-text="false"
                  color="#e6a23c"
                />
              </div>
            </div>

            <div class="basic-stats">
              <el-descriptions title="基础属性" :column="2" border>
                <el-descriptions-item label="生命值">{{ hero.stats.hp }}</el-descriptions-item>
                <el-descriptions-item label="魔法值">{{ hero.stats.mp || '无消耗' }}</el-descriptions-item>
                <el-descriptions-item label="移动速度">{{ hero.stats.moveSpeed }}</el-descriptions-item>
                <el-descriptions-item label="攻击距离">{{ hero.stats.attackRange }}</el-descriptions-item>
              </el-descriptions>
            </div>
          </div>
        </el-tab-pane>

          <el-tab-pane label="技能" name="skills">
            <div class="skills-content">
              <div
                v-for="skill in hero.skills"
                :key="skill.key"
                class="skill-item"
              >
                <div class="skill-header">
                  <el-image
                    :src="skill.icon"
                    :alt="skill.name"
                    class="skill-icon"
                    fit="cover"
                  />
                  <div class="skill-info">
                    <h4 class="skill-name">
                      <el-tag :type="getSkillTagType(skill.key)" size="small">
                        {{ skill.key }}
                      </el-tag>
                      {{ skill.name }}
                    </h4>
                    <div class="skill-meta">
                      <span class="meta-item">
                        <el-icon><Coin /></el-icon>
                        {{ skill.cost }}
                      </span>
                      <span class="meta-item">
                        <el-icon><Timer /></el-icon>
                        {{ skill.cooldown }}
                      </span>
                    </div>
                  </div>
                </div>
                <p class="skill-desc">{{ skill.description }}</p>
              </div>
            </div>
          </el-tab-pane>

          <el-tab-pane label="背景故事" name="lore">
            <div class="lore-content">
              <div class="lore-text">
                {{ hero.lore }}
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </template>

    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Hero, HeroRole } from '@/types'

interface Props {
  hero: Hero | null
  modelValue: boolean
}

const props = defineProps<Props>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
}>()

const dialogVisible = ref(false)
const activeTab = ref('stats')

watch(
  () => props.modelValue,
  (val) => {
    dialogVisible.value = val
    if (val) {
      activeTab.value = 'stats'
    }
  }
)

watch(dialogVisible, (val) => {
  emit('update:modelValue', val)
})

const handleClose = () => {
  dialogVisible.value = false
}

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

const skillTagTypeMap: Record<string, string> = {
  'Q': 'danger',
  'W': 'success',
  'E': 'warning',
  'R': 'primary'
}

const getSkillTagType = (key: string): string => {
  return skillTagTypeMap[key] || 'info'
}
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.hero-detail {
  background-color: var(--bg-color);
  transition: background-color $transition-normal ease;
}

.hero-header-section {
  display: flex;
  gap: $spacing-lg;
  margin-bottom: $spacing-lg;
  padding: $spacing-lg;
  background-color: var(--card-bg-color);
  border-radius: $border-radius-md;
  transition: background-color $transition-normal ease;
}

.hero-avatar {
  width: 120px;
  height: 120px;
  border-radius: $border-radius-md;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  :deep(.el-image) {
    width: 100%;
    height: 100%;
  }
}

.hero-basic-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;

  .hero-name {
    margin: 0;
    font-size: $font-size-2xl;
    font-weight: bold;
    color: var(--text-color);
    transition: color $transition-normal ease;
  }

  .hero-title {
    margin: 0;
    font-size: $font-size-md;
    color: var(--text-secondary-color);
    transition: color $transition-normal ease;
  }

  .hero-tags {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-sm;
  }

  .hero-traits {
    display: flex;
    align-items: center;
    gap: $spacing-sm;

    .label {
      font-size: $font-size-sm;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }
  }
}

.hero-tabs {
  :deep(.el-tabs__header) {
    margin-bottom: $spacing-lg;
  }

  :deep(.el-tabs__item) {
    font-size: $font-size-lg;
  }
}

.stats-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacing-md;
}

.stat-card {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
  padding: $spacing-md;
  background-color: var(--card-bg-color);
  border-radius: $border-radius-md;
  transition: background-color $transition-normal ease;

  .stat-icon {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: rgba(64, 158, 255, 0.1);
    border-radius: $border-radius-sm;
  }

  .stat-info {
    display: flex;
    justify-content: space-between;
    align-items: center;

    .stat-name {
      font-size: $font-size-sm;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }

    .stat-value {
      font-size: $font-size-xl;
      font-weight: bold;
      color: var(--text-color);
      transition: color $transition-normal ease;
    }
  }
}

.basic-stats {
  :deep(.el-descriptions) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;

    .el-descriptions__label,
    .el-descriptions__content {
      color: var(--text-color);
      transition: color $transition-normal ease;
    }

    .el-descriptions__title {
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }
  }
}

.skills-content {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
}

.skill-item {
  padding: $spacing-lg;
  background-color: var(--card-bg-color);
  border-radius: $border-radius-md;
  transition: background-color $transition-normal ease;
}

.skill-header {
  display: flex;
  gap: $spacing-md;
  margin-bottom: $spacing-sm;
}

.skill-icon {
  width: 64px;
  height: 64px;
  border-radius: $border-radius-sm;
  overflow: hidden;
}

.skill-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: $spacing-xs;

  .skill-name {
    margin: 0;
    font-size: $font-size-lg;
    font-weight: bold;
    color: var(--text-color);
    transition: color $transition-normal ease;
    display: flex;
    align-items: center;
    gap: $spacing-sm;
  }

  .skill-meta {
    display: flex;
    gap: $spacing-md;

    .meta-item {
      display: flex;
      align-items: center;
      gap: $spacing-xs;
      font-size: $font-size-sm;
      color: var(--text-secondary-color);
      transition: color $transition-normal ease;
    }
  }
}

.skill-desc {
  margin: 0;
  font-size: $font-size-sm;
  line-height: 1.6;
  color: var(--text-secondary-color);
  transition: color $transition-normal ease;
}

.lore-content {
  padding: $spacing-lg;
  background-color: var(--card-bg-color);
  border-radius: $border-radius-md;
  transition: background-color $transition-normal ease;
}

.lore-text {
  font-size: $font-size-md;
  line-height: 2;
  color: var(--text-color);
  transition: color $transition-normal ease;
  text-indent: 2em;
}

@media (max-width: 768px) {
  .hero-header-section {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .hero-tags,
  .hero-traits {
    justify-content: center;
  }

  .stats-grid {
    grid-template-columns: 1fr;
  }
}
</style>
