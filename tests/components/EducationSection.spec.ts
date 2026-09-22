import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EducationSection from '../../src/components/EducationSection.vue'

describe('EducationSection', () => {
  it('renders all eight entries', () => {
    const wrapper = mount(EducationSection)
    expect(wrapper.find('section#education').exists()).toBe(true)
    expect(wrapper.findAll('h3.card-title')).toHaveLength(8)
    expect(wrapper.text()).toContain('Payam Noor University of Shiraz | 2021 - Present')
    expect(wrapper.text()).toContain('Sharif University | 2021 - 2022 | Dr. Mashayekhi')
  })

  it('renders the six certification references as bullets', () => {
    const wrapper = mount(EducationSection)
    const certCard = wrapper
      .findAll('article.card')
      .find((c) => c.text().includes('Technical Certifications'))
    expect(certCard?.findAll('li')).toHaveLength(6)
    expect(certCard?.text()).toContain('TVTC-PHP-2016-12345')
    expect(certCard?.text()).toContain('TVTC-NETWORK-2016-44556')
  })
})