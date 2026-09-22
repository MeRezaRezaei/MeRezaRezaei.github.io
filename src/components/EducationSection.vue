<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { education } from '../data/resume'
</script>

<template>
  <SectionShell id="education" title="Education & Certifications">
    <EntryCard
      v-for="entry in education"
      :key="entry.title"
      :title="entry.title"
      :meta="[entry.institution, entry.period, entry.detail].filter(Boolean).join(' | ')"
      :description="entry.description"
      :bullets="entry.items"
    />
  </SectionShell>
</template>