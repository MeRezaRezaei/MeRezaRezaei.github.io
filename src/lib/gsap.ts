import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Flip } from 'gsap/Flip'

let registered = false

/**
 * Register GSAP plugins exactly once. ScrollTrigger touches
 * `window.matchMedia` during registration, which does not exist in
 * non-visual environments (jsdom/tests); those failures are swallowed
 * here and callers' animations degrade to static, visible content.
 */
export function ensureGsapPlugins(): void {
  if (registered) return
  try {
    // No layout viewport (jsdom tests report clientWidth 0): registering
    // ScrollTrigger schedules a requestAnimationFrame probe that would
    // fire after the test environment tears down. Real browsers always
    // have a viewport, so this guard only affects non-visual runtimes,
    // where animations degrade to their final states.
    if (typeof document !== 'undefined' && document.documentElement.clientWidth === 0) return
    gsap.registerPlugin(ScrollTrigger, Flip)
    registered = true
  } catch {
    // Non-visual environment — animations stay disabled, content visible.
  }
}

export { gsap, ScrollTrigger, Flip }
