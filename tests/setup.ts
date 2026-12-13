import { config } from '@vue/test-utils'
import { vReveal, vTilt } from '../src/directives/effects'

// Register the app's global directives for component mounts, mirroring
// the registrations in src/main.ts.
config.global.directives = {
  reveal: vReveal,
  tilt: vTilt,
}
