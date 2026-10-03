/**
 * 生态产品入口 URL 解析（Phase 6.8 staging 清理 · D-3）。
 *
 * 单一来源：Vite 构建期 VITE_* 变量 → 运行时产品 URL；缺省回退生产域名
 * （与 DOMAIN_PLAN 登记值一致）。Staging 构建注入 staging 域名即可让
 * 门户的「进入产品 / 开发日志」链接指向 staging 站点——零 staging 代码分支。
 *
 * Round-2 本地评审：页面运行在 localhost 时未显式注入的产品 URL 自动映射
 * 本地评审端口（eco-local.ts）——生态互链不发版即可全链路手测。
 *
 * 纯函数（env 注入）便于测试；`productUrls` 为应用级冻结单例。
 */
import { toLocalEcoUrl } from './eco-local'

export interface ProductUrlEnv {
  VITE_SITE_URL?: string | undefined
  VITE_BLOG_URL?: string | undefined
  VITE_DIAGRAM_URL?: string | undefined
  VITE_INTELLIGENCE_URL?: string | undefined
  VITE_TOOLS_URL?: string | undefined
  VITE_YANXI_URL?: string | undefined
  VITE_OPEN_URL?: string | undefined
}

export interface ProductUrls {
  main: string
  blog: string
  diagram: string
  intelligence: string
  tools: string
  yanxi: string
  open: string
}

/** 生产缺省（DOMAIN_PLAN 登记值；与 ecosystem/updates 原硬编码一致） */
export const PRODUCTION_PRODUCT_URLS: Readonly<ProductUrls> = Object.freeze({
  main: 'https://digitalscopelab.com',
  blog: 'https://blog.digitalscopelab.com',
  diagram: 'https://diagram.digitalscopelab.com',
  intelligence: 'https://intelligence.digitalscopelab.com',
  tools: 'https://tools.digitalscopelab.com',
  yanxi: 'https://yanxi.digitalscopelab.com',
  open: 'https://open.digitalscopelab.com',
})

function normalize(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim()
  if (trimmed === undefined || trimmed.length === 0) return fallback
  return trimmed.replace(/\/+$/, '')
}

/**
 * 解析产品 URL（单一来源：VITE_* → 生产缺省）。
 * Round-2 本地评审：页面运行在 localhost 时，未显式注入的产品 URL 自动映射
 * 到本地评审端口（eco-local.ts）——生态互链不发版即可全链路手测；
 * 生产/显式注入值不受影响。
 */
export function resolveProductUrls(
  env: ProductUrlEnv,
  hostname: string = typeof window !== 'undefined' ? window.location.hostname : '',
): Readonly<ProductUrls> {
  const resolved = Object.freeze({
    main: normalize(env.VITE_SITE_URL, PRODUCTION_PRODUCT_URLS.main),
    blog: normalize(env.VITE_BLOG_URL, PRODUCTION_PRODUCT_URLS.blog),
    diagram: normalize(env.VITE_DIAGRAM_URL, PRODUCTION_PRODUCT_URLS.diagram),
    intelligence: normalize(env.VITE_INTELLIGENCE_URL, PRODUCTION_PRODUCT_URLS.intelligence),
    tools: normalize(env.VITE_TOOLS_URL, PRODUCTION_PRODUCT_URLS.tools),
    yanxi: normalize(env.VITE_YANXI_URL, PRODUCTION_PRODUCT_URLS.yanxi),
    open: normalize(env.VITE_OPEN_URL, PRODUCTION_PRODUCT_URLS.open),
  })
  return Object.freeze({
    main: toLocalEcoUrl(resolved.main, hostname),
    blog: toLocalEcoUrl(resolved.blog, hostname),
    diagram: toLocalEcoUrl(resolved.diagram, hostname),
    intelligence: toLocalEcoUrl(resolved.intelligence, hostname),
    tools: toLocalEcoUrl(resolved.tools, hostname),
    yanxi: toLocalEcoUrl(resolved.yanxi, hostname),
    open: toLocalEcoUrl(resolved.open, hostname),
  })
}

export const productUrls: Readonly<ProductUrls> = resolveProductUrls(
  import.meta.env as unknown as ProductUrlEnv,
)
