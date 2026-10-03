/**
 * 本地评审（LOCAL REVIEW）生态 URL 重写。
 *
 * 问题：生态互链（进入产品 / 开发日志 / 页脚导航）指向 DOMAIN_PLAN 登记的
 * 生产域名——不部署就点不通，本地无法全链路手测跳转。
 *
 * 方案：**仅当页面本身运行在 localhost** 时，把已知生态生产域名映射到本地
 * 评审端口（QA 拓扑单一来源，与 open-local-review.ps1 同步维护）；以生产
 * 域名访问时原样返回——生产行为零变化。纯字符串函数，无副作用。
 */

/** 本地评审端口表（QA 拓扑；变更须同步 open-local-review.ps1） */
export const LOCAL_ECO_PORTS = {
  main: 3500,
  blog: 3400,
  diagramLanding: 3600,
  diagramEditor: 3601,
  intelligence: 3300,
  tools: 5176,
  // open dev server（vite 5177；与 open-local-review.ps1 标准口一致——复查修复：曾登记 3700 与评审脚本脱节）
  open: 5177,
  admin: 5180,
  api: 3010,
  // 研析本地实例 = staging 栈 Nginx 单入口（scripts/staging-up.sh，:80）
  yanxi: 80,
} as const

interface EcoHostMapping {
  port: number
  /** diagram 编辑器与 landing 同域不同端口：/editor/* → 3601，其余 → 3600 */
  editorSplit?: boolean
}

const HOST_MAP: Readonly<Record<string, EcoHostMapping>> = {
  'digitalscopelab.com': { port: LOCAL_ECO_PORTS.main },
  'www.digitalscopelab.com': { port: LOCAL_ECO_PORTS.main },
  'blog.digitalscopelab.com': { port: LOCAL_ECO_PORTS.blog },
  'diagram.digitalscopelab.com': {
    port: LOCAL_ECO_PORTS.diagramLanding,
    editorSplit: true,
  },
  'intelligence.digitalscopelab.com': { port: LOCAL_ECO_PORTS.intelligence },
  'tools.digitalscopelab.com': { port: LOCAL_ECO_PORTS.tools },
  'yanxi.digitalscopelab.com': { port: LOCAL_ECO_PORTS.yanxi },
  'open.digitalscopelab.com': { port: LOCAL_ECO_PORTS.open },
  'admin.digitalscopelab.com': { port: LOCAL_ECO_PORTS.admin },
  'api.digitalscopelab.com': { port: LOCAL_ECO_PORTS.api },
}

export function isLocalHostname(hostname: string): boolean {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]'
}

/**
 * 把生态生产 URL 重写为本地评审地址。
 * @param url 原始（生产）绝对 URL
 * @param hostname 当前页面 hostname；localhost 族才启用重写
 * @returns 重写后的 URL；非生态域名 / 非本地页面原样返回
 */
export function toLocalEcoUrl(url: string, hostname: string): string {
  if (!isLocalHostname(hostname)) return url
  let parsed: URL
  try {
    parsed = new URL(url)
  } catch {
    return url
  }
  const mapping = HOST_MAP[parsed.hostname]
  if (mapping === undefined) return url
  const port =
    mapping.editorSplit === true && parsed.pathname.startsWith('/editor')
      ? LOCAL_ECO_PORTS.diagramEditor
      : mapping.port
  // 本地评审地址 = localhost + 评审端口（保留原 hostname 会 DNS 到生产 IP）
  const origin = `http://localhost:${port}`
  if (parsed.pathname === '/' && parsed.search === '' && parsed.hash === '') return origin
  return `${origin}${parsed.pathname}${parsed.search}${parsed.hash}`
}
