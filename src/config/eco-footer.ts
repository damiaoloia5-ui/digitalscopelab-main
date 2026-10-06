/**
 * ECO-FOOTER 契约正本（Wave 1.1 Phase 0.5 · Task B）。
 *
 * 全生态统一 Footer 的单一事实源：结构 = Products / Resources / Learning / About 四组。
 * 治理（ADR-027 同款纪律）：本文件为唯一正本（Main 仓），其余公开站持有
 * 内容相同的 ECO_FOOTER_JSON 镜像（各仓自有类型与渲染，零跨仓 import）；
 * 镜像漂移由工作区 scripts/check-eco-footer-sync.mjs 校验——契约变更时
 * 必须同变更集同步全部镜像。
 *
 * 链接目标为生产域名常量；本地评审经 eco-local（toLocalEcoUrl）重写到
 * localhost 评审端口（yanxi=80 为 docker staging 栈入口）。
 */

/** 规范化单行 JSON（镜像仓逐字节相同；勿手动换行） */
export const ECO_FOOTER_JSON =
  '{"version":1,"groups":[{"id":"products","zh":"产品","en":"Products","links":[{"id":"diagram","zh":"Diagram 制图","en":"Diagram","url":"https://diagram.digitalscopelab.com"},{"id":"tools","zh":"Tools 工具箱","en":"Tools","url":"https://tools.digitalscopelab.com"},{"id":"intelligence","zh":"Intelligence 情报","en":"Intelligence","url":"https://intelligence.digitalscopelab.com"}]},{"id":"resources","zh":"资源","en":"Resources","links":[{"id":"blog","zh":"Blog 博客","en":"Blog","url":"https://blog.digitalscopelab.com"},{"id":"open","zh":"Open 开源台","en":"Open","url":"https://open.digitalscopelab.com"}]},{"id":"learning","zh":"学习","en":"Learning","links":[{"id":"yanxi","zh":"研析 YanXi","en":"YanXi","url":"https://yanxi.digitalscopelab.com"}]},{"id":"about","zh":"关于","en":"About","links":[{"id":"about","zh":"关于 DigitalScopeLab","en":"About DigitalScopeLab","url":"https://digitalscopelab.com/about"}]}]}'

export interface EcoFooterLink {
  id: string
  zh: string
  en: string
  url: string
}

export interface EcoFooterGroup {
  id: 'products' | 'resources' | 'learning' | 'about'
  zh: string
  en: string
  links: EcoFooterLink[]
}

const parsed = JSON.parse(ECO_FOOTER_JSON) as { version: number; groups: EcoFooterGroup[] }

if (parsed.version !== 1) {
  throw new Error('eco-footer 契约版本不识别——请同步更新全部镜像仓')
}

export const ecoFooterGroups: readonly EcoFooterGroup[] = Object.freeze(parsed.groups)

export type EcoFooterLocale = 'zh' | 'en'

export function ecoFooterLabel(
  item: Pick<EcoFooterLink, 'zh' | 'en'> | Pick<EcoFooterGroup, 'zh' | 'en'>,
  locale: EcoFooterLocale,
): string {
  return locale === 'en' ? item.en : item.zh
}
