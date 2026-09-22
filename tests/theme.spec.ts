// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const root = resolve(__dirname, '..')
const css = readFileSync(resolve(root, 'src/assets/main.css'), 'utf8')
const html = readFileSync(resolve(root, 'index.html'), 'utf8')

describe('theme tokens', () => {
  it('defines a dark mode block overriding --bg', () => {
    expect(css).toContain('@media (prefers-color-scheme: dark)')
    expect(css).toContain('--bg: #0f172a')
  })

  it('defines a print stylesheet', () => {
    expect(css).toContain('@media print')
  })

  it('defines a :focus-visible outline using --accent', () => {
    expect(css).toContain(':focus-visible')
    expect(css).toContain('outline: 2px solid var(--accent)')
  })

  it('respects prefers-reduced-motion', () => {
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
    expect(css).toContain('animation: none !important')
    expect(css).toContain('transition: none !important')
  })

  it('styles the focused skip-link state', () => {
    expect(css).toMatch(/\.skip-link:focus-visible\s*{[^}]*transform:\s*translateY\(0\)/s)
  })
})

describe('index.html', () => {
  it('advertises light and dark color-scheme', () => {
    expect(html).toContain('name="color-scheme"')
    expect(html).toContain('content="light dark"')
  })
})