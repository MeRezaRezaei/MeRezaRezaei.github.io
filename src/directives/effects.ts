import type { Directive } from 'vue'

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

const revealObservers = new WeakMap<HTMLElement, IntersectionObserver>()

/**
 * v-reveal — fades/slides the element in when it enters the viewport.
 * Binding value (optional): transition delay in ms, for stagger.
 * Falls back to immediately visible when IntersectionObserver is
 * unavailable or the user prefers reduced motion.
 */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.dataset.reveal = ''
    if (binding.value) {
      el.style.transitionDelay = `${binding.value}ms`
    }
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      el.classList.add('is-visible')
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-visible')
            observer.unobserve(el)
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    revealObservers.set(el, observer)
    observer.observe(el)
  },
  unmounted(el) {
    revealObservers.get(el)?.disconnect()
    revealObservers.delete(el)
  },
}

interface TiltHandlers {
  move: (event: PointerEvent) => void
  leave: () => void
}

const tiltHandlers = new WeakMap<HTMLElement, TiltHandlers>()
const TILT_MAX_DEG = 5

/**
 * v-tilt — subtle pointer-driven 3D tilt (rotateX/rotateY, max 5deg).
 * Disabled for reduced motion and non-hover (touch) pointers.
 */
export const vTilt: Directive<HTMLElement> = {
  mounted(el) {
    if (
      prefersReducedMotion() ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return
    }
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const px = (event.clientX - rect.left) / rect.width - 0.5
      const py = (event.clientY - rect.top) / rect.height - 0.5
      el.style.transform = `perspective(900px) rotateX(${(-py * TILT_MAX_DEG).toFixed(2)}deg) rotateY(${(px * TILT_MAX_DEG).toFixed(2)}deg) translateY(-4px)`
    }
    const leave = () => {
      el.style.transform = ''
    }
    tiltHandlers.set(el, { move, leave })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
  },
  unmounted(el) {
    const handlers = tiltHandlers.get(el)
    if (handlers) {
      el.removeEventListener('pointermove', handlers.move)
      el.removeEventListener('pointerleave', handlers.leave)
      tiltHandlers.delete(el)
    }
  },
}

const spotlightHandlers = new WeakMap<HTMLElement, (event: PointerEvent) => void>()

/**
 * v-spotlight — tracks the pointer as CSS variables (--mx/--my, in px)
 * so card styles can render a radial glow that follows the cursor.
 */
export const vSpotlight: Directive<HTMLElement> = {
  mounted(el) {
    if (
      prefersReducedMotion() ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return
    }
    const move = (event: PointerEvent) => {
      const rect = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${event.clientX - rect.left}px`)
      el.style.setProperty('--my', `${event.clientY - rect.top}px`)
    }
    spotlightHandlers.set(el, move)
    el.addEventListener('pointermove', move)
  },
  unmounted(el) {
    const move = spotlightHandlers.get(el)
    if (move) {
      el.removeEventListener('pointermove', move)
      spotlightHandlers.delete(el)
    }
  },
}
