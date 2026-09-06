/**
 * 简体中文语言包 —— 唯一事实来源（en-US.ts 必须满足同一 schema）。
 * 品牌名与行业术语保持原文（DigitalScopeLab、ER Diagram、Chen Notation、SQL…）。
 */
export const zhCN = {
  a11y: {
    skipToContent: '跳到主要内容',
    primaryNav: '主导航',
    mobileNav: '移动导航',
    openMenu: '打开菜单',
    closeMenu: '关闭菜单',
    home: '首页',
    github: 'GitHub',
    switchLanguage: '切换语言',
    themePrefix: '主题',
    theme: { light: '浅色', dark: '深色', system: '跟随系统' },
    loading: '加载中',
    diagramScene: 'DigitalScope Diagram 界面示意：ER 实体与 Chen 关系菱形',
  },
  nav: {
    products: '产品',
    tools: '工具',
    updates: '动态',
    about: '关于',
  },
  cta: {
    exploreProducts: '浏览产品',
    whatsNew: '最新动态',
    openApp: '打开应用',
    visit: '访问',
    preview: '预览',
    viewAll: '查看全部',
    aboutLab: '了解实验室',
    backHome: '返回首页',
    browseProducts: '浏览产品',
  },
  status: {
    online: '正常运行',
    beta: '测试版',
    development: '开发中',
    maintenance: '维护中',
    offline: '已离线',
  },
  statusSummary: {
    services: '项服务',
    online: '正常运行',
    beta: '测试版',
    development: '开发中',
    maintenance: '维护中',
    offline: '已离线',
  },
  updateType: {
    release: '发布',
    milestone: '里程碑',
    post: '文章',
    announcement: '公告',
  },
  hero: {
    eyebrow: '独立软件实验室',
    titleA: '看清系统。',
    titleB: '精准构建。',
    sub: '独立软件实验室 —— 持续打造制图平台、开发者工具与在线实用工具，从构想到生产。',
  },
  home: {
    spotlightEyebrow: '精选产品',
    matrix: {
      eyebrow: '产品与服务',
      title: '生态一览',
      desc: '产品与生态服务矩阵 —— 每个服务独立部署、独立演进，主站负责发现与连接。',
    },
    tools: {
      eyebrow: '开发者工具',
      title: '建设中的工具箱',
      desc: '工具平台首批聚焦 SQL、JSON 与编码转换，全部本地运行、无后端依赖。',
    },
    lab: {
      eyebrow: '实验室与项目',
      title: '开放构建',
      desc: '实验性项目与开源仓库将集中在 Projects 页展示（v0.2）。当前火力集中在 Diagram 与工具平台。',
    },
    updates: {
      eyebrow: '最新动态',
      title: '实验室日志',
      desc: '发布、里程碑与公告 —— 实验室的运行记录。',
    },
    aboutBand: {
      eyebrow: '关于实验室',
      cta: '了解实验室 →',
      principles: [
        {
          label: 'Independent',
          title: '独立开发',
          desc: '单人实验室，独立决策 —— 小而完整，可持续演进，不追逐规模。',
        },
        {
          label: 'Configuration Driven',
          title: '配置驱动',
          desc: '新增一个服务只需一条配置，页面自动生成 —— 数据与展示彻底分离。',
        },
        {
          label: 'Build for Extension',
          title: '为扩展而建',
          desc: '主站只做 Brand · Discover · Connect，服务在子域名独立运行、独立故障隔离。',
        },
      ],
    },
  },
  products: {
    eyebrow: '产品矩阵',
    title: '产品与服务',
    desc: '实验室的全部产品与生态服务。每个条目独立部署在二级域名，独立升级、独立故障隔离；主站只负责发现与连接。',
    categories: {
      product: '产品',
      tool: '平台与工具',
      service: '支撑服务',
      project: '项目',
    },
  },
  toolsPage: {
    eyebrow: '开发者工具',
    title: '工具',
    desc: '开发者工具矩阵 —— 全部工具在浏览器本地运行，无后端依赖、数据不出本机。平台与首批工具正在开发中。',
    empty: '工具矩阵正在开发中，首批工具上线后会在这里公开。',
    groupsNav: '工具分组',
    groupEyebrow: '工具分组',
  },
  updatesPage: {
    eyebrow: '实验室日志',
    title: '动态',
    desc: '产品发布、里程碑与公告 —— 实验室的运行记录。更新动态与各产品的 changelog 同源。',
    timeline: '时间线',
  },
  about: {
    eyebrow: '实验室',
    title: '关于 DigitalScopeLab',
    whatTitle: '这是什么',
    whatP1:
      'DigitalScopeLab 是一间独立软件实验室（Independent Software Lab）。主域名承担品牌展示、产品发现与生态连接；每个产品和服务运行在独立的二级域名上，独立开发、独立部署、独立升级、独立故障隔离。',
    whatP2:
      '当前主力方向：DigitalScope Diagram（在线制图平台，测试版）、DevPrompt（AI 开发辅助工具）与 Tools 工具矩阵。',
    principlesTitle: '原则',
    principles: [
      { label: '独立开发', desc: '独立开发，小而完整，可持续演进。' },
      { label: '配置驱动', desc: '新增服务只需一条配置，页面自动生成。' },
      { label: '为扩展而建', desc: '主站只做 Brand · Discover · Connect。' },
      { label: '静态优先', desc: '能不引入后端就不引入，架构接缝先行。' },
    ],
    stackTitle: '技术栈',
    stack: [
      'Vue 3 · TypeScript strict',
      'Vite · vite-ssg 预渲染',
      '原生 CSS 设计系统（Design Tokens）',
      'Vitest · ESLint · Prettier',
      'Nginx · 纯静态部署',
    ],
    ecoEyebrow: '生态',
    ecoTitle: '域名生态',
    ecoDesc:
      '主站与各子服务的关系：总站不引用子项目代码，对子产品的认知只来自配置（未来来自 API）。',
    domainNotes: {
      apex: '品牌门户 · 你在这里',
      diagram: '在线制图平台 · 测试版',
      blog: '技术博客 · 正常运行',
      nav: '个人导航 · 正常运行',
    } as Record<string, string>,
    contactEyebrow: '联系',
    contactTitle: '联系',
    contactDesc: '外部主页与联系方式筹备中，上线后会在这里公布。',
    contactPending: 'EXTERNAL PROFILES — PENDING',
  },
  notFound: {
    code: '错误 404',
    title: '信号丢失。',
    desc: '这个页面不存在或已被移动。',
    browse: '浏览产品 →',
  },
  footer: {
    tagline: '独立软件实验室与数字工作平台',
    sitemap: '站点地图',
    ecosystem: '生态',
    connect: '联系',
    connectPending: '外部主页筹备中',
    planned: 'Status 平台 · 规划中',
    copyright: '独立软件实验室',
  },
  common: {
    comingSoon: '即将上线',
  },
}

export type LocaleSchema = typeof zhCN
