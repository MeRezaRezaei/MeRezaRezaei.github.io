<script setup lang="ts">
import { computed } from 'vue'
import { PERSONA_HIGHLIGHTS, usePersona } from '../lib/persona'
import { RESUME_STRUCTURE } from '../dto/structure'
import { useResumeContent } from '../i18n'

const props = defineProps<{
  id: string
  title: string
  index?: string
  question?: string
}>()

const content = useResumeContent()
const structure = RESUME_STRUCTURE.find((section) => section.id === props.id)
const resolvedIndex = computed(() => props.index ?? structure?.index)
const resolvedQuestion = computed(
  () =>
    props.question ??
    (structure
      ? (content.value.ui as unknown as Record<string, string>)[structure.questionKey]
      : undefined),
)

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
    <p v-if="resolvedIndex" class="section-eyebrow" aria-hidden="true">{{ resolvedIndex }}</p>
    <h2 class="section-title">{{ title }}</h2>
    <p v-if="resolvedQuestion" class="section-question">{{ resolvedQuestion }}</p>
    <slot />
  </section>
</template>
