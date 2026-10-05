import { describe, expect, it } from 'vitest'

import { ecosystem } from '@/config/ecosystem'
import { tools } from '@/config/tools'
import { updates } from '@/config/updates'
import { loadCmsContent } from '@/services/providers/cms'

/**
 * W1-C8 双源对账（N-1 切换安全网）：
 * MAIN_CONTENT_SOURCE=cms 切换前，验证 CMS 已发布快照与本地 config 逐项一致，
 * 防止「切源后首页回退到过期/漂移内容」。
 *
 * 运行方式（手动，需凭据）：
 *   MAIN_CMS_API=https://api.digitalscopelab.com MAIN_CMS_TOKEN=<token> \
 *     npm run verify:parity
 * 未提供凭据时整组跳过（默认 npm test 不受影响）——对账是部署闸门而非日常测试。
 *
 * 实现说明：计划书原定 scripts/*.mjs 独立脚本；为复用 cms.ts 的硬化拉取
 * （SEC-HARDEN-02 origin 全等匹配 + redirect:'error' + token 后置）与 @/ 别名
 * 解析，落为 env 门控的 vitest 规格——零复制安全逻辑，形态偏差已在提交说明登记。
 */

const parityEnabled =
  process.env.MAIN_CMS_API !== undefined && process.env.MAIN_CMS_TOKEN !== undefined

/** 本地 EcosystemStatus → CMS ServiceStatus 词表映射 */
const STATUS_MAP: Record<string, string> = {
  live: 'online',
  beta: 'beta',
  alpha: 'development',
  planned: 'development',
}

const parity = parityEnabled ? describe : describe.skip

parity('verify-content-parity（W1-C8 双源对账）', () => {
  it('CMS 快照可拉取且非空', async () => {
    const content = await loadCmsContent()
    expect(content.services.length).toBeGreaterThan(0)
    expect(content.publishedAt).toBeTruthy()
  })

  it('可见服务集合与本地 ecosystem 完全一致（六产品；多/缺都阻断切换）', async () => {
    const content = await loadCmsContent()
    const visible = content.services.filter(
      (service) => service.visibility === undefined || service.visibility === 'PUBLIC',
    )
    const cmsKeys = visible.map((service) => service.shortName ?? service.name).sort()
    const localKeys = ecosystem.map((entry) => entry.shortName).sort()
    expect(cmsKeys).toEqual(localKeys)
  })

  it('逐产品：status 与 url 与本地一致（localhost 映射两侧同路，字符串可比）', async () => {
    const content = await loadCmsContent()
    const visible = new Map(
      content.services
        .filter((service) => service.visibility === undefined || service.visibility === 'PUBLIC')
        .map((service) => [service.shortName ?? service.name, service]),
    )
    for (const entry of ecosystem) {
      const service = visible.get(entry.shortName)
      expect(service, `CMS 缺少 ${entry.shortName}`).toBeDefined()
      if (service === undefined) continue
      expect(service.status, `${entry.shortName} status`).toBe(STATUS_MAP[entry.status])
      expect(service.url ?? null, `${entry.shortName} url`).toBe(entry.url)
    }
  })

  it('工具清单数量一致（CMS tools vs 本地 config/tools.ts）', async () => {
    const content = await loadCmsContent()
    const cmsTools = content.tools.filter(
      (tool) => tool.visibility === undefined || tool.visibility === 'PUBLIC',
    )
    expect(cmsTools.length).toBe(tools.length)
  })

  it('本地更新时间线是 CMS 更新的子集（本地为回退备份，CMS 允许更多新内容）', async () => {
    const content = await loadCmsContent()
    const cmsTitles = new Set(content.updates.map((update) => update.title.zhCN))
    for (const update of updates) {
      expect(cmsTitles.has(update.title.zhCN), `CMS 缺少本地更新「${update.title.zhCN}」`).toBe(
        true,
      )
    }
  })
})

if (!parityEnabled) {
  // 非失败：提示运维何时需要跑（对账是 N-1 切换闸门）；no-console 规避用 stdout
  process.stdout.write(
    '[verify-content-parity] MAIN_CMS_API/MAIN_CMS_TOKEN 未配置，跳过对账（N-1 切换前须带凭据运行）。\n',
  )
}
