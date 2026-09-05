<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import UpdateItem from '@/components/updates/UpdateItem.vue'
import { useI18n } from '@/locales'
import { getServices, getUpdates } from '@/services/provider'
import { latestUpdates } from '@/utils/collection'

const [updateList, serviceList] = await Promise.all([getUpdates(), getServices()])

const { t } = useI18n()

const entries = latestUpdates(updateList, updateList.length)

const nameOf = (serviceId?: string) =>
  serviceList.find((service) => service.id === serviceId)?.shortName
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
