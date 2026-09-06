#!/usr/bin/env node
/**
 * 内容导出工具（Ecosystem v1 / Phase 4，ADR-22 接缝配套）：
 * 把 src/config 的产品矩阵/工具/更新日志导出为 JSON（stdout），
 * 供 DigitalScope Admin 的 Main CMS 初始导入使用。
 * 契约：Main 的内容交换格式是这份 JSON 快照（跨仓只走数据，不走代码）；
 * 品牌名（name）与技术标签（tags）刻意不本地化，与站内类型定义一致。
 */
import { build } from "esbuild";
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const entry = path.resolve("scripts/.export-content-entry.ts");
const outfile = path.resolve("scripts/.export-content-bundle.mjs");

await writeFile(
  entry,
  `import { services } from '../src/config/services'
import { toolGroups, tools } from '../src/config/tools'
import { updates } from '../src/config/updates'

const payload = {
  services: services.map((service) => ({
    id: service.id,
    name: service.name,
    shortName: service.shortName ?? null,
    tagline: service.tagline,
    description: service.description,
    url: service.url ?? null,
    category: service.category,
    status: service.status,
    version: service.version ?? null,
    tags: service.tags ?? null,
    icon: service.icon ?? null,
    links: service.links ?? null,
    featured: service.featured ?? false,
    visibility: service.visibility ?? 'PUBLIC',
    highlights: service.highlights ?? null,
    since: service.since ?? null,
    order: service.order ?? 0,
  })),
  toolGroups: toolGroups.map((group) => ({ id: group.id, label: group.label, description: group.description })),
  tools: tools.map((tool) => ({ id: tool.id, groupId: tool.group, name: tool.name, status: tool.status, tagline: tool.tagline, visibility: tool.visibility ?? 'PUBLIC' })),
  updates: updates.map((update) => ({
    id: update.id,
    date: update.date,
    type: update.type,
    title: update.title,
    summary: update.summary,
    serviceId: update.serviceId ?? null,
    version: update.version ?? null,
    url: update.url ?? null,
  })),
}

console.log(JSON.stringify(payload, null, 2))
`,
  "utf8",
);

await build({
  entryPoints: [entry],
  bundle: true,
  format: "esm",
  platform: "node",
  outfile,
  logLevel: "silent",
});

await import(pathToFileURL(outfile).href);

// 清理临时构建产物（Windows 下模块句柄释放有延迟，失败不影响导出结果）
try {
  const { rm } = await import("node:fs/promises");
  await rm(entry, { force: true, maxRetries: 3, recursive: true });
  await rm(outfile, { force: true, maxRetries: 3, recursive: true });
} catch {
  // 保留临时文件，无碍
}
