# DigitalScopeLab — Risk Analysis

> 版本：v0.1 · 日期：2026-09-05 · 状态：Approved / In Development（Phase 0 Review Fix 已并入）
> 配套文档：[PRODUCT_PLAN.md](./PRODUCT_PLAN.md) · [UI_UX_PLAN.md](./UI_UX_PLAN.md) · [ARCHITECTURE.md](./ARCHITECTURE.md) · [ROADMAP.md](./ROADMAP.md)

风险分级：🔴 高（需主动设计规避）· 🟡 中（需监控）· 🟢 低（已由架构覆盖）。

---

## 1. 技术风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| T1 | **vite-ssg 与最新 Vite 版本兼容性滞后**，升级受阻 | 🟢 | 构建链断裂 | ✅ Phase 1 已实测锁定兼容版本组合（以 package-lock.json 为准）；后续升级 Vite 前先核对 vite-ssg peer 范围；回退链：vite-plugin-prerender → SPA+useHead（ARCHITECTURE §1.3） |
| T2 | 依赖漂移：小工具站被依赖腐蚀（动画库/UI 库偷偷进包） | 🟡 | bundle 超预算、模板感 | 依赖白名单制（ARCHITECTURE §1.1 之外一律先评审）；Phase 10 visualizer 审计；性能预算写入验收 |
| T3 | 自托管字体体积拖慢首屏 | 🟢 | LCP 劣化 | 可变字体 + unicode-range 子集 + `font-display: swap` + preload 两个 woff2；CJK 永不打包 |
| T4 | Windows（开发）与 Linux（部署）路径/构建差异 | 🟢 | 部署脚本失效 | 产物为纯静态，rsync 目录整体传输；脚本在 Git Bash 验证 |

## 2. 架构风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| A1 | **配置文件膨胀与漂移**（几十个服务后难以维护、字段错填） | 🔴 | 数据错乱、页面异常 | 类型即约束 + Phase 4 配置不变式单测（枚举/唯一性/URL 白名单）；按 category 拆文件；v0.3+ 迁 API |
| A2 | **config → API 迁移断层**（后期改动面失控） | 🟡 | 重写页面 | `services/provider.ts` 单出口边界层已前置；**全部 Provider API 自 V0.1 即为 Promise 签名**，同步→异步迁移缝已固化；组件只认接口不认数据来源（ARCHITECTURE §3） |
| A3 | 主站与子项目意外耦合（import/构建依赖） | 🔴 | 破坏故障隔离承诺 | 架构契约：主站对子项目的认知仅来自配置/HTTP；Code review 检查项 |
| A4 | 前端状态蔓延，后期 Pinia 迁移成本高 | 🟢 | 返工 | V0.1 状态面极小且集中在 composable，迁移路径已演练（ROADMAP v0.2） |

## 3. 设计风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| D1 | **同质化/模板感**（做得像通用导航站或 AI 生成站） | 🔴 | 品牌目标失败 | 「精密仪器」设计概念 + 反模式硬清单（UI_UX §1.3）+ 三级非均质卡片；Phase 5/9 验收逐条对照 |
| D2 | 琥珀强调色在暗色主题对比度不足或刺眼 | 🟡 | 可读性/a11y | 双主题独立 accent 值（§3.2）；Phase 9 全 token 对比度抽查 |
| D3 | 动画越界（为炫技加动效） | 🟡 | 性能 + 廉价感 | 动画白名单制（UI_UX §3.6 之外禁止）；reduced-motion 强制 |
| D4 | 内容空窗：V0.1 项目数据不足导致页面空洞 | 🟡 | 像半成品 | Projects 推迟 v0.2；Tools 用 coming soon 规划位呈现"路线感"而非空缺 |

## 4. SEO 风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| S1 | SPA 水合延迟导致抓取不全 | 🔴 | 品牌搜索缺失 | vite-ssg 全路由预渲染（核心决策）+ sitemap/robots/canonical |
| S2 | 子域名内容与主站互相稀释品牌词 | 🟡 | 排名分散 | 主站为 canonical 品牌载体；子站以品牌名 + 功能词定位；内部链接结构统一（footer 生态区） |
| S3 | 新域名无外链权重，品牌词短期搜不到 | 🟡 | 可发现性 | GitHub/博客/各子域名反向链接主站；Search Console 尽早验证（Phase 8 后即可） |
| S4 | OG 分享卡片在某些平台不渲染 | 🟢 | 分享体验 | og.png 绝对 URL + 尺寸规范 + 发布后用调试器实测 |

## 5. 部署风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| P1 | **发布操作影响既有子域名服务**（blog/diagram/nav/api） | 🔴 | 生产事故 | 独立 server block/root；**常规静态发布零 Nginx 操作**（symlink 原子切换、秒级回滚）；仅 Nginx 配置本身变更时 `nginx -t` + graceful reload（reload 作用于整棵配置树，非单个 vhost）；首次上线非高峰操作 |
| P2 | 证书配置失误（多子域共存） | 🔴 | 全站不可达 | 主站单独 certbot 域名，不动既有证书；续期定时任务验证；部署前备份 nginx 配置 |
| P3 | 缓存策略错误导致用户看到旧版 | 🟡 | 更新不生效 | 资源带哈希 + immutable 一年；index.html no-cache；发布后强制刷新验证 |
| P4 | 单人 VPS 资源（带宽/内存）被构建挤占 | 🟢 | 服务抖动 | 本地构建 + 仅上传产物；服务器零构建 |

## 6. 维护风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| M1 | **单人维护负荷**：站点本身成为负担 | 🟡 | 弃更 | 零后端零数据库；配置即更新；文档化（DEPLOYMENT.md）；每阶段全绿命令自动化 |
| M2 | 规划文档与实现脱节 | 🟡 | 架构腐化 | 验收标准引用规划文档条款；大变更先改文档再改码（本五份文档为活文档） |
| M3 | 信息暴露（内部 API/token 误入前端） | 🔴 | 安全事故 | 公开配置白名单域校验（Phase 4 单测）；.env 不入库；外链统一工具函数 |

## 7. 扩展风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| E1 | 工具矩阵扩张后 /tools 页与配置失控 | 🟡 | 页面臃肿 | ToolItem 分组模型 + 分组导航已定；超过 ~40 条再考虑搜索（v1.x） |
| E2 | 账户/后台引入时的安全面突变 | 🟡 | 攻击面扩大 | 独立子域独立项目（admin.*/account.*），主站零鉴权代码；届时单独安全评审 |
| E3 | i18n 后补导致文案重构 | 🟢 | 返工 | ✅ v0.1.1 已以路由式双语 + typed dictionary 落地（ARCHITECTURE §6.1） |
| E4 | **双语文案漂移**（某语言漏译/结构不一致） | 🟡 | 语言缺失、渲染异常 | `en-US satisfies typeof zh-CN` 编译期结构约束 + locale key 对齐测试 + 配置 LocalizedText 双语非空测试 + SSG 产物逐页中文字符扫描（英文树零残留） |

## 8. 性能风险

| # | 风险 | 级 | 影响 | 缓解方案 |
| --- | --- | --- | --- | --- |
| F1 | 首屏 JS 超预算（组件库/图标全量引入） | 🟡 | 首屏慢 | 预算 150KB(gz) 写入 Phase 10 验收；lucide 按需；路由懒加载 |
| F2 | Hero 背景/滚动动画掉帧（低端移动设备） | 🟡 | 体验差 | 仅 transform/opacity；移动端简化背景；滚出视口暂停；reduced-motion 直出 |
| F3 | VPS 到部分地区访问慢 | 🟢 | 加载延迟 | 纯静态 + Nginx gzip/brotli + 长缓存；未来可上 CDN（不改架构） |

---

## 风险总览

- 🔴 高风险 6 项（A1 配置漂移、A3 耦合隔离、D1 同质化、S1 SEO 抓取、P1 发布隔离、P2 证书、M3 信息暴露）——**全部已有结构性缓解**并落在对应 Phase 的验收标准中。
- 每阶段汇报需更新本表：新增风险入表，已缓解风险标记关闭。

---

## 更新记录

- 2026-09-05（Phase 0 Review Fix）：T1 由 🟡 调整为 🟢 待 Phase 1 实测后确认；A2 迁移缝固化为 Promise 契约；P1 按真实 Nginx 行为修正（常规静态发布零 Nginx 操作，reload 作用于整棵配置树）。
- 2026-09-05（Phase 1 完成后）：T1 正式关闭（兼容组合已实测锁定）。
- 2026-09-05（v0.1 全阶段完成）：D4 内容空窗缓解（updates 真实数据 + tools 以 planned 分组呈现路线感）；D2 对比度风险关闭（Phase 9 上调 text-tertiary 双主题值）；S1/S4 落地完成（SSG + 全量 meta + og.png + sitemap）；P3 缓存策略写入 Nginx 样例。新增关注项：GitHub org URL 与 og.png 字体渲染为占位实现，上线前需人工确认（见 DEPLOYMENT.md 检查单）。
- 2026-09-05（v0.1.1 Bilingual Release Fix）：新增 E4（双语文案漂移）并以 locale key 对齐测试 + 配置 LocalizedText 双语非空测试缓解；S2 品牌词稀释进一步缓解（hreflang 明确 zh-CN/en 对应关系与 x-default）；S3 缓解增强（/en 树扩大可索引面）。首屏 JS 64→71KB gz（双语内容本身，零新依赖），F1 预算仍达标。
