import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import GitHubActivity from '../../src/components/GitHubActivity.vue'
import type { LiveGithubEntry } from '../../src/data/resume'
import liveJson from '../../src/data/live.json'

const repoState = vi.hoisted(() => ({ repos: [] as LiveGithubEntry[] }))

vi.mock('../../src/data/resume', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../src/data/resume')>()
  return {
    ...actual,
    liveReposForStrip: () => repoState.repos,
  }
})

describe('GitHubActivity', () => {
  it('renders nothing at all when there is no live data', () => {
    repoState.repos = []
    const wrapper = mount(GitHubActivity)
    expect(wrapper.find('#github-activity').exists()).toBe(false)
    expect(wrapper.find('h2').exists()).toBe(false)
    expect(wrapper.html()).not.toContain('GitHub Activity')
  })

  it('renders the heading and caption from real live data', () => {
    repoState.repos = liveJson.github
    const wrapper = mount(GitHubActivity)
    const section = wrapper.get('section#github-activity')
    expect(section.find('h2.section-title').text()).toBe('GitHub Activity')
    expect(section.text()).toContain('from live sources — updated with each deploy')
  })

  it('renders the freshest repo (ui2api) as a link to its htmlUrl', () => {
    const wrapper = mount(GitHubActivity)
    const repos = repoState.repos
    const link = wrapper.find(`a[href="${repos[0].htmlUrl}"]`)
    expect(repos[0].name).toBe('ui2api')
    expect(link.exists()).toBe(true)
    expect(link.text()).toBe('ui2api')
    expect(link.attributes('href')).toBe('https://github.com/MeRezaRezaei/ui2api')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toContain('noopener')
  })

  it('renders a language chip for ui2api', () => {
    const wrapper = mount(GitHubActivity)
    const row = wrapper.findAll('.gh-row').find((r) => r.find('.gh-name').text() === 'ui2api')!
    expect(row.find('.gh-chip-language').text()).toBe('TypeScript')
  })

  it('shows the "Updated YYYY-MM-DD" stamp from updatedAt', () => {
    const wrapper = mount(GitHubActivity)
    const row = wrapper.findAll('.gh-row').find((r) => r.find('.gh-name').text() === 'ui2api')!
    const stamp = row.find('.gh-chip-updated')
    expect(stamp.exists()).toBe(true)
    expect(stamp.text()).toMatch(/^Updated 2026-09-2\d$/)
  })

  it('links through to the GitHub profile as "More on GitHub"', () => {
    const wrapper = mount(GitHubActivity)
    const more = wrapper.findAll('a').find((a) => a.text() === 'More on GitHub')
    expect(more?.attributes('href')).toBe('https://github.com/MeRezaRezaei')
    expect(more?.attributes('target')).toBe('_blank')
    expect(more?.attributes('rel')).toContain('noopener')
  })
})