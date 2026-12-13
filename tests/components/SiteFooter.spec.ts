import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteFooter from '../../src/components/SiteFooter.vue'

describe('SiteFooter', () => {
  it('renders a mailto contact link', () => {
    const wrapper = mount(SiteFooter)
    const link = wrapper.find('a[href="mailto:merezarezaei@gmail.com"]')
    expect(link.exists()).toBe(true)
    expect(link.text()).toBe('merezarezaei@gmail.com')
  })

  it('offers a print/save résumé action', async () => {
    const print = vi.fn()
    window.print = print
    const wrapper = mount(SiteFooter)
    await wrapper.get('button.footer-print').trigger('click')
    expect(print).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })
})