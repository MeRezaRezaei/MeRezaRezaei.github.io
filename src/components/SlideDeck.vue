<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Swiper } from 'swiper/vue'
import 'swiper/css'
import { useResumeContent } from '../i18n'
import { registerDeckGoTo, unregisterDeckGoTo } from '../lib/scroll'
import type { SwiperLike } from '../lib/swiper-types'

const props = withDefaults(
  defineProps<{ active?: boolean; slideCount?: number; initialIndex?: number }>(),
  {
    active: true,
    slideCount: 0,
    initialIndex: 0,
  },
)

const emit = defineEmits<{ 'slide-change': [{ index: number; slideId: string }] }>()

const content = useResumeContent()
const containerRef = ref<HTMLElement | null>(null)
const swiperRef = ref<SwiperLike | null>(null)
const activeIndex = ref(0)

let wheelAccum = 0
let wheelTimer: ReturnType<typeof setTimeout> | undefined

// Slide count comes from the DTO structure via the parent prop so dots
// render correctly on first paint; onMounted re-measures authoritatively.
const slideCount = ref(props.slideCount)

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function syncA11y(): void {
  containerRef.value?.querySelectorAll('.slide').forEach((slide, index) => {
    const isActive = index === activeIndex.value
    slide.setAttribute('aria-hidden', isActive ? 'false' : 'true')
    // Inactive slides must not be tabbable (WCAG focus-not-obscured/hidden).
    ;(slide as HTMLElement).inert = !isActive
    slide.toggleAttribute('inert', !isActive)
  })
  updateAllScrollCues()
}

// Hidden-scrollbar scenes need a visible affordance: fade the bottom edge
// while more content remains below (removed once scrolled to the end).
function updateScrollCue(scroller: HTMLElement): void {
  const scrollable = scroller.scrollHeight > scroller.clientHeight + 4
  const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4
  scroller.classList.toggle('is-scrollable', scrollable && !atBottom)
}

function updateAllScrollCues(): void {
  containerRef.value
    ?.querySelectorAll('.slide-scroll')
    .forEach((el) => updateScrollCue(el as HTMLElement))
}

function onDeckScroll(event: Event): void {
  const target = event.target as HTMLElement | null
  if (target?.classList?.contains('slide-scroll')) updateScrollCue(target)
}

function emitSlideChange(): void {
  const slides = containerRef.value?.querySelectorAll('.slide') ?? []
  const active = slides[activeIndex.value] as HTMLElement | undefined
  emit('slide-change', { index: activeIndex.value, slideId: active?.dataset.slideId ?? '' })
}

function goTo(index: number): void {
  if (!props.active) return
  const target = Math.max(0, Math.min(slideCount.value - 1, index))
  activeIndex.value = target
  syncA11y()
  const swiper = swiperRef.value
  if (swiper) {
    try {
      swiper.slideTo(target, prefersReducedMotion() ? 0 : 700)
    } catch {
      // Swiper settles on its next update cycle.
    }
  }
}

function next(): void {
  goTo(activeIndex.value + 1)
}

function prev(): void {
  goTo(activeIndex.value - 1)
}

function onSwiper(swiper: SwiperLike): void {
  swiperRef.value = swiper
  registerDeckGoTo(goTo)
  if (props.initialIndex > 0) {
    activeIndex.value = props.initialIndex
    try {
      swiper.slideTo(props.initialIndex, 0)
    } catch {
      // Swiper settles on its next update cycle.
    }
  }
  syncA11y()
}

function onSlideChange(swiper: SwiperLike): void {
  activeIndex.value = swiper.activeIndex
  syncA11y()
  emitSlideChange()
}

watch(
  () => props.active,
  (isActive) => {
    if (!isActive) return
    nextTick(() => {
      try {
        swiperRef.value?.update()
      } catch {
        // Swiper re-measures on resize/observer mutations.
      }
      syncA11y()
    })
  },
)

function onKey(event: KeyboardEvent): void {
  if (!props.active) return
  const rtl = document.documentElement.dir === 'rtl'
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    if (rtl) prev()
    else next()
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    if (rtl) next()
    else prev()
  } else if (event.key === 'ArrowUp') {
    event.preventDefault()
    goTo(evidenceIndex())
  } else if (event.key === 'ArrowDown') {
    event.preventDefault()
    goTo(0)
  }
}

// Vertical swipes are semantic jumps, not linear traversal:
//   swipe ↑ (at the bottom of a scene) → Proof scene
//   swipe ↓ (at the top of a scene)    → Situation start (first scene)
// Mid-scene vertical drags keep scrolling the scene's own content.
function evidenceIndex(): number {
  const slides = [...(containerRef.value?.querySelectorAll('.slide') ?? [])]
  const index = slides.findIndex((slide) => (slide as HTMLElement).dataset.slideId === 'evidence')
  return index >= 0 ? index : 0
}

let gestureStart: { x: number; y: number } | null = null

function onGestureStart(event: PointerEvent): void {
  gestureStart = { x: event.clientX, y: event.clientY }
}

function onGestureEnd(event: PointerEvent): void {
  if (!props.active || !gestureStart) {
    gestureStart = null
    return
  }
  const dy = event.clientY - gestureStart.y
  const dx = event.clientX - gestureStart.x
  gestureStart = null
  if (Math.abs(dy) < 90 || Math.abs(dy) < Math.abs(dx) * 1.4) return
  const scroller = (event.target as HTMLElement)?.closest?.('.slide-scroll') as HTMLElement | null
  const atTop = !scroller || scroller.scrollTop <= 0
  const atBottom = !scroller || scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1
  if (dy < 0 && atBottom) goTo(evidenceIndex())
  else if (dy > 0 && atTop) goTo(0)
}

function onWheel(event: WheelEvent): void {
  if (!props.active || swiperRef.value?.animating) return
  // The Projects scene owns its vertical wheel (nested vertical Swiper).
  if ((event.target as HTMLElement)?.closest?.('.projects-swiper')) return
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

function onResize(): void {
  try {
    swiperRef.value?.update()
  } catch {
    // No-op in non-visual environments.
  }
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
    @pointerdown="onGestureStart"
    @pointerup="onGestureEnd"
    @pointercancel="gestureStart = null"
    @scroll="onDeckScroll"
  >
    <button
      type="button"
      class="deck-jump deck-jump-proof"
      :aria-label="content.ui.jumpProof"
      @click="goTo(evidenceIndex())"
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
    </button>
    <Swiper
      class="deck-swiper"
      :slides-per-view="1"
      :space-between="0"
      :speed="700"
      :resistance-ratio="0.65"
      :threshold="8"
      :long-swipes-ratio="0.25"
      :observer="true"
      :observe-parents="true"
      :allow-touch-move="active"
      @swiper="onSwiper"
      @slide-change="onSlideChange"
    >
      <slot />
    </Swiper>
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

.deck-swiper {
  height: 100%;
}

.deck :deep(.slide) {
  height: 100%;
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
  padding: 1rem clamp(1rem, 3vw, 2.5rem) 6.5rem;
  /* Focus-not-obscured (WCAG 2.2 AA): keep focused content clear of the
     persistent jump buttons (top) and dots pill (bottom). */
  scroll-padding-top: 4rem;
  scroll-padding-bottom: 5.5rem;
}

.deck :deep(.slide-scroll::-webkit-scrollbar) {
  display: none;
}

.deck :deep(.slide-scroll.is-scrollable) {
  -webkit-mask-image: linear-gradient(180deg, #000 calc(100% - 2.5rem), transparent);
  mask-image: linear-gradient(180deg, #000 calc(100% - 2.5rem), transparent);
}

.deck :deep(.section) {
  margin-top: 0.75rem;
}

.deck :deep(.site-header) {
  margin: 0;
  padding-top: 1rem;
}

/* Stage density: long scenes (education, experience) compact so they fit
   the fixed stage without internal scrolling at desktop heights. */
.deck :deep(.education-grid .card),
.deck :deep(.timeline-card) {
  padding: 0.75rem 0.95rem;
}

.deck :deep(.education-grid .card-title) {
  font-size: 0.98rem;
}

.deck :deep(.education-grid .meta) {
  font-size: 0.8rem;
}

.deck :deep(.education-grid p),
.deck :deep(.timeline-card p) {
  font-size: 0.9rem;
  line-height: 1.5;
}

.deck :deep([data-slide-id='languages'] .site-footer) {
  margin-top: 2rem;
}

@media (max-width: 760px) {
  .deck :deep(.slide-scroll) {
    padding-inline: 3.25rem;
  }
}

.deck-jump {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  color: var(--text);
  background: color-mix(in srgb, var(--surface) 85%, transparent);
  border: 2px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.deck-jump:hover {
  border-color: var(--accent);
  transform: translateX(-50%) scale(1.06);
}

.deck-jump-proof {
  top: 0.9rem;
  left: auto;
  inset-inline-end: 0.9rem;
  transform: none;
}

.deck-jump-proof:hover {
  transform: scale(1.06);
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
