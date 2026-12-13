<script setup lang="ts">
import { computed } from 'vue'
import { useResumeContent } from '../i18n'
import { contact } from '../data/resume'
import { scrollToId } from '../lib/scroll'

const content = useResumeContent()

const mailHref = computed(
  () => `mailto:${contact.email}?subject=${encodeURIComponent(content.value.ui.mapInteract)}`,
)

function go(id: string): void {
  scrollToId(id)
}
</script>

<template>
  <section id="map" class="sitemap" v-reveal :aria-label="content.ui.mapTitle">
    <h2 class="visually-hidden">{{ content.ui.mapTitle }}</h2>
    <div class="map-flow">
      <button type="button" class="map-node" @click="go('top')">{{ content.ui.mapYou }}</button>
      <svg class="map-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      <button type="button" class="map-node" @click="go('paths')">{{ content.ui.mapWorld }}</button>
      <svg class="map-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      <button type="button" class="map-node" @click="go('paths')">{{ content.ui.mapNeed }}</button>
      <svg class="map-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      <button type="button" class="map-node" @click="go('evidence')">{{ content.ui.mapProof }}</button>
      <svg class="map-arrow" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
      <a class="map-node map-node--cta" :href="mailHref">{{ content.ui.mapInteract }}</a>
    </div>
  </section>
</template>

<style scoped>
.sitemap {
  min-height: 100%;
  display: flex;
  align-items: center;
  margin-top: 0;
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.map-flow {
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.7rem;
  padding: 1.8rem 1.5rem;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.map-node {
  font: inherit;
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.98rem;
  font-weight: 600;
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  padding: 0.8rem 1.35rem;
  color: var(--text);
  background: var(--chip-bg);
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    background-color 0.2s ease;
}

.map-node:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  color: var(--accent-dark);
}

.map-node--cta {
  color: var(--on-accent);
  background: var(--accent);
  border-color: var(--accent);
}

.map-node--cta:hover {
  color: var(--on-accent);
  filter: brightness(1.08);
}

.map-arrow {
  flex-shrink: 0;
  color: var(--accent);
}

:global(html[dir='rtl']) .map-arrow {
  transform: scaleX(-1);
}

@media (max-width: 640px) {
  .map-arrow {
    transform: rotate(90deg);
  }

  :global(html[dir='rtl']) .map-arrow {
    transform: rotate(90deg) scaleX(-1);
  }
}
</style>
