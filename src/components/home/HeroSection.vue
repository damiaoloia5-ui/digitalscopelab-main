<script setup lang="ts">
import { ref } from 'vue'

import BaseButton from '@/components/common/BaseButton.vue'
import { useEcosystem } from '@/services/provider'
import { usePointerGlow } from '@/composables/use-pointer-glow'
import { useEcosystemSummary } from '@/composables/useEcosystemSummary'
import { useI18n } from '@/locales'

const { t, lp } = useI18n()

const ecosystem = useEcosystem()

/** 前台视觉轮：hero 光标聚光（仅样式变量；细粒度守卫见 composable） */
const heroEl = ref<HTMLElement | null>(null)
usePointerGlow({ target: heroEl })

/** 双 CTA 之二：阅读博客（生态内真实域名，来自 ecosystem 数据） */
const blogUrl = ecosystem.find((entry) => entry.id === 'blog')?.url ?? undefined

/** 状态行（Phase 6.2.5 唯一口径）：与产品目录页共用 ecosystem 汇总 */
const { line: statusLine } = useEcosystemSummary()

/** 产品碎片图（public 静态资源；动态绑定避免测试环境走 vite asset 转换） */
const FRAGMENTS = {
  diagram: '/brand/frag-diagram.webp',
  blog: '/brand/frag-blog.webp',
  intelligence: '/brand/frag-intel.webp',
} as const
</script>

<template>
  <section ref="heroEl" class="hero">
    <div class="hero__grid" aria-hidden="true" />
    <!-- 光标聚光层：指针处点阵点亮 + 柔光（--mx/--my 由 usePointerGlow 驱动） -->
    <div class="hero__spot" aria-hidden="true" />
    <!-- 常驻环境光晕：慢速漂浮，让首屏持续有生命感（reduced-motion 全局降级） -->
    <div class="hero__orb ambient-drift" aria-hidden="true" />

    <div class="container hero__inner">
      <div class="hero__copy">
        <p class="mono-label hero__eyebrow">{{ t.hero.eyebrow }}</p>
        <h1 class="hero__title reveal" data-reveal="blur">
          {{ t.hero.titleA }}<br />{{ t.hero.titleB }}
        </h1>
        <p class="hero__sub reveal">{{ t.hero.sub }}</p>
        <div class="hero__cta">
          <BaseButton variant="primary" size="lg" :to="lp('/products')">
            {{ t.cta.exploreProducts }}
          </BaseButton>
          <BaseButton v-if="blogUrl" variant="secondary" size="lg" :href="blogUrl">
            {{ t.cta.readBlog }} ↗
          </BaseButton>
        </div>
        <p class="mono-label hero__status">
          <span class="hero__status-dot dot-breathe" aria-hidden="true" />
          {{ statusLine }}
        </p>
      </div>

      <!--
        Phase 6.6.3（Round 2 去板块化）：右侧改为「生态工作台剖面」——
        三个真实界面碎片以坐标角标（corner brackets）+ 编号钉进背景网格，
        无卡片边框、无底板，层叠错落；刻度环保持背景纹样。移动端仅 Diagram。
      -->
      <div class="hero__visual" :aria-label="t.hero.visualLabel" role="group">
        <svg class="hero__reticle" viewBox="0 0 420 420" fill="none" aria-hidden="true">
          <circle cx="210" cy="210" r="150" stroke="var(--border-strong)" stroke-width="1" />
          <circle
            cx="210"
            cy="210"
            r="100"
            stroke="var(--border)"
            stroke-width="1"
            stroke-dasharray="4 6"
          />
          <path
            d="M210 30v40M210 350v40M30 210h40M350 210h40"
            stroke="var(--border-strong)"
            stroke-width="1"
          />
        </svg>

        <figure v-if="ecosystem.some((entry) => entry.id === 'diagram')" class="frag frag--diagram">
          <img
            :src="FRAGMENTS.diagram"
            :alt="t.hero.fragAltDiagram"
            width="640"
            height="191"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          />
          <figcaption class="mono-label" aria-hidden="true">01 · Diagram / ER</figcaption>
        </figure>

        <figure v-if="ecosystem.some((entry) => entry.id === 'blog')" class="frag frag--blog">
          <img
            :src="FRAGMENTS.blog"
            :alt="t.hero.fragAltBlog"
            width="760"
            height="388"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="mono-label" aria-hidden="true">02 · Blog / Article</figcaption>
        </figure>

        <figure
          v-if="ecosystem.some((entry) => entry.id === 'intelligence')"
          class="frag frag--intel"
        >
          <img
            :src="FRAGMENTS.intelligence"
            :alt="t.hero.fragAltIntelligence"
            width="680"
            height="315"
            loading="lazy"
            decoding="async"
          />
          <figcaption class="mono-label" aria-hidden="true">03 · Intel / Signals</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  overflow: hidden;
  padding-block: var(--space-32) var(--space-24);
}

.hero {
  --mx: 50%;
  --my: 32%;
}

.hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(to right, var(--grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%);
}

/* 光标聚光层：指针周围点阵点亮 + 品牌柔光（--mx/--my 默认居中，SSG 安全） */
.hero__spot {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(
      300px circle at var(--mx) var(--my),
      var(--glow-brand, rgb(183 121 31 / 10%)),
      transparent 72%
    ),
    radial-gradient(rgb(25 26 28 / 10%) 1px, transparent 1.4px);
  background-size:
    auto,
    24px 24px;
  -webkit-mask-image: radial-gradient(
    340px circle at var(--mx) var(--my),
    #000 0%,
    transparent 100%
  );
  mask-image: radial-gradient(340px circle at var(--mx) var(--my), #000 0%, transparent 100%);
  /* 指针进入亮起、离开淡出（--spot-o 由 use-pointer-glow 驱动；缺省 0） */
  opacity: var(--spot-o, 0);
  transition: opacity 0.45s var(--ease);
}

/* 常驻环境光晕（.ambient-drift 驱动 14s 漂浮）：品牌色柔光团，
   位于视觉区后上方，z 序低于内容 */
.hero__orb {
  position: absolute;
  top: 8%;
  right: 12%;
  width: clamp(220px, 30vw, 380px);
  aspect-ratio: 1;
  border-radius: 50%;
  pointer-events: none;
  background: radial-gradient(circle, var(--glow-brand, rgb(183 121 31 / 14%)) 0%, transparent 68%);
  filter: blur(6px);
  will-change: transform;
}

.hero__inner {
  position: relative;
  display: grid;
  gap: var(--space-12);
  justify-items: center;
  text-align: center;
}

.hero__copy {
  display: grid;
  gap: var(--space-6);
  justify-items: center;
}

.hero__eyebrow::before {
  content: '◆ ';
  color: var(--accent);
}

.hero__title {
  font-size: var(--fs-display-xl);
  font-weight: 700;
  letter-spacing: -0.03em;
}

.hero__sub {
  max-width: 56ch;
  font-size: var(--fs-body-l);
  color: var(--text-secondary);
}

.hero__cta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.hero__status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-top: var(--space-6);
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  background: var(--bg-elevated);
}

.hero__status-dot {
  width: 7px;
  height: 7px;
  border-radius: var(--radius-full);
  background: var(--status-online);
}

/* ---- 生态剖面（无卡片化：坐标角标 + 编号 + 直接落在背景网格上） ---- */
.hero__visual {
  position: relative;
  display: grid;
  width: 100%;
  max-width: 440px;
}

.hero__reticle {
  position: absolute;
  top: 46%;
  right: -72px;
  width: 300px;
  transform: translateY(-50%);
  opacity: 0.16;
  animation: hero-reticle 120s linear infinite;
}

.frag {
  position: relative;
  margin: 0;
}

.frag img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 2px;
  filter: drop-shadow(0 10px 28px rgb(25 26 28 / 0.14));
}

/* 坐标角标（对角两枚 L 形括线，融入取景/刻度语言） */
.frag::before,
.frag::after {
  content: '';
  position: absolute;
  width: 14px;
  height: 14px;
  pointer-events: none;
}

.frag::before {
  top: -6px;
  left: -7px;
  border-top: 1.5px solid var(--border-strong);
  border-left: 1.5px solid var(--border-strong);
}

.frag::after {
  right: -7px;
  bottom: -6px;
  border-right: 1.5px solid var(--border-strong);
  border-bottom: 1.5px solid var(--border-strong);
}

/* 主碎片（Diagram）角标用品牌色强调 */
.frag--diagram::before {
  border-color: var(--accent);
}

.frag--diagram::after {
  border-color: var(--accent);
}

.frag figcaption {
  position: absolute;
  top: -20px;
  right: 2px;
  font-size: var(--fs-label);
  color: var(--text-tertiary);
  letter-spacing: 0.04em;
}

.frag--diagram {
  z-index: 2;
  width: 96%;
  justify-self: end;
}

.frag--blog {
  z-index: 1;
  width: 72%;
  justify-self: start;
  margin-top: calc(-1 * var(--space-8));
  transform: translateX(-16px) rotate(-1.2deg);
}

.frag--intel {
  z-index: 3;
  width: 60%;
  justify-self: end;
  margin-top: calc(-1 * var(--space-12));
  transform: translateX(20px) rotate(1.2deg);
}

.frag--intel figcaption {
  top: auto;
  bottom: -22px;
  right: auto;
  left: 2px;
}

@media (max-width: 1023px) {
  .hero__visual {
    max-width: 384px;
  }

  .hero__reticle,
  .frag--blog,
  .frag--intel {
    display: none;
  }

  .frag--diagram {
    width: 100%;
    justify-self: center;
  }
}

@media (min-width: 1024px) {
  .hero__inner {
    grid-template-columns: minmax(0, 1.12fr) minmax(0, clamp(300px, 36vw, 440px));
    align-items: center;
    gap: var(--space-16);
    text-align: left;
  }

  .hero__copy {
    justify-items: start;
  }

  .hero__cta {
    justify-content: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero__reticle {
    animation: none;
  }
}

@keyframes hero-reticle {
  to {
    transform: translateY(-50%) rotate(360deg);
  }
}
</style>
