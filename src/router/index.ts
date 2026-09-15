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
    title: { zhCN: '产品目录', enUS: 'Product Catalog' },
    description: {
      zhCN:
        'DigitalScopeLab 产品生态目录：Diagram、Blog、Intelligence 与 Tools——定位、核心能力与入口状态一页纵览，未上线不出链接。',
      enUS:
        'The DigitalScopeLab product catalog: Diagram, Blog, Intelligence, and Tools — positioning, capabilities, and honest entry status on one page. Nothing unreleased gets a link.',
    },
  },
  {
    key: 'tools',
    zhPath: '/tools',
    enPath: '/en/tools',
    component: () => import('@/views/ToolsView.vue'),
    title: { zhCN: '工具 · 规划中', enUS: 'Tools · Planned' },
    description: {
      zhCN:
        'DigitalScope Tools 规划与路线图：SQL、JSON、编码转换与开发者效率工具，全部本地运行、无后端、数据不出本机。',
      enUS:
        'The DigitalScope Tools roadmap: SQL, JSON, encoding, and developer utilities — all planned to run locally with no backend and no data leaving your machine.',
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
      zhCN:
        '关于 DigitalScopeLab：一间独立软件实验室——为什么自建生态、构建理念、工程原则与长期方向。',
      enUS:
        'About DigitalScopeLab: an independent software lab — why the ecosystem is self-built, how it is built, its engineering principles, and its long-term direction.',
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
const NOT_FOUND_DESC: LocalizedText = {
  zhCN: '这个页面不存在或已被移动——返回首页、浏览产品或阅读博客。',
  enUS: 'This page does not exist or has been moved — head home, browse products, or read the blog.',
}

export const routes: RouteRecordRaw[] = [
  ...PAGES.flatMap(toRecords),
  {
    // explicit path so SSG emits dist/404.html for the Nginx error_page directive
    path: '/404',
    name: 'not-found-page',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: NOT_FOUND_TITLE, description: NOT_FOUND_DESC },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { title: NOT_FOUND_TITLE, description: NOT_FOUND_DESC },
  },
]
