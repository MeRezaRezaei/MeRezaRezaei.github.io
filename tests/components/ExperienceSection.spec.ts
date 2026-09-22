import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ExperienceSection from '../../src/components/ExperienceSection.vue'

describe('ExperienceSection', () => {
  it('renders all four roles with company and period meta', () => {
    const wrapper = mount(ExperienceSection)
    expect(wrapper.find('section#experience').exists()).toBe(true)
    const titles = wrapper.findAll('h3.card-title').map((t) => t.text())
    expect(titles).toEqual([
      'Freelance Backend Developer',
      'Linux Expert',
      'Backend Developer',
      'IT Specialist & Trainer',
    ])
    expect(wrapper.text()).toContain('September 2021 - Present')
    expect(wrapper.text()).toContain('Hackwartz | April 2020 - August 2021')
    expect(wrapper.text()).toContain('Panoman | April 2018 - April 2020')
  })
})