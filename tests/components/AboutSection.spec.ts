import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import AboutSection from '../../src/components/AboutSection.vue'

describe('AboutSection', () => {
  it('renders the about section with the full summary', () => {
    const wrapper = mount(AboutSection)
    expect(wrapper.find('section#about').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('About Me')
    expect(wrapper.text()).toContain('compose')
    expect(wrapper.text()).toContain('economic framework')
  })
})