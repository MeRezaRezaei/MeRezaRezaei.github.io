# Page Override — Resume / Portfolio

Overrides `../MASTER.md` for the single-page resume. Generated decisions
were verified with the ui-ux-pro-max search tool (2026-12-13):

- `brutalism` style search with `--rtl`: **rtl_level: full** — no directional
  rework required; the build still uses logical CSS properties throughout,
  with the skills marquee and architecture diagram intentionally `dir="ltr"`
  (Latin technical labels).
- `developer portfolio` product search with `--rtl=full`: **Portfolio/Personal**
  primary style = Motion-Driven + Minimalism, secondary = Brutalism — hence
  brutalist visuals carried by complex motion.
- GSAP domain (`scroll stagger parallax flip`): parallax applies to decorative
  layers only (never text/controls); per-item stagger stays ≤ 0.1s.
- Stack `vue` (detected from `package.json`): single-file components — the
  codebase already follows this.
- UX domain: visible focus rings on every control; 44px minimum touch targets.

## Reconciliations with MASTER

| MASTER tension | Override decision |
| --- | --- |
| Brutalism says "no smooth transitions" vs Motion dial 10/10 (Complex) | User explicitly requires rich animation. Complex motion wins: GSAP Flip filter transitions, scrubs, staggers — all gated by `prefers-reduced-motion`. |
| Style says radius 0px; component specs say 8–12px | `--radius: 6px` (sharp-leaning, matches the 8px button spec family). |
| Palette emitted dark-only; anti-pattern "light mode default" | **Dark-first default** (`:root` = MASTER dark tokens). Light is served only via `prefers-color-scheme: light` with AA-checked equivalents (accent darkened to `#15803d`). Print forces paper-white. |
| Fonts are Latin-only (JetBrains Mono / IBM Plex Sans) | Stacks append **Vazirmatn**, so Persian glyphs fall back per-character while Latin keeps the generated pairing. |

## Semantic token mapping (implemented in `src/assets/main.css`)

| Token | Dark-first (default) | Light alternative | Contrast |
| --- | --- | --- | --- |
| `--bg` | `#0f172a` | `#f8fafc` | — |
| `--surface` | `#1b2336` | `#ffffff` | — |
| `--text` | `#f8fafc` | `#0f172a` | 17.1:1 / 17.9:1 |
| `--text-muted` | `#94a3b8` | `#475569` | 6.1–7.0:1 / 7.2–7.6:1 |
| `--accent` | `#22c55e` | `#15803d` | 7.8:1 on bg / 5.0:1 on white |
| `--accent-dark` | `#4ade80` | `#14532d` | 9.0:1 on card / 9.1:1 on white |
| `--on-accent` | `#0f172a` | `#ffffff` | 7.8:1 / 5.0:1 on accent |
| `--border` | `#475569` | `#94a3b8` | decorative (UI component ≥3:1 vs card) |
| `--radius` | `6px` | `6px` | — |

## Motion (Complex tier, feasible subset)

- GSAP Flip on the skills filter (shared-element reflow, `expo.inOut`).
- ScrollTrigger scrub parallax on decorative layers only (particles, orbs,
  architecture panel) — never on text.
- Hero letter stagger, counters, timeline rail draw, count-up stats —
  all skipped under `prefers-reduced-motion`, rendering final states.

## Interaction minimums

Tabs, nav links, locale toggle and CTAs: `min-height: 44px`+
(`cursor: pointer` is native on buttons/links). Focus ring:
`outline: 2px solid var(--accent)` on `:focus-visible` (both modes).
