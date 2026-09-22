<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { experience } from '../data/resume'
</script>

<template>
  <SectionShell id="experience" title="Professional Experience">
    <EntryCard
      v-for="job in experience"
      :key="job.role"
      :title="job.role"
      :meta="[job.company, job.period].filter(Boolean).join(' | ')"
      :description="job.description"
    />
  </SectionShell>
</template>