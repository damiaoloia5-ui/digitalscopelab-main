import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'

import ProductStories from './ProductStories.vue'
import { ecosystem } from '@/config/ecosystem'

/** Phase 6.2.2 S3：产品故事渲染契约（四 Featured、叙事四段、诚实 CTA）
    YanXi 接入轮（0.13）：Featured 从三个扩为四个 */

const FEATURED = ecosystem.filter((entry) => entry.story !== undefined)

async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  await router.isReady()
  return mount(ProductStories, { global: { plugins: [router] } })
}

describe('ProductStories', () => {
  it('恰好四个 Featured 故事区块', async () => {
    const wrapper = await mountAt('/')
    expect(wrapper.findAll('.story')).toHaveLength(4)
    expect(FEATURED.map((entry) => entry.name)).toEqual([
      'DigitalScope Blog',
      'DigitalScope Diagram',
      'DigitalScope Intelligence',
      '研析 YanXi',
    ])
  })

  it('每个故事渲染 Problem/Solution/Capabilities/TechNotes 四段叙事', async () => {
    const wrapper = await mountAt('/')
    for (const entry of FEATURED) {
      expect(wrapper.text()).toContain(entry.story!.problem.zhCN)
      expect(wrapper.text()).toContain(entry.story!.solution.zhCN)
      for (const capability of entry.story!.capabilities) {
        expect(wrapper.text()).toContain(capability.zhCN)
      }
      for (const note of entry.story!.techNotes) {
        expect(wrapper.text()).toContain(note.zhCN)
      }
    }
  })

  it('诚实 CTA：四个 Featured 均有外链按钮', async () => {
    const wrapper = await mountAt('/')
    const buttons = wrapper.findAllComponents({ name: 'BaseButton' })
    const external = buttons.filter((button) => button.props('href') !== undefined)
    expect(external).toHaveLength(4)
  })

  /** Phase 6.6.2：每个故事一张真实产品界面视觉 + 本地化 alt + 来源标注 */
  it('每个故事渲染真实界面视觉（图片 + alt + 真实界面标注）', async () => {
    const wrapper = await mountAt('/')
    const images = wrapper.findAll('.story__visual img')
    expect(images).toHaveLength(4)
    for (const image of images) {
      expect(image.attributes('src')).toMatch(/^\/brand\/story-.+\.webp$/)
      expect(image.attributes('alt')).toBeTruthy()
      expect(image.attributes('loading')).toBe('lazy')
      expect(image.attributes('width')).toBeTruthy()
      expect(image.attributes('height')).toBeTruthy()
    }
    expect(wrapper.text()).toContain('真实产品界面')
  })

  it('英文路由渲染英文故事内容', async () => {
    const wrapper = await mountAt('/en')
    expect(wrapper.text()).toContain(FEATURED[0]!.story!.problem.enUS)
    expect(wrapper.text()).toContain('Problem')
    expect(wrapper.text()).toContain('Solution')
  })
})
