import { fileURLToPath, URL } from 'node:url'
import type { Plugin } from 'vite'

import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vitest/config'

/**
 * Phase 6.2.3：正文 LCP 字体 preload——构建产物中的 Inter latin 变体 woff2
 * 注入 <link rel="preload">（跨域字体必须带 crossorigin）。仅在 build 生效
 * （transformIndexHtml 于构建 HTML 时调用；vitest 不走该钩子）。
 */
function fontPreload(): Plugin {
  return {
    name: 'dsl-font-preload',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (ctx.bundle === undefined) return html
        const fontFile = Object.keys(ctx.bundle).find(
          (name) =>
            name.startsWith('assets/') && name.endsWith('.woff2') && name.includes('inter-latin'),
        )
        if (fontFile === undefined) return html
        return html.replace(
          '</head>',
          `  <link rel="preload" as="font" type="font/woff2" crossorigin href="/${fontFile}" />\n  </head>`,
        )
      },
    },
  }
}

export default defineConfig({
  plugins: [vue(), fontPreload()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'happy-dom',
    include: ['src/**/*.spec.ts'],
  },
})
