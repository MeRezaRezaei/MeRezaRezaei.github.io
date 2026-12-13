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

// ─── Slide-deck routing ─────────────────────────────────────────────────────
// The resume deck registers a goTo(index) handler; scrollToId then routes
// element targets to their slide instead of performing a native scroll.

let deckGoToHandler: ((index: number) => void) | null = null

export function registerDeckGoTo(handler: (index: number) => void): void {
  deckGoToHandler = handler
}

export function unregisterDeckGoTo(handler: (index: number) => void): void {
  if (deckGoToHandler === handler) deckGoToHandler = null
}

/** Smooth-scroll to an element id. Returns false when the id is unknown. */
export function scrollToId(id: string): boolean {
  const el = document.getElementById(id)
  if (!el) return false
  const slide = el.closest?.('.slide') as HTMLElement | null
  if (slide && deckGoToHandler) {
    const index = Number(slide.dataset.slideIndex)
    if (Number.isFinite(index)) {
      deckGoToHandler(index)
      return true
    }
  }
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
