<template>
  <div class="heroes-view">
    <el-card class="filter-card">
      <template #header>
        <div class="card-header">
          <span>英雄筛选</span>
          <el-button
            v-if="heroStore.hasFilter"
            type="primary"
            link
            @click="heroStore.clearFilters"
          >
            清除筛选
          </el-button>
        </div>
      </template>

      <div class="filter-row">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索英雄名称、称号..."
          prefix-icon="Search"
          clearable
          class="search-input"
          @input="handleSearch"
        />

        <el-select
          v-model="selectedRole"
          placeholder="选择职业"
          clearable
          class="filter-select"
          @change="handleRoleChange"
        >
          <el-option
            v-for="role in heroStore.roles"
            :key="role"
            :label="role"
            :value="role"
          />
        </el-select>

        <el-select
          v-model="selectedPosition"
          placeholder="选择位置"
          clearable
          class="filter-select"
          @change="handlePositionChange"
        >
          <el-option
            v-for="pos in heroStore.positions"
            :key="pos"
            :label="pos"
            :value="pos"
          />
        </el-select>
      </div>
    </el-card>

    <div class="heroes-content">
      <el-skeleton
        :loading="heroStore.isLoading"
        :rows="3"
        animated
        class="skeleton-loader"
      >
        <template #template>
          <el-card v-for="i in 8" :key="i" class="hero-skeleton">
            <el-skeleton-item variant="image" style="width: 100%; height: 120px;" />
            <div style="padding: 14px;">
              <el-skeleton-item variant="text" style="margin-bottom: 16px;" />
              <el-skeleton-item variant="text" style="width: 60%;" />
            </div>
          </el-card>
        </template>

        <template #default>
          <transition-group name="list" tag="div" class="heroes-grid">
            <hero-card
              v-for="hero in heroStore.filteredHeroes"
              :key="hero.id"
              :hero="hero"
              @click="openHeroDetail(hero)"
            />
          </transition-group>

          <el-empty
            v-if="!heroStore.isLoading && heroStore.filteredHeroes.length === 0"
            description="没有找到符合条件的英雄"
            class="empty-state"
          >
            <el-button type="primary" @click="heroStore.clearFilters">
              清除筛选条件
            </el-button>
          </el-empty>
        </template>
      </el-skeleton>
    </div>

    <hero-detail
      v-model="showDetailDialog"
      :hero="heroStore.selectedHero"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useHeroStore } from '@/stores/hero'
import type { Hero, HeroRole, HeroPosition } from '@/types'
import HeroCard from '@/components/HeroCard.vue'
import HeroDetail from '@/components/HeroDetail.vue'

const heroStore = useHeroStore()

const searchKeyword = computed({
  get: () => heroStore.searchKeyword,
  set: (val) => {
    heroStore.setSearchKeyword(val)
  }
})

const selectedRole = computed({
  get: () => heroStore.selectedRole,
  set: (val) => {
    heroStore.setSelectedRole(val)
  }
})

const selectedPosition = computed({
  get: () => heroStore.selectedPosition,
  set: (val) => {
    heroStore.setSelectedPosition(val)
  }
})

const showDetailDialog = ref(false)

const handleSearch = (val: string) => {
  heroStore.setSearchKeyword(val)
}

const handleRoleChange = (val: HeroRole | '') => {
  heroStore.setSelectedRole(val)
}

const handlePositionChange = (val: HeroPosition | '') => {
  heroStore.setSelectedPosition(val)
}

const openHeroDetail = (hero: Hero) => {
  heroStore.selectHero(hero)
  showDetailDialog.value = true
}

onMounted(() => {
  if (heroStore.heroes.length === 0) {
    heroStore.fetchHeroes()
  }
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.heroes-view {
  display: flex;
  flex-direction: column;
  gap: $spacing-lg;
  height: 100%;
}

.filter-card {
  :deep(.el-card__header) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;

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
  }

  :deep(.el-card__body) {
    background-color: var(--card-bg-color);
    transition: background-color $transition-normal ease;
  }

  .filter-row {
    display: flex;
    flex-wrap: wrap;
    gap: $spacing-md;
    align-items: center;

    .search-input {
      flex: 1;
      min-width: 200px;
    }

    .filter-select {
      min-width: 140px;
    }
  }
}

.heroes-content {
  flex: 1;
  overflow-y: auto;
  padding: $spacing-sm 0;

  @include scrollbar;
}

.skeleton-loader {
  width: 100%;
}

.hero-skeleton {
  display: inline-block;
  margin: $spacing-md;
  width: calc(25% - $spacing-md * 2);
  vertical-align: top;
}

.heroes-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: $spacing-lg;
}

.empty-state {
  padding: $spacing-xl * 2;
}

@media (max-width: 768px) {
  .filter-row {
    flex-direction: column;

    .search-input,
    .filter-select {
      width: 100%;
    }
  }

  .heroes-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: $spacing-md;
  }
}
</style>
