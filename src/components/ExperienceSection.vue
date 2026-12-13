<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="experience" :title="content.ui.experience">
    <EntryCard
      v-for="job in content.experience"
      :key="job.role"
      :title="job.role"
      :meta="[job.company, job.period].filter(Boolean).join(' | ')"
      :description="job.description"
    />
  </SectionShell>
</template>
