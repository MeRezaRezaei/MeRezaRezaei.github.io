<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="education" index="08" :title="content.ui.education" :question="content.ui.qEducation">
    <div class="education-grid">
      <EntryCard
        v-for="entry in content.education"
        :key="entry.title"
        :title="entry.title"
        :meta="[entry.institution, entry.period, entry.detail].filter(Boolean).join(' | ')"
        :description="entry.description"
        :bullets="entry.items"
      />
    </div>
  </SectionShell>
</template>

<style scoped>
.education-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.education-grid .card {
  margin-bottom: 0;
}

@media (max-width: 760px) {
  .education-grid {
    grid-template-columns: 1fr;
  }
}
</style>
