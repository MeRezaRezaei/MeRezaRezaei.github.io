import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import LanguagesSection from '../../src/components/LanguagesSection.vue'

describe('LanguagesSection', () => {
  it('renders both languages', () => {
    const wrapper = mount(LanguagesSection)
    expect(wrapper.find('section#languages').exists()).toBe(true)
    expect(wrapper.text()).toContain('English (Professional)')
    expect(wrapper.text()).toContain('Persian (Native)')
  })
})