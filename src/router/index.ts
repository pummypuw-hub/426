import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useAppStore } from '@/stores/app'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/heroes'
  },
  {
    path: '/heroes',
    name: 'Heroes',
    component: () => import('@/views/HeroesView.vue'),
    meta: {
      title: '英雄展示',
      icon: 'User'
    }
  },
  {
    path: '/team-comp',
    name: 'TeamComp',
    component: () => import('@/views/TeamCompView.vue'),
    meta: {
      title: '阵容模拟器',
      icon: 'Grid'
    }
  },
  {
    path: '/stats',
    name: 'Stats',
    component: () => import('@/views/StatsView.vue'),
    meta: {
      title: '数据统计',
      icon: 'TrendCharts'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((_to, _from, next) => {
  const appStore = useAppStore()
  appStore.setLoading(true)
  next()
})

router.afterEach((to) => {
  const appStore = useAppStore()
  appStore.setLoading(false)
  
  document.title = to.meta.title ? `${to.meta.title} - LoL Web` : 'LoL Web'
})

export default router
