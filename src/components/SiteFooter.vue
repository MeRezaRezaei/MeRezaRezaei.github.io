<script setup lang="ts">
import { computed } from 'vue'
import { contact, formatDateLocalized, live } from '../data/resume'
import { useLocale, useResumeContent } from '../i18n'

const content = useResumeContent()
const { locale } = useLocale()

const refreshedLabel = computed(() => {
  const formatted = live.fetchedAtFormatted
  if (!formatted) return null
  return `${content.value.ui.dataRefreshed}: ${formatDateLocalized(formatted, locale.value) ?? formatted}`
})
</script>

<template>
  <footer id="contact" class="site-footer" role="contentinfo">
    <p>
      {{ content.ui.contactLabel }}:
      <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
    </p>
    <p v-if="refreshedLabel" class="freshness-line">
      {{ refreshedLabel }}
    </p>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 3rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--border);
  text-align: center;
  color: var(--text-muted);
}

.site-footer p {
  margin: 0;
}
</style>
