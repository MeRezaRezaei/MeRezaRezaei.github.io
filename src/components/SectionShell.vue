<script setup lang="ts">
import { computed } from 'vue'
import { PERSONA_HIGHLIGHTS, usePersona } from '../lib/persona'

const props = defineProps<{
  id: string
  title: string
  index?: string
  question?: string
}>()

const { activePersona } = usePersona()

const highlighted = computed(
  () =>
    activePersona.value !== null &&
    PERSONA_HIGHLIGHTS[activePersona.value].includes(props.id),
)
const dimmed = computed(() => activePersona.value !== null && !highlighted.value)
</script>

<template>
  <section
    :id="id"
    class="section"
    :class="{ 'section--matched': highlighted, 'section--dimmed': dimmed }"
    v-reveal
  >
    <p v-if="index" class="section-eyebrow" aria-hidden="true">{{ index }}</p>
    <h2 class="section-title">{{ title }}</h2>
    <p v-if="question" class="section-question">{{ question }}</p>
    <slot />
  </section>
</template>
