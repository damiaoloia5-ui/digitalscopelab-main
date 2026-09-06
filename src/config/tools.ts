import type { ToolGroup, ToolItem } from '@/types'

/**
 * Developer tools matrix — group labels/descriptions and tool taglines are
 * localized; tool names stay English (product-style names). All entries are
 * in development until the tools platform goes live; none carries a fake URL.
 */
export const toolGroups: readonly ToolGroup[] = Object.freeze([
  {
    id: 'sql',
    label: { zhCN: 'SQL 工具', enUS: 'SQL Tools' },
    description: {
      zhCN: 'SQL 格式化、校验与分析。',
      enUS: 'SQL formatting, validation, and analysis.',
    },
  },
  {
    id: 'json',
    label: { zhCN: 'JSON 工具', enUS: 'JSON Tools' },
    description: {
      zhCN: 'JSON 格式化、校验与转换。',
      enUS: 'JSON formatting, validation, and conversion.',
    },
  },
  {
    id: 'encoding',
    label: { zhCN: '编码工具', enUS: 'Encoding Tools' },
    description: { zhCN: 'Base64、URL、哈希等编解码。', enUS: 'Base64, URL, and hash encoding.' },
  },
  {
    id: 'developer',
    label: { zhCN: '开发者工具', enUS: 'Developer Tools' },
    description: {
      zhCN: '正则、时间戳、CRON 等开发常用工具。',
      enUS: 'Regex, timestamps, cron, and other daily utilities.',
    },
  },
  {
    id: 'ai',
    label: { zhCN: 'AI 工具', enUS: 'AI Tools' },
    description: { zhCN: '提示词与 AI 辅助工具。', enUS: 'Prompt and AI-assisted utilities.' },
  },
  {
    id: 'text',
    label: { zhCN: '文本工具', enUS: 'Text Tools' },
    description: { zhCN: '文本处理与转换。', enUS: 'Text processing and conversion.' },
  },
  {
    id: 'network',
    label: { zhCN: '网络工具', enUS: 'Network Tools' },
    description: { zhCN: 'IP、DNS 与网络诊断。', enUS: 'IP, DNS, and network diagnostics.' },
  },
  {
    id: 'image',
    label: { zhCN: '图片工具', enUS: 'Image Tools' },
    description: { zhCN: '图片压缩与格式转换。', enUS: 'Image compression and format conversion.' },
  },
])

// Phase 8C：工具矩阵全部处于 development —— 公开站隐藏（visibility HIDDEN）
export const tools: readonly ToolItem[] = Object.freeze([
  {
    id: 'sql-formatter',
    name: 'SQL Formatter',
    group: 'sql',
    status: 'development',
    tagline: { zhCN: 'SQL 格式化与美化', enUS: 'Format and beautify SQL' },
  },
  {
    id: 'sql-to-er',
    name: 'SQL → ER Preview',
    group: 'sql',
    status: 'development',
    tagline: { zhCN: '由 DDL 生成 ER 预览图', enUS: 'Generate ER previews from DDL' },
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    group: 'json',
    status: 'development',
    tagline: { zhCN: 'JSON 格式化、压缩与校验', enUS: 'Format, minify, and validate JSON' },
  },
  {
    id: 'json-to-ts',
    name: 'JSON → TypeScript',
    group: 'json',
    status: 'development',
    tagline: { zhCN: '由 JSON 生成 TS 类型', enUS: 'Generate TypeScript types from JSON' },
  },
  {
    id: 'base64-codec',
    name: 'Base64 Codec',
    group: 'encoding',
    status: 'development',
    tagline: { zhCN: 'Base64 编码与解码', enUS: 'Base64 encode and decode' },
  },
  {
    id: 'url-codec',
    name: 'URL Codec',
    group: 'encoding',
    status: 'development',
    tagline: { zhCN: 'URL 编码与解码', enUS: 'URL encode and decode' },
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    group: 'encoding',
    status: 'development',
    tagline: { zhCN: 'MD5 / SHA 系列哈希', enUS: 'MD5 / SHA family hashing' },
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    group: 'developer',
    status: 'development',
    tagline: { zhCN: '正则表达式测试台', enUS: 'Regular expression test bench' },
  },
  {
    id: 'timestamp-conv',
    name: 'Timestamp Converter',
    group: 'developer',
    status: 'development',
    tagline: { zhCN: 'Unix 时间戳转换', enUS: 'Unix timestamp conversion' },
  },
  {
    id: 'cron-parser',
    name: 'Cron Parser',
    group: 'developer',
    status: 'development',
    tagline: { zhCN: 'CRON 表达式解析', enUS: 'Cron expression parsing' },
  },
  {
    id: 'prompt-library',
    name: 'Prompt Library',
    group: 'ai',
    status: 'development',
    tagline: { zhCN: '常用提示词模板库', enUS: 'Reusable prompt template library' },
  },
  {
    id: 'text-diff',
    name: 'Text Diff',
    group: 'text',
    status: 'development',
    tagline: { zhCN: '文本差异对比', enUS: 'Side-by-side text diff' },
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    group: 'text',
    status: 'development',
    tagline: { zhCN: '命名风格转换', enUS: 'Identifier case conversion' },
  },
  {
    id: 'ip-toolkit',
    name: 'IP Toolkit',
    group: 'network',
    status: 'development',
    tagline: { zhCN: 'IP 查询与子网计算', enUS: 'IP lookup and subnet math' },
  },
  {
    id: 'ua-parser',
    name: 'UA Parser',
    group: 'network',
    status: 'development',
    tagline: { zhCN: 'User-Agent 解析', enUS: 'User-Agent parsing' },
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    group: 'image',
    status: 'development',
    tagline: { zhCN: '本地图片压缩', enUS: 'Local image compression' },
  },
]).map((tool) => ({ ...tool, visibility: 'HIDDEN' as const }) as ToolItem)
