<script setup lang="ts">
import { contact, live } from '../data/resume'
</script>

<template>
  <footer class="site-footer" role="contentinfo">
    <p>
      Contact:
      <a :href="`mailto:${contact.email}`">{{ contact.email }}</a>
    </p>
    <p v-if="live.fetchedAtFormatted" class="freshness-line">
      Data refreshed from live sources: {{ live.fetchedAtFormatted }}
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