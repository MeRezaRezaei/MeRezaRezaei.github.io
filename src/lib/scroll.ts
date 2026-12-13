import Lenis from 'lenis'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ensureGsapPlugins } from './gsap'

ensureGsapPlugins()

let lenis: Lenis | null = null
let rafId = 0

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

/**
 * Buttery smooth scrolling (Lenis), kept in sync with GSAP's
 * ScrollTrigger. Falls back to native scrolling when reduced motion is
 * preferred or Lenis cannot initialise (e.g. non-browser environments).
 */
export function initSmoothScroll(): void {
  if (lenis || typeof window === 'undefined' || prefersReducedMotion()) return
  try {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const loop = (time: number): void => {
      lenis?.raf(time)
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)
  } catch {
    lenis = null
  }
}

export function destroySmoothScroll(): void {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  lenis?.destroy()
  lenis = null
}

/** Smooth-scroll to an element id. Returns false when the id is unknown. */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id)
  if (!el) return false
  try {
    if (lenis) {
      lenis.scrollTo(el, { offset: -64, duration: 1.2 })
    } else if (!prefersReducedMotion() && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth' })
    } else if (typeof el.scrollIntoView === 'function') {
      el.scrollIntoView()
    }
  } catch {
    // jsdom and other non-visual environments: scrolling is a no-op
  }
  return true
}
