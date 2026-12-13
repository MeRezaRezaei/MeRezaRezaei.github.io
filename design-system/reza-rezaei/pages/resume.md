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

## Reverse-engineered visitor needs (2026-12-13 revision)

The landing page mirrors the visitor's need back before making any claim.
Two criteria, two palettes — **Economy = amber (`#f59e0b` on dark,
`#b45309` on light, both AA)** vs **IT = run green (`#22c55e` / `#15803d`)** —
applied page-wide via `html[data-criteria]` CSS variables; particles read
the live `--accent` values. Selecting a criterion re-skins every accent
consumer (links, cards, charts, canvas) so the two worlds are distinguishable
at a glance.

Need → why-me → proof mapping (every row traceable to resume data):

| Visitor need (their words) | Why me (reasoning) | Proof artifact |
| --- | --- | --- |
| "Our database cannot do what the product needs." | MySQL's own experts marked 4 designs Verified — vendor peer review | bugs.mysql.com reporter profile |
| "Payments must just work in production." | I operate pubg-sell.ir (Saman+BluePay, wallet guards, 95 parity tests) | Live site + MenuDigi demo |
| "Servers must stay up, fast, hardened." | 3-node baremetal cluster behind HAProxy, nftables/fail2ban/Vault | The live site itself |
| "Telegram automation, engineered." | teleframe engine published open-source | GitHub repo (stars/issues public) |
| "A theory of incentives I can cite." | OSF preprint (2025), DOI-linked | doi.org record |
| "Market analysis, not opinions." | Sharif training (Nili) + Payam Noor degree + daily practice | EconoVerse community |
| "Trading logic as working systems." | Forex bots on cTrader/TradingView, Pine/MQL5 | Projects entry |
| "Connect technology and economics." | Cross-disciplinary method, documented skill | open-tool-economics repo |

Every section header carries its visitor question (`q*` strings, mirrored
in Persian) — the same need→evidence process applied page-wide. Claims are
**reflected through artifacts** (links, live badges, IDs, reference codes),
never asserted bare.

## Resume-skill findings (2026-12-13, ui-ux-pro-max + brand + design-system)

Searches run from the installed skill (`product`, `landing`, `typography`,
`ux` domains) plus sibling skills `brand` and `design-system` installed
into `.opencode/skills/`:

- **Portfolio/Personal** (rtl `full`): Motion-Driven + Minimalism primary,
  Brutalism secondary — validates the current brutalist-motion hybrid.
- **Resume/CV Builder**: Minimalism & Swiss + Accessible & Ethical;
  palette focus "professional navy + section accent + success green" —
  matches the slate/green system. Its `rtl_level: caveats` is managed by
  logical properties + the verified full-RTL build.
- **Portfolio Grid landing**: Hero → Projects → About → **Contact**;
  primary CTA = project interaction + footer contact. Applied: the closing
  scene is a designed contact block (large mono email + Print/save résumé
  action) instead of a footnote line.
- **Typography**: professional pairing searched (Lexend/Source Sans 3) —
  MASTER's JetBrains Mono headings retained deliberately for developer
  identity; instead the ≥12px floor was enforced (badges/tags bumped from
  0.72rem to 0.75rem) and body line-height stays ≥1.5.
- **Brand**: consistent wordmark — an `RR` block mark (accent token,
  auto-recolors per criteria) now anchors the nav and gateway identity.
- **UX scanning**: consistent hierarchy is carried by the section
  questions + mono display titles rather than body-size variety.
