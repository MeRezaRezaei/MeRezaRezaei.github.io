import { afterEach, beforeEach } from 'vitest'
import { config } from '@vue/test-utils'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { vReveal, vSpotlight, vTilt } from '../src/directives/effects'

// Several specs mount Swiper/GSAP components without unmounting; their
// timers would otherwise fire after jsdom teardown (CI Node 22 race:
// "requestAnimationFrame is not defined"). Destroy/kill everything live
// while the environment is still up.
beforeEach(() => {
  try {
    gsap.ticker.wake()
  } catch {
    // Ticker not started yet in this file.
  }
})

afterEach(() => {
  try {
    document.querySelectorAll('.swiper').forEach((el) => {
      const instance = (
        el as unknown as { swiper?: { destroy?: (removeListeners: boolean, cleanStyles: boolean) => void } }
      ).swiper
      instance?.destroy?.(true, true)
    })
  } catch {
    // Environment already partial — nothing to clean.
  }
  try {
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
  } catch {
    // ScrollTrigger never registered in this file's graph.
  }
  try {
    gsap.globalTimeline.clear()
  } catch {
    // gsap timelines already drained.
  }
  try {
    // Stop the ticker's own rAF/setTimeout loop so nothing fires into the
    // torn-down environment; beforeEach wakes it for the next test.
    gsap.ticker.sleep()
  } catch {
    // Ticker never started in this file.
  }
})

// jsdom has no matchMedia; GSAP/VueUse probe it. Shim a never-matching
// MediaQueryList so registration and reduced-motion checks are safe.
if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as typeof window.matchMedia
}

// Leftover GSAP/Swiper timers can fire after jsdom teardown removes
// window.requestAnimationFrame (CI Node 22 race -> ReferenceError).
// Unconditionally replace rAF with a setTimeout-based version on the
// global so post-teardown callbacks resolve harmlessly in any environment.
globalThis.requestAnimationFrame = ((callback: FrameRequestCallback) =>
  setTimeout(() => callback(Date.now()), 16)) as typeof requestAnimationFrame
globalThis.cancelAnimationFrame = ((handle: number) =>
  clearTimeout(handle)) as typeof cancelAnimationFrame

// jsdom cannot rasterise canvases and logs a "Not implemented" error;
// ParticleField already guards against a null 2d context.
if (typeof window !== 'undefined' && window.HTMLCanvasElement) {
  window.HTMLCanvasElement.prototype.getContext = () => null
}

// Register the app's global directives for component mounts, mirroring
// the registrations in src/main.ts.
config.global.directives = {
  reveal: vReveal,
  tilt: vTilt,
  spotlight: vSpotlight,
}
