import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteFooter from '../../src/components/SiteFooter.vue'

describe('SiteFooter', () => {
  it('renders a mailto contact link', () => {
    const wrapper = mount(SiteFooter)
    const link = wrapper.find('a[href="mailto:merezarezaei@gmail.com"]')
    expect(link.exists()).toBe(true)
    expect(link.text()).toBe('merezarezaei@gmail.com')
  })
})