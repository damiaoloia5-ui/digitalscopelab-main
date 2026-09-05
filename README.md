# DigitalScopeLab

> Independent Software Lab & Digital Workspace — 个人软件实验室统一品牌门户

**See clearly. Build precisely.**

主域名 `digitalscopelab.com` 承担 **Brand · Discover · Connect**；各子域名（blog / diagram / nav / tools / …）独立运行 **Actual Services**。

## 项目文档（v0.1 规划）

| 文档 | 内容 |
| --- | --- |
| [PRODUCT_PLAN.md](./PRODUCT_PLAN.md) | 产品愿景、用户与场景、IA、产品矩阵模型、非目标 |
| [UI_UX_PLAN.md](./UI_UX_PLAN.md) | 设计方向「精密仪器」、Design Tokens、主题、组件规范、首页结构、响应式、可访问性 |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | 技术栈决策、配置驱动架构、目录结构、类型、SEO、安全、部署 |
| [ROADMAP.md](./ROADMAP.md) | Phase 0–10 开发路线与验收标准、v0.1 → v1.0 版本规划 |
| [RISKS.md](./RISKS.md) | 技术/架构/设计/SEO/部署/维护/扩展/性能风险与缓解 |

## 快速开始（Phase 1 脚手架完成后）

```bash
npm install
npm run dev        # 开发
npm run build      # 类型检查 + SSG 构建
npm run preview    # 预览产物
npm run lint && npm run typecheck && npm test
```

## Git 纪律

- 提交遵循 Conventional Commits（feat / fix / chore / docs / refactor / perf）。
- **严禁自动 `git push`**——一切推送由仓库所有者手动执行。
