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
  it('渲染全部五个生态成员（非卡片轨道行）', async () => {
    const wrapper = await mountAt('/')
    const names = wrapper.findAll('.eco-overview__name')
    expect(names).toHaveLength(ecosystem.length)
    for (const entry of ecosystem) {
      expect(wrapper.text()).toContain(entry.name)
    }
  })

  it('url 规则：有 url 的成员渲染外链；未上线成员无链接、显示「建设中」', async () => {
    const wrapper = await mountAt('/')
    const links = wrapper.findAll('a.eco-overview__enter')
    const linkedNames = ecosystem.filter((entry) => entry.url !== null).map((entry) => entry.name)
    expect(links).toHaveLength(linkedNames.length)
    for (const link of links) {
      // localhost(jsdom) 下为本地评审映射：http + 端口
      // localhost(jsdom) 下为本地评审映射（http://localhost:端口）
      expect(link.attributes('href')).toMatch(
        /^(https:\/\/([a-z0-9-]+\.)?digitalscopelab\.com|http:\/\/localhost:\d+)$/,
      )
    }
    const muted = wrapper.findAll('.eco-overview__enter--muted')
    expect(muted).toHaveLength(ecosystem.length - linkedNames.length)
    expect(wrapper.text()).toContain('建设中')
  })

  it('状态徽章来自数据：live/beta/alpha/planned 全部渲染中文标签', async () => {
    const wrapper = await mountAt('/')
    for (const label of ['已上线', '测试版', '内测版', '规划中']) {
      expect(wrapper.text()).toContain(label)
    }
  })

  it('英文路由渲染英文界面（状态标签）', async () => {
    const wrapper = await mountAt('/en')
    for (const label of ['Live', 'Beta', 'Alpha', 'Planned']) {
      expect(wrapper.text()).toContain(label)
    }
    expect(wrapper.text()).toContain('In development')
  })
})
