<script setup lang="ts">
import { getCurrentInstance, onBeforeUnmount, onMounted, ref } from 'vue'
import gsap from 'gsap'
import { useResumeContent } from '../i18n'
import { ensureGsapPlugins } from '../lib/gsap'
import { registerDeckGoTo, unregisterDeckGoTo } from '../lib/scroll'

const props = withDefaults(defineProps<{ active?: boolean }>(), { active: true })

const content = useResumeContent()
const containerRef = ref<HTMLElement | null>(null)
const trackRef = ref<HTMLElement | null>(null)

// Count slides synchronously from slot VNodes so dots/arrows render with
// correct bounds on first paint; onMounted re-measures authoritatively.
function countSlotSlides(): number {
  const vnodes = getCurrentInstance()?.slots.default?.() ?? []
  return vnodes.filter((vnode) => {
    const cls = vnode.props?.class
    return typeof cls === 'string' && cls.split(/\s+/).includes('slide')
  }).length
}

const slideCount = ref(countSlotSlides())
const activeIndex = ref(0)

let animating = false
let wheelAccum = 0
let wheelTimer: ReturnType<typeof setTimeout> | undefined
let pointerStart: { x: number; y: number } | null = null

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function isDeckVisible(): boolean {
  // Explicit activation from the app view state (the deck stays mounted
  // while hidden in other views; layout measurement is unreliable there).
  return props.active
}

function syncA11y(): void {
  containerRef.value?.querySelectorAll('.slide').forEach((slide, index) => {
    slide.setAttribute('aria-hidden', index === activeIndex.value ? 'false' : 'true')
  })
}

function applyTransform(animate: boolean): void {
  const track = trackRef.value
  const container = containerRef.value
  if (!track || !container) return
  const step = container.clientWidth || container.getBoundingClientRect().width
  const x = -step * activeIndex.value
  if (animate && !prefersReducedMotion() && step > 0) {
    ensureGsapPlugins()
    try {
      animating = true
      gsap.to(track, {
        x,
        duration: 0.75,
        ease: 'power3.inOut',
        onComplete: () => {
          animating = false
        },
      })
      return
    } catch {
      animating = false
    }
  }
  gsap.set(track, { x })
}

function goTo(index: number): void {
  if (!isDeckVisible()) return
  const target = Math.max(0, Math.min(slideCount.value - 1, index))
  if (target === activeIndex.value) {
    applyTransform(false)
    return
  }
  activeIndex.value = target
  applyTransform(true)
  syncA11y()
}

function next(): void {
  goTo(activeIndex.value + 1)
}

function prev(): void {
  goTo(activeIndex.value - 1)
}

function onKey(event: KeyboardEvent): void {
  if (!isDeckVisible()) return
  const rtl = document.documentElement.dir === 'rtl'
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    if (rtl) prev()
    else next()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    if (rtl) next()
    else prev()
  }
}

function onWheel(event: WheelEvent): void {
  if (!isDeckVisible() || animating) return
  const dominant = Math.abs(event.deltaY) > Math.abs(event.deltaX) ? event.deltaY : event.deltaX
  wheelAccum += dominant
  if (wheelTimer) clearTimeout(wheelTimer)
  wheelTimer = setTimeout(() => {
    wheelAccum = 0
  }, 220)
  if (Math.abs(wheelAccum) < 60) return
  event.preventDefault()
  if (wheelAccum > 0) next()
  else prev()
  wheelAccum = 0
}

function onPointerDown(event: PointerEvent): void {
  pointerStart = { x: event.clientX, y: event.clientY }
}

function onPointerUp(event: PointerEvent): void {
  if (!pointerStart || !isDeckVisible()) {
    pointerStart = null
    return
  }
  const dx = event.clientX - pointerStart.x
  const dy = event.clientY - pointerStart.y
  pointerStart = null
  if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return
  if (dx < 0) next()
  else prev()
}

function onResize(): void {
  if (isDeckVisible()) applyTransform(false)
}

onMounted(() => {
  const slides = containerRef.value?.querySelectorAll('.slide') ?? []
  slideCount.value = slides.length
  slides.forEach((slide, index) => {
    ;(slide as HTMLElement).dataset.slideIndex = String(index)
  })
  syncA11y()
  registerDeckGoTo(goTo)
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
  containerRef.value?.addEventListener('wheel', onWheel, { passive: false })
})

onBeforeUnmount(() => {
  unregisterDeckGoTo(goTo)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  containerRef.value?.removeEventListener('wheel', onWheel)
  if (wheelTimer) clearTimeout(wheelTimer)
})
</script>

<template>
  <main
    ref="containerRef"
    class="deck"
    dir="ltr"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
    @pointercancel="pointerStart = null"
  >
    <div ref="trackRef" class="deck-track">
      <slot />
    </div>
    <button
      type="button"
      class="deck-arrow deck-prev"
      :disabled="activeIndex === 0"
      :aria-label="content.ui.slidePrev"
      @click="prev"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
    </button>
    <button
      type="button"
      class="deck-arrow deck-next"
      :disabled="activeIndex >= slideCount - 1"
      :aria-label="content.ui.slideNext"
      @click="next"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
    </button>
    <div class="deck-dots" role="group" :aria-label="content.ui.slideTo">
      <button
        v-for="index in slideCount"
        :key="index"
        type="button"
        class="deck-dot"
        :class="{ active: activeIndex === index - 1 }"
        :aria-label="`${content.ui.slideTo} ${index}`"
        :aria-current="activeIndex === index - 1"
        @click="goTo(index - 1)"
      >
        <span class="deck-dot-pip" />
      </button>
    </div>
  </main>
</template>

<style scoped>
.deck {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}

.deck-track {
  display: flex;
  height: 100%;
  will-change: transform;
}

.deck :deep(.slide) {
  width: 100%;
  height: 100%;
  flex-shrink: 0;
  overflow: hidden;
  display: flex;
}

.deck :deep(.slide-scroll) {
  flex: 1;
  min-height: 0;
  width: 100%;
  overflow-y: auto;
  overflow-x: hidden;
  scrollbar-width: none;
  padding: 1.25rem clamp(1rem, 3vw, 2.5rem) 4.5rem;
}

.deck :deep(.slide-scroll::-webkit-scrollbar) {
  display: none;
}

.deck :deep(.section) {
  margin-top: 0.75rem;
}

.deck :deep(.site-header) {
  margin: 0;
}

.deck-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 5;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  color: var(--text);
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    opacity 0.2s ease,
    transform 0.2s ease;
}

.deck-arrow:hover:not(:disabled) {
  border-color: var(--accent);
  transform: translateY(-50%) scale(1.06);
}

.deck-arrow:disabled {
  opacity: 0.35;
  cursor: default;
}

.deck-prev {
  left: 0.9rem;
}

.deck-next {
  right: 0.9rem;
}

:global(html[dir='rtl'] .deck-prev svg),
:global(html[dir='rtl'] .deck-next svg) {
  transform: scaleX(-1);
}

.deck-dots {
  position: absolute;
  bottom: 0.6rem;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: flex;
  gap: 0.15rem;
  padding: 0 0.5rem;
  background: color-mix(in srgb, var(--surface) 85%, transparent);
  border: 2px solid var(--border);
  border-radius: 999px;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.deck-dot {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  background: transparent;
  border: 0;
  cursor: pointer;
}

.deck-dot-pip {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--text-muted);
  opacity: 0.55;
  transition:
    transform 0.25s ease,
    background-color 0.25s ease,
    opacity 0.25s ease;
}

.deck-dot.active .deck-dot-pip {
  background: var(--accent);
  opacity: 1;
  transform: scale(1.35);
}

@media (max-width: 560px) {
  .deck-arrow {
    width: 44px;
    height: 44px;
  }

  .deck-prev {
    left: 0.45rem;
  }

  .deck-next {
    right: 0.45rem;
  }
}
</style>
