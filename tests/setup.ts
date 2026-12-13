import { config } from '@vue/test-utils'
import { vReveal, vSpotlight, vTilt } from '../src/directives/effects'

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
