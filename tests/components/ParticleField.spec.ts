import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ParticleField from '../../src/components/ParticleField.vue'

describe('ParticleField', () => {
  it('renders an aria-hidden canvas and cleans up without error', () => {
    const wrapper = mount(ParticleField)
    const canvas = wrapper.find('canvas.particle-field')
    expect(canvas.exists()).toBe(true)
    expect(canvas.attributes('aria-hidden')).toBe('true')
    expect(() => wrapper.unmount()).not.toThrow()
  })
})
