/**
 * 简体中文语言包 —— 唯一事实来源（en-US.ts 必须满足同一 schema）。
 * 品牌名与行业术语保持原文（DigitalScopeLab、ER Diagram、Chen Notation、SQL…）。
 */
export const zhCN = {
  notice: {
    close: '关闭公告',
  },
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
    readBlog: '阅读博客',
    preview: '预览',
    viewAll: '查看全部',
    backHome: '返回首页',
  },
  ecosystemStatus: {
    live: '已上线',
    beta: '测试版',
    alpha: '内测版',
    planned: '规划中',
  },
  updateType: {
    release: '发布',
    milestone: '里程碑',
    post: '文章',
    announcement: '公告',
  },
  hero: {
    eyebrow: '独立软件实验室',
    titleA: '独立构建。',
    titleB: '长期演进。',
    sub: 'DigitalScopeLab 是一个独立开发者长期运营的技术生态：专业制图、深度写作与全球科技情报——每个产品自主构建、独立部署、按契约互联。',
    visualLabel: 'DigitalScopeLab 产品界面实景',
    fragAltDiagram: 'DigitalScope Diagram 生成的 ER 图：teachers 与 courses 实体及 1:N 关系',
    fragAltBlog: 'DigitalScope Blog 文章页排版：标题、正文与列表',
    fragAltIntelligence: 'DigitalScope Intelligence 信号列表：信号标题、类别徽标与来源数',
  },
  home: {
    ecosystem: {
      eyebrow: '生态',
      title: '一个生态，六个产品',
      desc: '制图、出版、情报、工具、开源与真题训练——六件独立演进的产品，由一个总站发现与连接。',
      // MAIN-CTA-LANG（0.13 §13）：单字「进入」已消灭——按产品给具体动作文案
      ctaByProduct: {
        blog: '阅读博客',
        diagram: '打开工作台',
        intelligence: '查看趋势',
        tools: '使用工具',
        yanxi: '开始训练',
        open: '浏览开源项目',
      },
      ctaFallback: '了解产品',
      noEntry: '建设中',
      // W1-C7 三分组标签与 Labs 诚实空态
      groupProducts: '产品',
      groupLearning: '学习',
      groupLabs: '实验室',
      labsEmpty: '实验项目筹备中——首批作品将通过 DigitalScope Open 发布，届时在此呈现。',
      overviewAltBlog: 'Blog 文章页实拍：正文排版与代码高亮',
      overviewAltDiagram: 'Diagram 工作台实拍：SQL 生成五表 ER 图',
      overviewAltIntelligence: 'Intelligence 情报面板实拍',
      overviewAltTools: 'Tools 工具箱首页实拍：开发者工具索引',
      overviewAltYanxi: '研析训练页实拍：真题作答与答题卡',
    },
    story: {
      eyebrow: '重点产品',
      problemLabel: '问题',
      solutionLabel: '方案',
      capabilitiesLabel: '核心能力',
      techNotesLabel: '细节与保障',
      readStory: '了解产品',
      shotLabel: '真实产品界面',
      storyAltBlog: 'Blog 长文排版实录：文章标题、正文与列表层次',
      storyAltDiagram: 'Diagram 输出实录：SQL 生成的 ER 实体关系图（teachers / courses）',
      storyAltIntelligence: 'Intelligence 每日简报实录：标题段落与判断要点',
      storyAltYanxi: '研析训练页实录：真题作答与答题卡',
    },
    updates: {
      eyebrow: '最新动态',
      title: '生态在生长',
      desc: '发布、里程碑与开发日志 —— 总站汇总，细节长文沉淀在博客。',
      fromBlog: '来自博客的 Devlog',
    },
  },
  products: {
    eyebrow: '产品生态',
    title: '产品目录',
    desc: 'DigitalScopeLab 的六个产品——制图、出版、情报、工具、开源发布与真题训练。每个产品独立部署、独立演进；入口状态如实标注，未上线不出链接。',
    memberUnit: '个产品',
    positionLabel: '定位',
    capabilitiesLabel: '核心能力',
    roadmapLabel: '规划方向',
    techNotesLabel: '细节与保障',
    // MAIN-CTA-LANG：目录页同一矩阵——具体动作替代单字「进入」
    ctaByProduct: {
      blog: '阅读博客',
      diagram: '打开工作台',
      intelligence: '查看趋势',
      tools: '使用工具',
      yanxi: '开始训练',
    },
    ctaFallback: '了解产品',
    noEntry: '建设中',
    tocEyebrow: '目录',
    tocTitle: '六个产品，一页纵览',
    tocDesc: '点击跳转到对应产品章节。',
  },
  toolsPage: {
    eyebrow: '开发者工具',
    title: 'Tools · 开发者工具箱',
    desc: '十余个常用开发者工具：JSON、JWT、YAML、Base64、UUID、正则、哈希、Markdown、时间戳与 Cron 等。全部在浏览器本地运行，打开即用，输入内容不离开你的设备。',
    principlesTitle: '使用原则',
    principles: [
      { label: '本地运行', desc: '所有计算在浏览器内完成，打开即用。' },
      { label: '无后端', desc: '不依赖服务端，不存在上传与服务中断。' },
      { label: '数据不出本机', desc: '输入内容不离开你的设备。' },
    ],
    roadmapEyebrow: '路线图',
    roadmapTitle: '规划方向',
    roadmapDesc: '以下为已登记的工具方向与清单——全部处于规划/开发状态，上线前不提供任何入口。',
    firstBatch: '首批',
    plannedTag: '规划中',
    note: '首批聚焦 SQL、JSON 与编码转换；上线节奏以「动态」页与博客 Devlog 为准。',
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
    intro:
      'DigitalScopeLab 是一组独立运营的在线产品：制图、写作、科技情报与实用工具。这里不是公司主页——没有团队规模或商业成绩可讲，只有可以立即使用的产品，以及会一直认真维护它们的承诺。',
    whyEyebrow: '缘起',
    whyTitle: '为什么创建',
    whyP1:
      '它开始于一个朴素的需求：每天使用的工具应该归自己所有。制图要顺手、写作要有长期归属、信息流要有真正的重要度信号——把这些托付给随时会改规则的平台，不如自己构建。',
    whyP2:
      '于是有了这组产品：每一个都有自己的专属地址、独立运行——任何一个的更新或故障，都不会波及其他产品。慢，但每一步都踩在自己的地基上。',
    philosophyEyebrow: '理念',
    philosophyTitle: '产品理念',
    philosophy: [
      { label: '独立运行', desc: '每个产品独立地址、独立运行，互不牵连，随时可用。' },
      { label: '数据自主', desc: '工具全部在你自己的浏览器里运行；写作内容永久归属作者。' },
      { label: '如实呈现', desc: '没上线的功能不出现、不夸大；中文英文各自完整成文。' },
      { label: '长期维护', desc: '不追热点、不堆功能，做一件是一件，做了就持续维护。' },
    ],
    directionEyebrow: '方向',
    directionTitle: '长期方向',
    directionDesc: '不为规模构建，为长期演进构建。',
    directions: [
      { label: 'Diagram', desc: '让软件工程制图像写文档一样自然。' },
      { label: 'Blog', desc: '长文出版——为十年后的读者排版。' },
      { label: 'Intelligence', desc: '每天读一份值得信任的科技简报。' },
      { label: 'Tools', desc: '常用小工具顺手就能用，全部本地运行。' },
    ],
    // D5（0.13 §7）：无真实联系渠道——整块省略（不发明邮箱/社交/外链）
    // 用户边界审查（2026-09-30）：原「工程原则」与技术栈注脚（ADR/测试计数/
    // Argon2id/Vue·vite-ssg 等）为开发者内容，已按面向用户原则移除。
  },
  notFound: {
    code: '错误 404',
    title: '信号丢失。',
    desc: '这个页面不存在或已被移动。',
  },
  footer: {
    tagline: '独立软件实验室与数字工作平台',
    sitemap: '站点地图',
    ecosystem: '生态',
    connect: '联系',
    planned: 'Status 平台 · 规划中',
    copyright: '独立软件实验室',
  },
}

export type LocaleSchema = typeof zhCN
