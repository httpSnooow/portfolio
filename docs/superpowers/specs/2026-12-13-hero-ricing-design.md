# Design: Hero & About — Editorial Chrome-Free + Ricing Signals

**Date:** 2026-12-13  
**Size:** Small change (focused redesign of the opening `#hero` and `#about` sections)  
**Status:** Approved

## Intent & Why

The current opening (`#hero` + `#about` in `src/App.tsx`) feels too plain and generic compared to the rest of the portfolio, and the waving-hand emoji (`👋`) both clashes with Guilherme's aesthetic and wraps awkwardly onto its own line. Guilherme likes the existing copy (headline, tagline, and About bio), dislikes emojis, and wants an **aesthetic / minimalist / ricing** opening that reflects his personal `chezmoi` desktop setup (Rosé Pine × Nebula / Dawn, WezTerm chrome-free, Starship `λ` prompt, Zebar capsules, Fastfetch palette dots, zero emojis).

## Goals, Non-Goals & Anti-Goals

- **Goals:**
  - Elevate the visual craft and personal identity of `#hero` and `#about` while keeping the exact text content (tagline and About copy).
  - Remove the `👋` emoji (`DATA.greeting` → `"Hi, I'm Guilherme"`) and replace its visual role with a blinking Rosé Pine `#bea3c7` block cursor (matching `dot_wezterm.lua`).
  - Support both Rosé Pine Nebula (dark) and Rosé Pine Dawn (light) themes seamlessly, including AA-safe text contrast and `prefers-reduced-motion: reduce`.
  - Keep the opening lightweight, recruiter-friendly, and visually cohesive with the open-air sections below (`Work Experience`, `Education`, `Skills`, `Projects`, `Certifications`, `Blog`, `Contact`) and the floating `DockNavbar`.
- **Non-Goals:**
  - Rewriting the tagline or About copy.
  - Redesigning sections below `#about` (`Work`, `Education`, `Skills`, `Projects`, `Certifications`, `Blog`, `Contact`) or the `DockNavbar`.
  - Adding heavy terminal interactivity (fake shell input, command execution) or new dependencies.
- **Anti-Goals:**
  - Any emojis anywhere in the opening.
  - Fake macOS window chrome / traffic lights or heavy boxed containers that break visual flow into `Work Experience`.
  - Wrapping `"Hi, I'm Guilherme"` onto two lines on desktop widths, or making decorative ricing glyphs noisy for screen readers.

## Constraints

- Existing stack: React 19, TypeScript, Tailwind CSS v4 (`src/index.css`), `motion/react` (`BlurFade`), `useTheme()` (`src/lib/theme.tsx`), Vitest + Testing Library.
- Must preserve `<main>`'s 9 direct `<section>` landmarks in order (`hero`, `about`, `work`, `education`, `skills`, `projects`, `certifications`, `blog`, `contact`), single `<h1>` matching `/Hi, I'm Guilherme/i`, zero privacy/phone leaks, and `rel="noopener noreferrer"` on all `target="_blank"` links.
- Must keep `max-w-2xl` column width and responsive behavior down to mobile (`320px+`).

## Approaches Considered

1. **Approach A — Editorial Chrome-Free + Sinais de Ricing *(Picked)***
   - Open-air layout (matching `window_decorations = "NONE"` in `dot_wezterm.lua`) enriched with a thin Zebar-style top micro-bar (`01 · ~/portfolio` + unified capsule `Anápolis, BR | open to swe`), Starship two-line eyebrow prompt (`┌[gui] on main` / `└[~/whoami] λ`), `"Hi, I'm Guilherme"` + blinking `#bea3c7` block cursor, pixel-crisp squircle-framed ghost avatar + `@httpSnooow`, 6-dot Fastfetch Rosé Pine palette bar + metadata (`UEG · Visagio | rose-pine · nebula/dawn`), and a top-sheen hairline divider introducing `About`.
   - **Trade-off:** Subtler ricing cue than a boxed terminal window, in exchange for effortless continuity with the rest of the portfolio and maximum readability for recruiters.
   - **Why picked:** Selected by Guilherme after reviewing all 3 approaches side-by-side in both Nebula and Dawn themes.

2. **Approach B — GlazeWM × Zebar Tiled Opening *(Not picked)***
   - Zebar workspace bar + two bordered tiles separated by a `10px` gap (identity/specs tile + `about.md` tile).
   - **Trade-off:** Explicit tiling WM identity, but creates a heavy bordered block above the borderless `Work Experience` section.

3. **Approach C — WezTerm × Fastfetch Terminal Dossier *(Not picked)***
   - Single terminal window card with titlebar dots, Starship prompt, and two-column Fastfetch split, with `About` below.
   - **Trade-off:** Mirrors the dotfiles README `hero-dark.svg`, but denser at `max-w-2xl` and heavier on mobile stacking.

## Decided Details & Proposal Calls

**Decided by Guilherme:**
- Direction **A (Editorial Chrome-Free + Sinais de Ricing)**.
- Keep tagline and About copy intact; remove `👋` and keep zero emojis.
- Ground palette, prompt, cursor, and capsules in his `chezmoi` setup (Rosé Pine × Nebula / Dawn).

**Proposal calls (review/override before planning):**
- **About header tag (`~/about.md` instead of `01 //`):** In mockup A we showed `01 // About`, but `Work Experience`, `Education`, and `Skills` below are unnumbered. Replacing `01 //` with a subtle right-aligned mono tag `~/about.md` next to `About` keeps the ricing motif self-contained without leaving an unfinished numbered sequence.
- **Dynamic theme badge:** The footer label `rose-pine · nebula` reads `useTheme()` and switches automatically to `rose-pine · dawn` in light mode.
- **Clickable `@httpSnooow` caption:** Links to `DATA.contact.githubUrl` (`target="_blank" rel="noopener noreferrer"`) with subtle hover accent, rather than plain static text.
- **Pixel-art crisp avatar:** Render the ghost avatar inside a `rounded-2xl` hairline frame with subtle iris ambient glow and `[image-rendering:pixelated]` so the sprite stays sharp.
- **CSS tokens without regressions:** Keep existing `--accent-rose` untouched (used by blog/project components) and add dedicated hero tokens in `src/index.css` (`--hero-cursor`, `--hero-sheen`, `--hero-glow-iris`, `--hero-glow-foam`, plus `--accent-pine` / `--accent-love` / `--accent-nebula-rose` for the 6 Fastfetch palette dots).
- **Accessibility & motion:** Mark decorative prompt, cursor, status dot, and palette swatches `aria-hidden="true"`. Pause cursor blink animation under `@media (prefers-reduced-motion: reduce)`.
- **Data centralization:** Store hero ricing metadata (`handle`, `locationShort`, `statusLabel`, `affiliation`, `promptUser`, `promptBranch`, `promptPath`) cleanly in `src/data/resume.ts` alongside `greeting: "Hi, I'm Guilherme"`.

## Left to the Builder

- Component structure (e.g., extracting `src/components/portfolio/hero-section.tsx` and optionally extending `Avatar` with `imgClassName` / `frameClassName`), exact Tailwind spacing/responsive breakpoints (`sm:` / mobile stacking), and Vitest/RTL test coverage for the new Hero + About rendering, theme sync, accessibility attributes, and zero-emoji guarantee.
