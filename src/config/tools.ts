import type { ToolGroup, ToolItem } from '@/types'

/**
 * Developer tools matrix (PRODUCT_PLAN §4.5 — groups planned in the brief).
 * All entries are in development until the tools platform goes live; none
 * carries a fake URL.
 */
export const toolGroups: readonly ToolGroup[] = Object.freeze([
  { id: 'sql', label: 'SQL Tools', description: 'SQL 格式化、校验与分析。' },
  { id: 'json', label: 'JSON Tools', description: 'JSON 格式化、校验与转换。' },
  { id: 'encoding', label: 'Encoding Tools', description: 'Base64、URL、哈希等编解码。' },
  { id: 'developer', label: 'Developer Tools', description: '正则、时间戳、CRON 等开发常用工具。' },
  { id: 'ai', label: 'AI Tools', description: '提示词与 AI 辅助工具。' },
  { id: 'text', label: 'Text Tools', description: '文本处理与转换。' },
  { id: 'network', label: 'Network Tools', description: 'IP、DNS 与网络诊断。' },
  { id: 'image', label: 'Image Tools', description: '图片压缩与格式转换。' },
])

export const tools: readonly ToolItem[] = Object.freeze([
  {
    id: 'sql-formatter',
    name: 'SQL Formatter',
    group: 'sql',
    status: 'development',
    tagline: 'SQL 格式化与美化',
  },
  {
    id: 'sql-to-er',
    name: 'SQL → ER Preview',
    group: 'sql',
    status: 'development',
    tagline: '由 DDL 生成 ER 预览图',
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    group: 'json',
    status: 'development',
    tagline: 'JSON 格式化、压缩与校验',
  },
  {
    id: 'json-to-ts',
    name: 'JSON → TypeScript',
    group: 'json',
    status: 'development',
    tagline: '由 JSON 生成 TS 类型',
  },
  {
    id: 'base64-codec',
    name: 'Base64 Codec',
    group: 'encoding',
    status: 'development',
    tagline: 'Base64 编码与解码',
  },
  {
    id: 'url-codec',
    name: 'URL Codec',
    group: 'encoding',
    status: 'development',
    tagline: 'URL 编码与解码',
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    group: 'encoding',
    status: 'development',
    tagline: 'MD5 / SHA 系列哈希',
  },
  {
    id: 'regex-tester',
    name: 'Regex Tester',
    group: 'developer',
    status: 'development',
    tagline: '正则表达式测试台',
  },
  {
    id: 'timestamp-conv',
    name: 'Timestamp Converter',
    group: 'developer',
    status: 'development',
    tagline: 'Unix 时间戳转换',
  },
  {
    id: 'cron-parser',
    name: 'Cron Parser',
    group: 'developer',
    status: 'development',
    tagline: 'CRON 表达式解析',
  },
  {
    id: 'prompt-library',
    name: 'Prompt Library',
    group: 'ai',
    status: 'development',
    tagline: '常用提示词模板库',
  },
  {
    id: 'text-diff',
    name: 'Text Diff',
    group: 'text',
    status: 'development',
    tagline: '文本差异对比',
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    group: 'text',
    status: 'development',
    tagline: '命名风格转换',
  },
  {
    id: 'ip-toolkit',
    name: 'IP Toolkit',
    group: 'network',
    status: 'development',
    tagline: 'IP 查询与子网计算',
  },
  {
    id: 'ua-parser',
    name: 'UA Parser',
    group: 'network',
    status: 'development',
    tagline: 'User-Agent 解析',
  },
  {
    id: 'image-compressor',
    name: 'Image Compressor',
    group: 'image',
    status: 'development',
    tagline: '本地图片压缩',
  },
])
