import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import EcosystemOverview from './EcosystemOverview.vue'
import { ecosystem } from '@/config/ecosystem'

/** Phase 6.2.2 S2：轨道式生态总览渲染契约（W1-C7：三分组 + 无母品牌自引用卡） */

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
  it('渲染全部六个产品成员（W1-C7：母品牌自引用卡已移除）', async () => {
    const wrapper = await mountAt('/')
    const names = wrapper.findAll('.eco-overview__name')
    expect(names).toHaveLength(ecosystem.length)
    for (const entry of ecosystem) {
      expect(wrapper.text()).toContain(entry.name)
    }
    expect(wrapper.text()).not.toContain('查看产品矩阵')
  })

  it('三分组结构：Products/Learning 标签 + Labs 诚实空态（Open 外链指引）', async () => {
    const wrapper = await mountAt('/')
    const labels = wrapper.findAll('.eco-overview__group-label')
    expect(labels.map((label) => label.text())).toEqual(['产品', '学习', '实验室'])
    // labs 空态文本 + Open 外链（诚实指引，非假入口）
    expect(wrapper.find('.eco-overview__labs-empty').exists()).toBe(true)
    expect(wrapper.text()).toContain('实验项目筹备中')
    const labsLink = wrapper.find('.eco-overview__labs-link')
    expect(labsLink.attributes('href')).toMatch(
      /^(https:\/\/open\.digitalscopelab\.com|http:\/\/localhost:\d+)/,
    )
    // 编号跨组连续：products 01-05 + learning 06
    const orders = wrapper.findAll('.eco-overview__order').map((el) => el.text())
    expect(orders).toEqual(['01', '02', '03', '04', '05', '06'])
  })

  it('入口规则：全员外链（六成员皆 live），无「建设中」静默标注', async () => {
    const wrapper = await mountAt('/')
    const links = wrapper.findAll('a.eco-overview__enter')
    const linkedNames = ecosystem.filter((entry) => entry.url !== null).map((entry) => entry.name)
    expect(links).toHaveLength(linkedNames.length)
    for (const link of links) {
      // localhost(jsdom) 下为本地评审映射：http + 端口
      expect(link.attributes('href')).toMatch(
        /^(https:\/\/([a-z0-9-]+\.)?digitalscopelab\.com|http:\/\/localhost:\d+)/,
      )
    }
    const muted = wrapper.findAll('.eco-overview__enter--muted')
    expect(muted).toHaveLength(0)
  })

  it('状态徽章来自数据：六员全员 live（2026-10-04 open 翻转后）', async () => {
    const wrapper = await mountAt('/')
    expect(wrapper.text()).toContain('已上线')
    expect(wrapper.text()).not.toContain('测试版')
    expect(wrapper.text()).not.toContain('内测版')
    expect(wrapper.text()).not.toContain('规划中')
  })

  it('英文路由渲染英文界面（分组标签与 Labs 空态）', async () => {
    const wrapper = await mountAt('/en')
    expect(wrapper.text()).toContain('Live')
    expect(wrapper.text()).toContain('Products')
    expect(wrapper.text()).toContain('Learning')
    expect(wrapper.text()).toContain('Labs')
    expect(wrapper.text()).toContain('Lab experiments are being prepared')
  })
})
