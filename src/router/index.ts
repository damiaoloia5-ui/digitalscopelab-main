import type { RouteRecordRaw } from 'vue-router'

import HomeView from '@/views/HomeView.vue'

/**
 * Route table (PRODUCT_PLAN §5.1 — 5 routes + 404).
 * The first-screen route is statically imported; everything else is lazy-loaded.
 * meta.title / meta.description drive the document head (src/head.ts).
 */
export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: '' },
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/ProductsView.vue'),
    meta: {
      title: 'Products',
      description:
        'DigitalScopeLab 产品与服务矩阵：DigitalScope Diagram、DevPrompt、博客、导航与文档服务。',
    },
  },
  {
    path: '/tools',
    name: 'tools',
    component: () => import('@/views/ToolsView.vue'),
    meta: {
      title: 'Tools',
      description: '开发者在线工具矩阵：SQL、JSON、编码、网络、AI 等工具持续构建中。',
    },
  },
  {
    path: '/updates',
    name: 'updates',
    component: () => import('@/views/UpdatesView.vue'),
    meta: {
      title: 'Updates',
      description: '实验室更新动态：产品发布、里程碑与公告时间线。',
    },
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: {
      title: 'About',
      description: '关于 DigitalScopeLab：独立软件实验室的定位、原则与技术栈。',
    },
  },
  {
    // explicit path so SSG emits dist/404.html for the Nginx error_page directive
    path: '/404',
    name: 'not-found-page',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Page Not Found' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: 'Page Not Found' },
  },
]
