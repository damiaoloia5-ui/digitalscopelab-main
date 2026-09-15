/**
 * 生态产品入口 URL 解析（Phase 6.8 staging 清理 · D-3）。
 *
 * 单一来源：Vite 构建期 VITE_* 变量 → 运行时产品 URL；缺省回退生产域名
 * （与 DOMAIN_PLAN 登记值一致）。Staging 构建注入 staging 域名即可让
 * 门户的「进入产品 / 开发日志」链接指向 staging 站点——零 staging 代码分支。
 *
 * 纯函数（env 注入）便于测试；`productUrls` 为应用级冻结单例。
 */
export interface ProductUrlEnv {
  VITE_SITE_URL?: string | undefined
  VITE_BLOG_URL?: string | undefined
  VITE_DIAGRAM_URL?: string | undefined
}

export interface ProductUrls {
  main: string
  blog: string
  diagram: string
}

/** 生产缺省（DOMAIN_PLAN 登记值；与 ecosystem/updates 原硬编码一致） */
export const PRODUCTION_PRODUCT_URLS: Readonly<ProductUrls> = Object.freeze({
  main: 'https://digitalscopelab.com',
  blog: 'https://blog.digitalscopelab.com',
  diagram: 'https://diagram.digitalscopelab.com',
})

function normalize(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim()
  if (trimmed === undefined || trimmed.length === 0) return fallback
  return trimmed.replace(/\/+$/, '')
}

export function resolveProductUrls(env: ProductUrlEnv): Readonly<ProductUrls> {
  return Object.freeze({
    main: normalize(env.VITE_SITE_URL, PRODUCTION_PRODUCT_URLS.main),
    blog: normalize(env.VITE_BLOG_URL, PRODUCTION_PRODUCT_URLS.blog),
    diagram: normalize(env.VITE_DIAGRAM_URL, PRODUCTION_PRODUCT_URLS.diagram),
  })
}

// eslint-disable-next-line @typescript-eslint/no-unnecessary-type-assertion
export const productUrls: Readonly<ProductUrls> = resolveProductUrls(
  import.meta.env as unknown as ProductUrlEnv,
)
