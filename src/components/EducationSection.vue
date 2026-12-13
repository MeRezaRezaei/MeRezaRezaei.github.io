<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="education" :title="content.ui.education">
    <EntryCard
      v-for="entry in content.education"
      :key="entry.title"
      :title="entry.title"
      :meta="[entry.institution, entry.period, entry.detail].filter(Boolean).join(' | ')"
      :description="entry.description"
      :bullets="entry.items"
    />
  </SectionShell>
</template>
