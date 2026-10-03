import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import EcosystemOverview from './EcosystemOverview.vue'
import { ecosystem } from '@/config/ecosystem'

/** Phase 6.2.2 S2：轨道式生态总览渲染契约 */

async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  await router.isReady()
  return mount(EcosystemOverview, { global: { plugins: [router] } })
}

describe('EcosystemOverview', () => {
  it('渲染全部七个生态成员（非卡片轨道行）', async () => {
    const wrapper = await mountAt('/')
    const names = wrapper.findAll('.eco-overview__name')
    expect(names).toHaveLength(ecosystem.length)
    for (const entry of ecosystem) {
      expect(wrapper.text()).toContain(entry.name)
    }
  })

  it('入口规则：外链成员渲染外链；总站渲染站内产品矩阵锚点（非外链）', async () => {
    const wrapper = await mountAt('/')
    const links = wrapper.findAll('a.eco-overview__enter')
    const linkedNames = ecosystem.filter((entry) => entry.url !== null).map((entry) => entry.name)
    // 外链成员 + 总站站内锚点（上线前人工查验 #2：主站不再显示「建设中」）
    expect(links).toHaveLength(linkedNames.length + 1)
    for (const link of links) {
      // localhost(jsdom) 下为本地评审映射：http + 端口；总站为站内相对路径
      expect(link.attributes('href')).toMatch(
        /^(https:\/\/([a-z0-9-]+\.)?digitalscopelab\.com|http:\/\/localhost:\d+|\/[a-z-]+)$/,
      )
    }
    const internal = links.find((l) => l.attributes('href') === '/products')
    expect(internal).toBeDefined()
    expect(internal?.text()).toContain('查看产品矩阵')
    // open 未上线（ADR-030 上线闸门）：恰 1 个「建设中」静默标注
    const muted = wrapper.findAll('.eco-overview__enter--muted')
    expect(muted).toHaveLength(1)
  })

  it('状态徽章来自数据：live 主标签 + open 的 beta 标签', async () => {
    const wrapper = await mountAt('/')
    expect(wrapper.text()).toContain('已上线')
    // open（ADR-030）上线前为 beta：诚实渲染测试版；无内测版/规划中成员
    expect(wrapper.text()).toContain('测试版')
    expect(wrapper.text()).not.toContain('内测版')
    expect(wrapper.text()).not.toContain('规划中')
  })

  it('英文路由渲染英文界面（状态标签与总站站内锚点）', async () => {
    const wrapper = await mountAt('/en')
    expect(wrapper.text()).toContain('Live')
    expect(wrapper.text()).toContain('Browse the matrix')
  })
})
