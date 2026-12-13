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
    gsap.registerPlugin(ScrollTrigger, Flip)
    registered = true
  } catch {
    // Non-visual environment — animations stay disabled, content visible.
  }
}

export { gsap, ScrollTrigger, Flip }
