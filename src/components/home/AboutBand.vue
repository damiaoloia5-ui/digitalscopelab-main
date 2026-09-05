<script setup lang="ts">
const PRINCIPLES = [
  {
    label: 'Independent',
    title: '独立开发',
    description: '单人实验室，独立决策 —— 小而完整，可持续演进，不追逐规模。',
  },
  {
    label: 'Configuration Driven',
    title: '配置驱动',
    description: '新增一个服务只需一条配置，页面自动生成 —— 数据与展示彻底分离。',
  },
  {
    label: 'Build for Extension',
    title: '为扩展而建',
    description: '主站只做 Brand · Discover · Connect，服务在子域名独立运行、独立故障隔离。',
  },
] as const
</script>

<template>
  <section class="about-band">
    <div class="container about-band__inner reveal">
      <p class="mono-label about-band__eyebrow">◆ About the Lab</p>
      <div class="about-band__grid">
        <div v-for="principle in PRINCIPLES" :key="principle.label" class="about-band__item">
          <p class="mono-label about-band__label">{{ principle.label }}</p>
          <h3 class="about-band__title">{{ principle.title }}</h3>
          <p class="about-band__desc">{{ principle.description }}</p>
        </div>
      </div>
      <div class="about-band__cta">
        <BaseButton variant="secondary" to="/about">About the Lab →</BaseButton>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-band {
  background: var(--bg-subtle);
  border-block: 1px solid var(--border);
}

.about-band__inner {
  display: grid;
  gap: var(--space-8);
  padding-block: var(--section-pad);
}

.about-band__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-8);
}

.about-band__label {
  color: var(--accent);
}

.about-band__title {
  margin-top: var(--space-2);
}

.about-band__desc {
  margin-top: var(--space-2);
  font-size: var(--fs-body-s);
  color: var(--text-secondary);
}

.about-band__cta {
  justify-self: start;
}

@media (min-width: 768px) {
  .about-band__grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
