<script setup lang="ts">
defineProps<{
  title: string
  meta?: string
  description?: string
  bullets?: string[]
}>()
</script>

<template>
  <article class="card entry-card" v-reveal>
    <h3 class="card-title">{{ title }}</h3>
    <p v-if="meta" class="meta">{{ meta }}</p>
    <p v-if="description" class="entry-description">{{ description }}</p>
    <ul v-if="bullets" class="entry-bullets">
      <li v-for="bullet in bullets" :key="bullet">{{ bullet }}</li>
    </ul>
  </article>
</template>

<style scoped>
.entry-description {
  margin: 0;
}

.entry-bullets {
  margin: 0.5rem 0 0;
  padding-inline-start: 1.25rem;
}
</style>
