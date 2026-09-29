import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import { toLocalEcoUrl } from '@/config/eco-local'
import { PRODUCTION_PRODUCT_URLS } from '@/config/product-urls'
import { createMemoryHistory, createRouter } from 'vue-router'

import NotFoundView from './NotFoundView.vue'

/** Phase 6.2.4：404 品牌一致 + 三出口（首页 / 产品 / Blog） */

async function mountAt(path: string) {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/:pathMatch(.*)*', component: { template: '<div />' } }],
  })
  await router.push(path)
  await router.isReady()
  return mount(NotFoundView, { global: { plugins: [router] } })
}

describe('NotFoundView', () => {
  it('品牌一致：404 代码 + 标题 + 说明（zh）', async () => {
    const wrapper = await mountAt('/404')
    const text = wrapper.text()
    expect(text).toContain('错误 404')
    expect(text).toContain('信号丢失。')
    expect(text).toContain('这个页面不存在或已被移动。')
  })

  it('三出口：返回首页、探索产品、Blog 外链', async () => {
    const wrapper = await mountAt('/404')
    const home = wrapper.findAll('a').find((a) => a.text().includes('返回首页'))
    const products = wrapper.findAll('a').find((a) => a.text().includes('浏览产品'))
    const blog = wrapper.find('a.not-found__blog')
    expect(home?.attributes('href')).toBe('/')
    expect(products?.attributes('href')).toBe('/products')
    // jsdom 运行于 localhost：Blog 出口为生产登记值的本地评审映射
    expect(blog.attributes('href')).toBe(toLocalEcoUrl(PRODUCTION_PRODUCT_URLS.blog, 'localhost'))
    expect(blog.attributes('rel')).toBe('noopener noreferrer')
  })

  it('英文路由下出口 locale 化（/en/products、英文标签）', async () => {
    const wrapper = await mountAt('/en/missing-page')
    const text = wrapper.text()
    expect(text).toContain('Signal lost.')
    const products = wrapper.findAll('a').find((a) => a.text().includes('Explore Products'))
    expect(products?.attributes('href')).toBe('/en/products')
    expect(wrapper.find('a.not-found__blog').attributes('href')).toBe(
      toLocalEcoUrl(PRODUCTION_PRODUCT_URLS.blog, 'localhost'),
    )
  })
})
