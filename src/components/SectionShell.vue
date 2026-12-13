<script setup lang="ts">
defineProps<{
  id: string
  title: string
  index?: string
}>()
</script>

<template>
  <section :id="id" class="section" v-reveal>
    <p v-if="index" class="section-eyebrow" aria-hidden="true">{{ index }}</p>
    <h2 class="section-title">{{ title }}</h2>
    <slot />
  </section>
</template>
