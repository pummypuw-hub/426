<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-left">
        <div class="logo">
          <el-icon :size="28" color="#409eff">
            <Trophy />
          </el-icon>
          <span class="logo-text">LoL Web</span>
        </div>
      </div>

      <el-menu
        :default-active="activeMenu"
        class="nav-menu"
        mode="horizontal"
        router
        :ellipsis="false"
      >
        <el-menu-item index="/heroes">
          <el-icon><User /></el-icon>
          <span>英雄展示</span>
        </el-menu-item>
        <el-menu-item index="/team-comp">
          <el-icon><Grid /></el-icon>
          <span>阵容模拟器</span>
        </el-menu-item>
        <el-menu-item index="/stats">
          <el-icon><TrendCharts /></el-icon>
          <span>数据统计</span>
        </el-menu-item>
      </el-menu>

      <div class="header-right">
        <el-tooltip :content="themeToggleText" placement="bottom">
          <el-button
            :icon="appStore.theme === 'dark' ? 'Sunny' : 'Moon'"
            circle
            @click="appStore.toggleTheme"
          />
        </el-tooltip>
      </div>
    </el-header>

    <el-main class="app-main">
      <slot></slot>
    </el-main>
  </el-container>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAppStore } from '@/stores/app'

const route = useRoute()
const appStore = useAppStore()

const activeMenu = computed(() => route.path)

const themeToggleText = computed(() => {
  return appStore.theme === 'dark' ? '切换到浅色模式' : '切换到深色模式'
})
</script>

<style lang="scss" scoped>
@use '@/styles/variables.scss' as *;

.app-container {
  height: 100%;
  background-color: var(--bg-color);
  transition: background-color $transition-normal ease;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 $spacing-lg;
  background-color: var(--card-bg-color);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: background-color $transition-normal ease;
  height: 60px;

  .header-left {
    .logo {
      display: flex;
      align-items: center;
      gap: $spacing-sm;

      .logo-text {
        font-size: $font-size-xl;
        font-weight: bold;
        color: var(--text-color);
        transition: color $transition-normal ease;
      }
    }
  }

  .nav-menu {
    border-bottom: none;
    background-color: transparent;

    :deep(.el-menu-item) {
      height: 60px;
      line-height: 60px;
      color: var(--text-secondary-color);
      transition: all $transition-normal ease;

      &:hover,
      &.is-active {
        background-color: transparent;
        color: $primary-color;
      }
    }
  }

  .header-right {
    display: flex;
    align-items: center;
    gap: $spacing-sm;
  }
}

.app-main {
  padding: $spacing-lg;
  overflow-y: auto;
  background-color: var(--bg-color);
  transition: background-color $transition-normal ease;
}
</style>
