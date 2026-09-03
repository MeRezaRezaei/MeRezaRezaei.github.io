import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'

describe('App', () => {
  it('mounts and shows the site owner name', () => {
    const wrapper = mount(App)
    expect(wrapper.text()).toContain('Reza Rezaei')
  })
})