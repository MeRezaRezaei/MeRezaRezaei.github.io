import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SectionShell from '../../src/components/SectionShell.vue'

describe('SectionShell', () => {
  it('renders a section with id and title plus slot content', () => {
    const wrapper = mount(SectionShell, {
      props: { id: 'demo', title: 'Demo Title' },
      slots: { default: '<p>slot body</p>' },
    })
    const section = wrapper.find('section#demo')
    expect(section.exists()).toBe(true)
    expect(section.find('h2.section-title').text()).toBe('Demo Title')
    expect(section.text()).toContain('slot body')
  })
})