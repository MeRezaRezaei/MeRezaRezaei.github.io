import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import WorldView from '../src/components/WorldView.vue'
import { setCriterion, setPersona } from '../src/lib/persona'

function resetState(): void {
  setCriterion(null)
  setPersona(null)
  window.history.replaceState(null, '', '#/')
}

describe('App views (gateway → world → resume)', () => {
  beforeEach(() => {
    resetState()
  })

  afterEach(() => {
    resetState()
  })

  it('opens on the gateway with the resume mounted but hidden', () => {
    const wrapper = mount(App)
    expect(wrapper.find('.gateway-view').exists()).toBe(true)
    expect(wrapper.findAll('button.gateway-world')).toHaveLength(2)
    const resume = wrapper.get('.view-resume')
    expect((resume.element as HTMLElement).style.display).toBe('none')
    // Resume content is in the DOM (print/SEO), just not yet entered.
    expect(wrapper.find('section#about').exists()).toBe(true)
    wrapper.unmount()
  })

  it('clicking a world enters it with its palette applied', async () => {
    const wrapper = mount(App)
    await wrapper.get('button.gateway-world--it').trigger('click')
    expect(document.documentElement.dataset.criteria).toBe('it')
    expect(wrapper.find('.gateway-view').exists()).toBe(false)
    expect(wrapper.find('.world-view').exists()).toBe(true)
    expect(wrapper.findAll('.world-need-slide')).toHaveLength(4)
    wrapper.unmount()
  })

  it('opens the full resume from the world view', async () => {
    const wrapper = mount(App)
    await wrapper.get('button.gateway-world--economy').trigger('click')
    expect(document.documentElement.dataset.criteria).toBe('economy')
    await wrapper.get('button.world-resume').trigger('click')
    const resume = wrapper.get('.view-resume')
    expect((resume.element as HTMLElement).style.display).not.toBe('none')
    expect(wrapper.find('section#evidence').exists()).toBe(true)
    expect(wrapper.find('section#research').exists()).toBe(true)
    wrapper.unmount()
  })

  it('deep-links straight to a resume scene from the hash', async () => {
    window.history.replaceState(null, '', '#/resume/evidence')
    const wrapper = mount(App)
    await nextTick()
    const resume = wrapper.get('.view-resume')
    expect((resume.element as HTMLElement).style.display).not.toBe('none')
    expect(wrapper.findAll('button.deck-dot')[7].attributes('aria-current')).toBe('true')
    wrapper.unmount()
  })

  it('updates the URL when entering a world (pushState for Back)', async () => {
    const wrapper = mount(App)
    await wrapper.get('button.gateway-world--economy').trigger('click')
    expect(window.location.hash).toBe('#/economy')
    wrapper.unmount()
  })

  it('swipe down on the first need returns to the gateway (edge gesture)', () => {
    setCriterion('it')
    const wrapper = mount(WorldView, { attachTo: document.body })
    const wrap = wrapper.get('.world-needs-wrap').element
    wrap.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 400, clientY: 300 }))
    wrap.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, clientX: 400, clientY: 550 }))
    expect(wrapper.emitted('back')).toHaveLength(1)
    wrapper.unmount()
  })

  it('returns to the gateway via All worlds', async () => {
    const wrapper = mount(App)
    await wrapper.get('button.gateway-world--it').trigger('click')
    await wrapper.get('button.world-back').trigger('click')
    expect(wrapper.find('.gateway-view').exists()).toBe(true)
    wrapper.unmount()
  })
})
