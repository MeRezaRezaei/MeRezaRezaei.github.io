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

function printResume(): void {
  window.print?.()
}
</script>

<template>
  <footer id="contact" class="site-footer" role="contentinfo">
    <p class="footer-contact-line">
      {{ content.ui.contactLabel }}:
      <a class="footer-email" :href="`mailto:${contact.email}`">{{ contact.email }}</a>
    </p>
    <button type="button" class="footer-print" @click="printResume">
      {{ content.ui.printResume }}
    </button>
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

.footer-email {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--accent-dark);
  overflow-wrap: anywhere;
}

.footer-print {
  margin-top: 1.1rem;
  font: inherit;
  font-weight: 700;
  min-height: 48px;
  padding: 0.7rem 1.5rem;
  color: var(--on-accent);
  background: var(--accent);
  border: 2px solid var(--accent);
  border-radius: 8px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.footer-print:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lift);
}

.freshness-line {
  margin-top: 0.9rem;
  font-size: 0.85rem;
}

@media print {
  .footer-print {
    display: none !important;
  }
}
</style>
