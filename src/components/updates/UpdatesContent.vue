<script setup lang="ts">
import SectionHeader from '@/components/common/SectionHeader.vue'
import UpdateItem from '@/components/updates/UpdateItem.vue'
import { getServices, getUpdates } from '@/services/provider'
import { latestUpdates } from '@/utils/collection'

const [updateList, serviceList] = await Promise.all([getUpdates(), getServices()])

const entries = latestUpdates(updateList, updateList.length)

const nameOf = (serviceId?: string) =>
  serviceList.find((service) => service.id === serviceId)?.shortName
</script>

<template>
  <div class="updates">
    <section class="section updates__intro">
      <SectionHeader
        eyebrow="Lab Journal"
        :level="1"
        title="Updates"
        description="产品发布、里程碑与公告 —— 实验室的运行记录。更新动态与各产品的 changelog 同源。"
      />
    </section>

    <section class="section" aria-label="Timeline">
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
