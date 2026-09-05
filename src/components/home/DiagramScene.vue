<script setup lang="ts">
// Static SVG scene: relational ER entities + a Chen-notation relationship
// diamond — a compact visual summary of DigitalScope Diagram's scope.
// The in-scene labels (USERS / ORDERS / places / export()) depict the product's
// own English UI, like a screenshot, and stay as-is in both languages;
// only the accessible label is localized.
import { useI18n } from '@/locales'

const { t } = useI18n()
</script>

<template>
  <svg
    class="diagram-scene"
    viewBox="0 0 640 420"
    fill="none"
    role="img"
    :aria-label="t.a11y.diagramScene"
  >
    <!-- canvas -->
    <rect
      x="1"
      y="1"
      width="638"
      height="418"
      rx="10"
      fill="var(--bg-elevated)"
      stroke="var(--border)"
    />

    <!-- canvas grid -->
    <g stroke="var(--grid-line)">
      <path v-for="x in 12" :key="`gx${x}`" :d="`M${x * 50} 20V400`" />
      <path v-for="y in 7" :key="`gy${y}`" :d="`M20 ${y * 50}H620`" />
    </g>

    <!-- corner ticks -->
    <g stroke="var(--border-strong)" stroke-width="1.5">
      <path d="M16 28v-12h12M624 16h12v12M16 392v12h12M636 404h-12" fill="none" />
    </g>

    <!-- entity: USERS -->
    <g>
      <rect
        x="48"
        y="60"
        width="150"
        height="110"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
      />
      <path d="M48 88h150" stroke="var(--border-strong)" />
      <rect x="48" y="60" width="150" height="28" rx="6" fill="var(--accent-subtle)" />
      <rect x="48" y="74" width="150" height="14" fill="var(--bg-elevated)" />
      <text x="123" y="79" text-anchor="middle" class="diagram-scene__title">USERS</text>
      <g class="diagram-scene__rows">
        <text x="62" y="112">id bigint PK</text>
        <text x="62" y="134">email varchar</text>
        <text x="62" y="156">created_at ts</text>
      </g>
    </g>

    <!-- entity: ORDERS -->
    <g>
      <rect
        x="48"
        y="240"
        width="150"
        height="110"
        rx="6"
        fill="var(--bg-elevated)"
        stroke="var(--border-strong)"
      />
      <path d="M48 268h150" stroke="var(--border-strong)" />
      <rect x="48" y="240" width="150" height="28" rx="6" fill="var(--accent-subtle)" />
      <rect x="48" y="254" width="150" height="14" fill="var(--bg-elevated)" />
      <text x="123" y="259" text-anchor="middle" class="diagram-scene__title">ORDERS</text>
      <g class="diagram-scene__rows">
        <text x="62" y="292">id bigint PK</text>
        <text x="62" y="314">user_id FK</text>
        <text x="62" y="336">total decimal</text>
      </g>
    </g>

    <!-- chen relationship diamond -->
    <polygon
      points="430,160 500,215 430,270 360,215"
      fill="var(--bg-elevated)"
      stroke="var(--accent)"
      stroke-width="1.5"
    />
    <text x="430" y="220" text-anchor="middle" class="diagram-scene__title">places</text>

    <!-- connectors -->
    <g stroke="var(--border-strong)" stroke-width="1.5">
      <path d="M198 115h60l40 100" fill="none" />
      <path d="M198 295h60l40-80" fill="none" />
    </g>
    <g fill="var(--accent)">
      <circle cx="258" cy="115" r="3" />
      <circle cx="258" cy="295" r="3" />
      <circle cx="360" cy="215" r="3" />
    </g>

    <!-- export node -->
    <g>
      <rect
        x="470"
        y="300"
        width="120"
        height="42"
        rx="21"
        fill="var(--bg-subtle)"
        stroke="var(--border-strong)"
      />
      <text x="530" y="326" text-anchor="middle" class="diagram-scene__rows">export()</text>
      <path d="M430 270l60 30" stroke="var(--border-strong)" stroke-width="1.5" />
    </g>

    <!-- readout -->
    <text x="620" y="46" text-anchor="end" class="diagram-scene__readout">
      ER · CHEN · FLOW · UML
    </text>
    <text x="24" y="404" class="diagram-scene__readout">x:0128 y:0064</text>
  </svg>
</template>

<style scoped>
.diagram-scene {
  width: 100%;
  height: auto;
}

.diagram-scene__title {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  fill: var(--accent);
}

.diagram-scene__rows text {
  font-family: var(--font-mono);
  font-size: 10px;
  fill: var(--text-secondary);
}

.diagram-scene__readout {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.1em;
  fill: var(--text-tertiary);
}
</style>
