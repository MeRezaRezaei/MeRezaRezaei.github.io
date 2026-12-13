import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import GatewayView from '../../src/components/GatewayView.vue'
import { setCriterion, setPersona } from '../../src/lib/persona'

function swipe(
  wrapper: ReturnType<typeof mount>,
  from: { x: number; y: number },
  to: { x: number; y: number },
): void {
  const el = wrapper.get('.gateway-view').element
  el.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: from.x, clientY: from.y }))
  el.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, clientX: to.x, clientY: to.y }))
}

describe('GatewayView directional gestures', () => {
  afterEach(() => {
    setCriterion(null)
    setPersona(null)
  })

  it('swipe right enters the IT world', async () => {
    const wrapper = mount(GatewayView, { attachTo: document.body })
    swipe(wrapper, { x: 400, y: 450 }, { x: 700, y: 450 })
    expect(document.documentElement.dataset.criteria).toBe('it')
    expect(wrapper.emitted('enter')).toHaveLength(1)
    wrapper.unmount()
  })

  it('swipe left enters the Economy world', () => {
    const wrapper = mount(GatewayView, { attachTo: document.body })
    swipe(wrapper, { x: 700, y: 450 }, { x: 400, y: 450 })
    expect(document.documentElement.dataset.criteria).toBe('economy')
    wrapper.unmount()
  })

  it('swipe up emits proof and swipe down emits resume', () => {
    const wrapper = mount(GatewayView, { attachTo: document.body })
    swipe(wrapper, { x: 500, y: 650 }, { x: 500, y: 350 })
    expect(wrapper.emitted('proof')).toHaveLength(1)
    swipe(wrapper, { x: 500, y: 350 }, { x: 500, y: 650 })
    expect(wrapper.emitted('resume')).toHaveLength(1)
    wrapper.unmount()
  })

  it('arrow keys mirror the gesture map', async () => {
    const wrapper = mount(GatewayView, { attachTo: document.body })
    await wrapper.get('button.gateway-world--it').trigger('click')
    expect(wrapper.emitted('enter')).toHaveLength(1)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
    expect(wrapper.emitted('proof')).toHaveLength(1)
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    expect(wrapper.emitted('resume')).toHaveLength(1)
    wrapper.unmount()
  })
})
