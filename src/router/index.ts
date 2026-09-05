import type { Component } from 'vue'
import type { RouteRecordRaw } from 'vue-router'

import HomeView from '@/views/HomeView.vue'
import type { LocalizedText } from '@/types'

/**
 * Bilingual route table (PRODUCT_PLAN §5.1, v0.1.1).
 * Chinese tree: /, /products, /tools, /updates, /about
 * English tree: /en, /en/products, /en/tools, /en/updates, /en/about
 * meta.title / meta.description are LocalizedText; head.ts resolves them by
 * the page locale (derived from the path prefix).
 */
interface PageDefinition {
  key: string
  zhPath: string
  enPath: string
  component: Component | (() => Promise<{ default: Component }>)
  title: LocalizedText
  description?: LocalizedText
}

const PAGES: readonly PageDefinition[] = [
  {
    key: 'home',
    zhPath: '/',
    enPath: '/en',
    component: HomeView,
    title: { zhCN: '', enUS: '' },
    description: {
      zhCN: '独立软件实验室：打造制图平台、开发者工具与在线实用工具，从构想到生产。',
      enUS: 'An independent software lab building diagramming platforms, developer tools, and browser-based utilities — from concept to production.',
    },
  },
  {
    key: 'products',
    zhPath: '/products',
    enPath: '/en/products',
    component: () => import('@/views/ProductsView.vue'),
    title: { zhCN: '产品与服务', enUS: 'Products & Services' },
    description: {
      zhCN: 'DigitalScopeLab 产品与服务矩阵：DigitalScope Diagram、DevPrompt、博客、导航与文档服务。',
      enUS: 'The DigitalScopeLab product and service matrix: DigitalScope Diagram, DevPrompt, blog, navigation, and docs.',
    },
  },
  {
    key: 'tools',
    zhPath: '/tools',
    enPath: '/en/tools',
    component: () => import('@/views/ToolsView.vue'),
    title: { zhCN: '工具', enUS: 'Tools' },
    description: {
      zhCN: '开发者在线工具矩阵：SQL、JSON、编码、网络、AI 等工具持续构建中。',
      enUS: 'A matrix of browser-based developer tools — SQL, JSON, encoding, network, AI, and more, under construction.',
    },
  },
  {
    key: 'updates',
    zhPath: '/updates',
    enPath: '/en/updates',
    component: () => import('@/views/UpdatesView.vue'),
    title: { zhCN: '动态', enUS: 'Updates' },
    description: {
      zhCN: '实验室更新动态：产品发布、里程碑与公告时间线。',
      enUS: 'Lab updates: a timeline of releases, milestones, and announcements.',
    },
  },
  {
    key: 'about',
    zhPath: '/about',
    enPath: '/en/about',
    component: () => import('@/views/AboutView.vue'),
    title: { zhCN: '关于', enUS: 'About' },
    description: {
      zhCN: '关于 DigitalScopeLab：独立软件实验室的定位、原则与技术栈。',
      enUS: 'About DigitalScopeLab: the positioning, principles, and tech stack of an independent software lab.',
    },
  },
]

function toRecords(page: PageDefinition): RouteRecordRaw[] {
  const meta = { title: page.title, description: page.description }
  return [
    { path: page.zhPath, name: page.key, component: page.component, meta },
    { path: page.enPath, name: `${page.key}-en`, component: page.component, meta },
  ]
}

const NOT_FOUND_TITLE: LocalizedText = { zhCN: '页面未找到', enUS: 'Page Not Found' }

export const routes: RouteRecordRaw[] = [
  ...PAGES.flatMap(toRecords),
  {
    // explicit path so SSG emits dist/404.html for the Nginx error_page directive
    path: '/404',
    name: 'not-found-page',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: NOT_FOUND_TITLE },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: NOT_FOUND_TITLE },
  },
]
