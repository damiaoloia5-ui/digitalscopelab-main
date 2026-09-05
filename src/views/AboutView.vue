<script setup lang="ts">
import { ArrowUpRight } from 'lucide-vue-next'

import AppContainer from '@/components/layout/AppContainer.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import { siteConfig, socials } from '@/config/site'

const TECH_STACK = [
  'Vue 3 · TypeScript strict',
  'Vite · vite-ssg 预渲染',
  '原生 CSS 设计系统（Design Tokens）',
  'Vitest · ESLint · Prettier',
  'Nginx · 纯静态部署',
] as const

const ECOSYSTEM = [
  { domain: 'digitalscopelab.com', note: '品牌门户 · 你在这里' },
  { domain: 'diagram.digitalscopelab.com', note: '在线制图平台 · Beta' },
  { domain: 'dev.digitalscopelab.com', note: 'DevPrompt · In Development' },
  { domain: 'blog.digitalscopelab.com', note: '技术博客 · Operational' },
  { domain: 'nav.digitalscopelab.com', note: '个人导航 · Operational' },
  { domain: 'tools.digitalscopelab.com', note: '工具矩阵 · Planned' },
  { domain: 'status.digitalscopelab.com', note: '状态平台 · Planned' },
] as const
</script>

<template>
  <AppContainer>
    <section class="section about">
      <SectionHeader
        eyebrow="The Lab"
        :level="1"
        title="About DigitalScopeLab"
        :description="siteConfig.tagline"
      />

      <div class="about__grid">
        <div class="about__block">
          <h3>这是什么</h3>
          <p>
            DigitalScopeLab 是一间独立软件实验室（Independent Software
            Lab）。主域名承担品牌展示、产品发现与生态连接；每个产品和服务运行在独立的二级域名上，独立开发、独立部署、独立升级、独立故障隔离。
          </p>
          <p>
            当前主力方向：DigitalScope Diagram（在线制图平台，Beta）、DevPrompt（AI 开发辅助工具）与
            Tools 工具矩阵。
          </p>
        </div>

        <div class="about__block">
          <h3>原则</h3>
          <ul class="about__principles">
            <li>
              <span class="mono-label">Independent</span>
              独立开发，小而完整，可持续演进。
            </li>
            <li>
              <span class="mono-label">Configuration Driven</span>
              配置驱动：新增服务只需一条配置，页面自动生成。
            </li>
            <li>
              <span class="mono-label">Build for Extension</span>
              为扩展而建：主站只做 Brand · Discover · Connect。
            </li>
            <li>
              <span class="mono-label">Static First</span>
              静态优先：能不引入后端就不引入，架构接缝先行。
            </li>
          </ul>
        </div>

        <div class="about__block">
          <h3>技术栈</h3>
          <ul class="about__stack">
            <li v-for="item in TECH_STACK" :key="item">
              <span class="mono-label">+</span>
              {{ item }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section about__eco" aria-label="Ecosystem">
      <SectionHeader
        eyebrow="Ecosystem"
        title="域名生态"
        description="主站与各子服务的关系：总站不 import 子项目代码，对子产品的认知只来自配置（未来来自 API）。"
      />
      <ul class="about__domains">
        <li v-for="item in ECOSYSTEM" :key="item.domain" class="about__domain">
          <span class="mono-label about__domain-name">{{ item.domain }}</span>
          <span class="about__domain-note">{{ item.note }}</span>
        </li>
      </ul>
    </section>

    <section class="section about__contact" aria-label="Contact">
      <SectionHeader eyebrow="Contact" title="联系" description="通过 GitHub 找到我。" />
      <a :href="socials.github" class="about__github" target="_blank" rel="noopener noreferrer">
        github.com/digitalscopelab
        <ArrowUpRight :size="16" aria-hidden="true" />
      </a>
    </section>
  </AppContainer>
</template>

<style scoped>
.about__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.about__block {
  display: grid;
  gap: var(--space-3);
  align-content: start;
}

.about__block p {
  color: var(--text-secondary);
  font-size: var(--fs-body-s);
}

.about__principles {
  display: grid;
  gap: var(--space-3);
}

.about__principles li {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about__principles .mono-label {
  color: var(--accent);
  flex-shrink: 0;
}

.about__stack {
  display: grid;
  gap: var(--space-2);
}

.about__stack li {
  display: flex;
  gap: var(--space-2);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about__stack .mono-label {
  color: var(--accent);
}

.about__domains {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-2);
}

.about__domain {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  background: var(--bg-elevated);
}

.about__domain-name {
  color: var(--accent);
}

.about__domain-note {
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about__github {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: var(--fs-body-s);
  color: var(--text-primary);
  transition:
    border-color var(--dur-fast) var(--ease),
    color var(--dur-fast) var(--ease);
}

.about__github:hover {
  border-color: var(--accent);
  color: var(--accent);
}

@media (min-width: 1024px) {
  .about__grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .about__domains {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
