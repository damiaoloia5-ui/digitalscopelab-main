<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import UpdateItem from '@/components/updates/UpdateItem.vue'
import { useEcosystem } from '@/services/provider'
import { useI18n } from '@/locales'
import { getUpdates } from '@/services/provider'
import { latestUpdates } from '@/utils/collection'

const ecosystem = useEcosystem()

const updateList = await getUpdates()

const { t } = useI18n()

const entries = latestUpdates(updateList, updateList.length)

// Phase 6.2.5：服务名映射切到 ecosystem（services 模型已收编）。
// 历史条目可能引用非生态成员（如 devprompt 内部工具）——查不到则不显示标签。
const nameOf = (serviceId?: string) => ecosystem.find((entry) => entry.id === serviceId)?.shortName
</script>

<template>
  <div class="updates">
    <section class="section updates__intro">
      <SectionHeader
        :eyebrow="t.updatesPage.eyebrow"
        :title="t.updatesPage.title"
        :description="t.updatesPage.desc"
        :level="1"
      />
    </section>

    <section class="section" :aria-label="t.updatesPage.timeline">
      <ol class="updates__timeline">
        <UpdateItem
          v-for="entry in entries"
          :key="entry.id"
          :entry="entry"
          :service-name="nameOf(entry.serviceId)"
        />
      </ol>
    </section>
  </div>
</template>
