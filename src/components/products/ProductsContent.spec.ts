import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import ProductsContent from './ProductsContent.vue'
import { ecosystem } from '@/config/ecosystem'

/** Phase 6.2.4 产品生态目录渲染契约：数据单一来源 = ecosystem 配置 */
// JSON-LD 由 unhead 注入，单元测试不装 head 实例（dist SEO 步骤另行验证）
vi.mock('@unhead/vue', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@unhead/vue')>()
  return { ...actual, useHead: vi.fn() }
})

const CATALOG_IDS = ['blog', 'diagram', 'intelligence', 'tools', 'yanxi', 'open'] as const

async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  await router.isReady()
  return mount(ProductsContent, {
    global: { plugins: [router] },
  })
}

describe('ProductsContent（产品生态目录）', () => {
  it('渲染六个产品分区与目录索引；总站自身不列入', async () => {
    const wrapper = await mountAt('/products')
    const articles = wrapper.findAll('article.catalog__product')
    expect(articles.map((a) => a.attributes('id'))).toEqual([...CATALOG_IDS])
    expect(wrapper.findAll('.catalog__toc-link')).toHaveLength(CATALOG_IDS.length)
    expect(wrapper.find('article#main').exists()).toBe(false)
  })

  it('目录索引锚点与分区 id 一一对应', async () => {
    const wrapper = await mountAt('/products')
    const hrefs = wrapper.findAll('.catalog__toc-link').map((a) => a.attributes('href'))
    expect(hrefs).toEqual(CATALOG_IDS.map((id) => `#${id}`))
  })

  it('入口规则：有 url 的成员出外链；无 url 显示「建设中」', async () => {
    const wrapper = await mountAt('/products')
    const visits = wrapper.findAll('a.catalog__visit')
    const linked = ecosystem.filter((e) => e.id !== 'main' && e.url !== null)
    expect(visits).toHaveLength(linked.length)
    for (const link of visits) {
      // localhost(jsdom) 下为本地评审映射（http://localhost:端口）
      expect(link.attributes('href')).toMatch(
        /^(https:\/\/([a-z0-9-]+\.)?digitalscopelab\.com|http:\/\/localhost:\d+)/,
      )
      expect(link.attributes('rel')).toBe('noopener noreferrer')
    }
    expect(wrapper.findAll('.catalog__noentry')).toHaveLength(CATALOG_IDS.length - linked.length)
  })

  it('Featured 产品渲染核心能力与技术注脚；tools 渲染规划方向', async () => {
    const wrapper = await mountAt('/products')
    const text = wrapper.text()
    expect(text).toContain('核心能力')
    expect(text).toContain('细节与保障')
    expect(text).toContain('规划方向')
    // story 能力条目真实来自配置（抽 diagram 首条）
    const diagram = ecosystem.find((e) => e.id === 'diagram')
    expect(text).toContain(diagram?.story?.capabilities[0]?.zhCN ?? '')
    // roadmap 条目来自 tools.roadmap
    const tools = ecosystem.find((e) => e.id === 'tools')
    expect(text).toContain(tools?.roadmap?.[0]?.zhCN ?? '')
  })

  it('状态徽章来自数据：live 主标签 + open 的 beta 标签', async () => {
    const wrapper = await mountAt('/products')
    expect(wrapper.text()).toContain('已上线')
    // open（ADR-030）上线前为 beta：诚实渲染测试版；无内测版/规划中成员
    expect(wrapper.text()).toContain('测试版')
    expect(wrapper.text()).not.toContain('内测版')
    expect(wrapper.text()).not.toContain('规划中')
  })

  it('英文路由渲染英文目录（标签/无入口/规划方向）', async () => {
    const wrapper = await mountAt('/en/products')
    const text = wrapper.text()
    for (const label of ['Capabilities', 'Details & assurances', 'Planned directions']) {
      expect(text).toContain(label)
    }
    expect(text).toContain('Product Catalog')
  })
})
