# Hero & About Ricing Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Redesign the `#hero` and `#about` opening sections using Approach A (Editorial Chrome-Free + Ricing Signals) grounded in Guilherme's `chezmoi` Rosé Pine × Nebula / Dawn setup, removing the `👋` emoji while preserving all copy and page structure.

**Architecture:** Centralize the Hero ricing metadata in `src/data/resume.ts` (`DATA.hero`) and add non-breaking Rosé Pine hero tokens and reduced-motion-aware cursor animation in `src/index.css`. Extend `Avatar` with an optional `imgClassName` prop for crisp pixel-art rendering, build a dedicated `HeroSection` component reading live theme state via `useTheme()`, and wire it into `src/App.tsx` alongside the sheen-divided `#about` section.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4, `motion/react` (`BlurFade`), Vitest, React Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-13-hero-ricing-design.md`

## Global Constraints

- Zero new dependencies; use existing React 19, TypeScript, Tailwind CSS v4, `motion/react`, and `useTheme()`.
- Keep exact tagline and About bio copy unchanged; zero emojis anywhere in `#hero`, `#about`, or `DATA.greeting` / `DATA.hero`.
- Preserve `<main>`'s 9 direct `<section>` landmarks in exact order (`hero`, `about`, `work`, `education`, `skills`, `projects`, `certifications`, `blog`, `contact`), single `<h1>` matching `/Hi, I'm Guilherme/i`, zero phone/privacy leaks, and `rel="noopener noreferrer"` on every `target="_blank"` link.
- Keep existing `--accent-rose` token untouched (consumed by `project-banners.tsx` and `blog-post-view.tsx`); support both Rosé Pine Nebula (dark) and Rosé Pine Dawn (light) with AA-safe text contrast.
- Keep `max-w-2xl` column width, single-line desktop `<h1>` (`"Hi, I'm Guilherme"` + blinking cursor), responsive mobile stacking down to `320px`, `aria-hidden="true"` on decorative ricing elements, and static cursor under `prefers-reduced-motion: reduce`.

## Review Focus

1. **Emoji leakage into hero data or rendered opening:** Any Unicode pictographic emoji (`\p{Extended_Pictographic}`) remaining in `DATA.greeting`, `DATA.hero`, or rendered `#hero`/`#about` violates the zero-emoji aesthetic; pinned by Task 1 (`resume-data.test.tsx`) and Task 3 (`app.test.tsx`).
2. **Stale theme label after toggling Nebula ↔ Dawn:** Toggling the theme via `DockNavbar` must immediately switch the hero footer badge between `rose-pine · nebula` and `rose-pine · dawn`; pinned by Task 2 (`hero-section.test.tsx`) and Task 3 (`app.test.tsx`).
3. **Decorative ricing glyphs polluting accessible name or screen readers:** Prompt lines, blinking cursor, status dot, 6 palette dots, and `~/about.md` tag must carry `aria-hidden="true"` so `<h1>` resolves cleanly to `"Hi, I'm Guilherme"`; pinned by Task 2 (`hero-section.test.tsx`).
4. **Avatar load failure inside squircle frame:** When the GitHub avatar `<img>` fires `error`, `Avatar` must fall back to the `GE` initials inside the squircle container without breaking the `@httpSnooow` caption link; pinned by Task 2 (`hero-section.test.tsx`).
5. **External `@httpSnooow` link security & reduced-motion cursor CSS:** The GitHub handle link must carry `target="_blank"` and `rel="noopener noreferrer"`, and `.hero-cursor` must disable animation inside `@media (prefers-reduced-motion: reduce)`; pinned by Task 1 (`resume-data.test.tsx`), Task 2 (`hero-section.test.tsx`), and Task 3 (`app.test.tsx`).

---

### Task 1: Hero ricing data contract & CSS tokens

**Files:**
- Modify: `src/data/resume.ts:71-105`
- Modify: `src/index.css:5-112`
- Test: `src/__tests__/resume-data.test.tsx`

**Interfaces:**
- Consumes: existing `DATA`, `ResumeData` in `src/data/resume.ts`, existing CSS custom properties in `src/index.css`.
- Produces:
  - `export interface HeroMeta { sectionIndex: string; workspacePath: string; locationShort: string; statusLabel: string; promptUser: string; promptBranch: string; promptPath: string; affiliation: string; handle: string; aboutPath: string; }`
  - `ResumeData.hero: HeroMeta` and `DATA.greeting: "Hi, I'm Guilherme"` (emoji removed)
  - CSS custom properties (`--accent-pine`, `--accent-nebula-rose`, `--accent-swatch-rose`, `--hero-sheen`, `--hero-glow-iris`, `--hero-glow-foam`) + Tailwind `@theme inline` mappings (`--color-accent-pine`, `--color-accent-nebula-rose`, `--color-accent-swatch-rose`) + utility classes `.hero-cursor` (with `@media (prefers-reduced-motion: reduce)` override) and `.hero-sheen-divider`.

- [ ] **Step 1: Write the failing tests in `src/__tests__/resume-data.test.tsx`**

```ts
import fs from 'node:fs';
import path from 'node:path';

it('defines emoji-free greeting and complete hero ricing metadata', () => {
  expect(DATA.greeting).toBe("Hi, I'm Guilherme");
  expect(DATA.hero).toEqual({
    sectionIndex: '01',
    workspacePath: '~/portfolio',
    locationShort: 'Anápolis, BR',
    statusLabel: 'open to swe',
    promptUser: 'gui',
    promptBranch: 'main',
    promptPath: '~/whoami',
    affiliation: 'UEG · Visagio',
    handle: '@httpSnooow',
    aboutPath: '~/about.md',
  });

  const openingText = [
    DATA.greeting,
    DATA.tagline,
    DATA.about,
    ...Object.values(DATA.hero),
  ].join(' ');
  expect(openingText).not.toMatch(/\p{Extended_Pictographic}/u);
});

it('declares non-breaking hero ricing CSS tokens and reduced-motion cursor guard in index.css', () => {
  const css = fs.readFileSync(path.resolve(process.cwd(), 'src/index.css'), 'utf-8');
  expect(css).toContain('--accent-nebula-rose: #bea3c7;');
  expect(css).toContain('--accent-pine: #31748f;');
  expect(css).toContain('.hero-cursor');
  expect(css).toContain('.hero-sheen-divider');
  expect(css).toMatch(/@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*\.hero-cursor[\s\S]*animation:\s*none/);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test -- src/__tests__/resume-data.test.tsx`
Expected: FAIL (`DATA.greeting` still contains `👋`, `DATA.hero` is `undefined`, and `src/index.css` lacks `--accent-nebula-rose` / `.hero-cursor`).

- [ ] **Step 3: Add `HeroMeta` and update `DATA` in `src/data/resume.ts`**

Add `export interface HeroMeta` and `hero: HeroMeta` to `ResumeData`, set `greeting: "Hi, I'm Guilherme"`, and populate `DATA.hero` with the exact values asserted in Step 1. Leave `tagline`, `about`, and all other fields untouched.

- [ ] **Step 4: Add hero tokens, `.hero-cursor`, and `.hero-sheen-divider` in `src/index.css`**

Keep existing `--accent-rose` and `--accent-rose-text` unchanged. Add:
- In `:root` (Rosé Pine Dawn): `--accent-pine: #286983;`, `--accent-nebula-rose: #795b9e;`, `--accent-swatch-rose: #d7827e;`, `--hero-sheen: rgba(144, 122, 169, 0.32);`, `--hero-glow-iris: rgba(144, 122, 169, 0.14);`, `--hero-glow-foam: rgba(86, 148, 159, 0.1);`.
- In `.dark` (Rosé Pine × Nebula): `--accent-pine: #31748f;`, `--accent-nebula-rose: #bea3c7;`, `--accent-swatch-rose: #bea3c7;`, `--hero-sheen: rgba(190, 163, 199, 0.28);`, `--hero-glow-iris: rgba(196, 167, 231, 0.14);`, `--hero-glow-foam: rgba(156, 207, 216, 0.08);`.
- In `@theme inline`: `--color-accent-pine: var(--accent-pine);`, `--color-accent-nebula-rose: var(--accent-nebula-rose);`, `--color-accent-swatch-rose: var(--accent-swatch-rose);`.
- Add `@keyframes hero-cursor-blink` (`0%, 49% { opacity: 1; } 50%, 100% { opacity: 0.12; }`), `.hero-cursor` (`animation: hero-cursor-blink 1.15s steps(2, start) infinite;`), `.hero-sheen-divider` (`height: 1px; background: linear-gradient(90deg, transparent, var(--hero-sheen), transparent);`), and disable `.hero-cursor` animation (`animation: none; opacity: 1;`) inside `@media (prefers-reduced-motion: reduce)`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `pnpm test -- src/__tests__/resume-data.test.tsx`
Expected: PASS (all tests in `resume-data.test.tsx`).

- [ ] **Step 6: Commit**

```bash
git add src/data/resume.ts src/index.css src/__tests__/resume-data.test.tsx
git commit -m "feat(hero): add ricing metadata contract and Rose Pine hero CSS tokens"
```

---

### Task 2: Extend `Avatar` and build `HeroSection`

**Files:**
- Modify: `src/components/ui/avatar.tsx:4-39`
- Create: `src/components/portfolio/hero-section.tsx`
- Test: `src/__tests__/hero-section.test.tsx`

**Interfaces:**
- Consumes:
  - `DATA` (`greeting`, `tagline`, `name`, `initials`, `avatarUrl`, `hero`, `contact.githubUrl`) from `src/data/resume.ts`
  - `useTheme()` from `src/lib/theme.tsx`
  - `BlurFade` from `src/components/magic/blur-fade.tsx`
  - `Avatar` from `src/components/ui/avatar.tsx`
  - `.hero-cursor`, `--hero-glow-iris`, `--hero-glow-foam`, and Rosé Pine color tokens from `src/index.css`
- Produces:
  - `AvatarProps.imgClassName?: string` in `src/components/ui/avatar.tsx`
  - `export interface HeroSectionProps { blurFadeDelay?: number; }` and `export function HeroSection({ blurFadeDelay = 0.04 }: HeroSectionProps)` in `src/components/portfolio/hero-section.tsx` (renders `<section id="hero" className="scroll-mt-16">`).

- [ ] **Step 1: Write the failing tests in `src/__tests__/hero-section.test.tsx`**

```tsx
import { beforeEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'motion/react';
import { THEME_STORAGE_KEY, ThemeProvider, useTheme } from '@/lib/theme';
import { HeroSection } from '@/components/portfolio/hero-section';

function ThemeHarness() {
  const { toggleTheme } = useTheme();
  return (
    <>
      <button type="button" onClick={toggleTheme}>
        Toggle theme
      </button>
      <HeroSection />
    </>
  );
}

function renderHero(initialTheme: 'dark' | 'light' = 'dark') {
  window.localStorage.setItem(THEME_STORAGE_KEY, initialTheme);
  return render(
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ThemeHarness />
      </ThemeProvider>
    </MotionConfig>
  );
}

describe('HeroSection', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders chrome-free editorial hero with clean H1, Zebar status bar, Starship prompt, and zero emojis', () => {
    const { container } = renderHero('dark');
    const section = container.querySelector('section#hero');
    expect(section).not.toBeNull();

    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent("Hi, I'm Guilherme");
    expect(heading.textContent).not.toMatch(/\p{Extended_Pictographic}/u);
    expect(section?.textContent).not.toMatch(/\p{Extended_Pictographic}/u);

    expect(screen.getByText('~/portfolio')).toBeInTheDocument();
    expect(screen.getByText('Anápolis, BR')).toBeInTheDocument();
    expect(screen.getByText('open to swe')).toBeInTheDocument();
    expect(screen.getByText('UEG · Visagio')).toBeInTheDocument();
    expect(screen.getByText('rose-pine · nebula')).toBeInTheDocument();
    expect(screen.getByText(/Building reliable systems in Kotlin, Java, and TypeScript/i)).toBeInTheDocument();

    // Decorative ricing chrome stays hidden from assistive technology
    expect(container.querySelector('[data-hero-prompt]')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('.hero-cursor')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('[data-hero-palette]')).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelectorAll('[data-hero-palette] > span')).toHaveLength(6);
  });

  it('updates the palette label live between rose-pine · nebula and rose-pine · dawn when theme toggles', async () => {
    const user = userEvent.setup();
    renderHero('dark');
    expect(screen.getByText('rose-pine · nebula')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Toggle theme' }));
    expect(screen.getByText('rose-pine · dawn')).toBeInTheDocument();
    expect(screen.queryByText('rose-pine · nebula')).toBeNull();
  });

  it('frames pixel-crisp avatar with fallback to GE on image error and secures @httpSnooow GitHub link', () => {
    renderHero('dark');
    const handleLink = screen.getByRole('link', { name: /@httpSnooow/i });
    expect(handleLink).toHaveAttribute('href', 'https://github.com/httpSnooow');
    expect(handleLink).toHaveAttribute('target', '_blank');
    expect(handleLink.getAttribute('rel')).toContain('noopener');
    expect(handleLink.getAttribute('rel')).toContain('noreferrer');

    const img = screen.getByRole('img', { name: 'Guilherme Eduardo' });
    expect(img.className).toContain('[image-rendering:pixelated]');
    fireEvent.error(img);
    expect(screen.queryByRole('img', { name: 'Guilherme Eduardo' })).toBeNull();
    expect(screen.getByText('GE')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /@httpSnooow/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test -- src/__tests__/hero-section.test.tsx`
Expected: FAIL (`Cannot find module '@/components/portfolio/hero-section'`).

- [ ] **Step 3: Add `imgClassName?: string` to `Avatar` in `src/components/ui/avatar.tsx`**

Update `AvatarProps` to accept `imgClassName?: string` and pass `cn('size-full object-cover', imgClassName)` to the `<img>` element without changing default styling or fallback behavior.

- [ ] **Step 4: Implement `HeroSection` in `src/components/portfolio/hero-section.tsx`**

Implement `export function HeroSection({ blurFadeDelay = 0.04 }: HeroSectionProps)` returning `<section id="hero" className="scroll-mt-16">` with Approach A's exact visual composition:
1. **Top Zebar-style micro-bar** (`BlurFade` delay `blurFadeDelay`, `flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]`):
   - Left: `01` (`text-accent-foam`) + ` · ` + `~/portfolio` (`text-muted-foreground`).
   - Right: unified hairline capsule (`rounded-lg border border-border bg-surface divide-x divide-border/70`) containing `Anápolis, BR` and `open to swe` with a calm `size-1.5 rounded-full bg-accent-foam` status dot (`aria-hidden="true"`).
2. **Main identity row** (`flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-start`):
   - Left column (`flex-1 min-w-0`):
     - Starship 2-line eyebrow prompt (`data-hero-prompt`, `aria-hidden="true"`, `font-mono text-[11.5px] leading-snug mb-2.5`): line 1 `┌[gui] on main` (brackets `text-accent-foam`, `gui` `font-semibold text-foreground`, `on` `text-muted-foreground`, `main` `font-semibold text-accent-nebula-rose`); line 2 `└[~/whoami] λ` (`~/whoami` `text-muted-foreground`, `λ` `font-bold text-accent-iris`).
     - `<h1>` (`text-3xl font-bold tracking-tighter text-foreground sm:text-4xl md:text-[2.65rem] md:leading-[1.08] sm:whitespace-nowrap`): `{DATA.greeting}` + inline `<span aria-hidden="true" className="hero-cursor ml-1 inline-block h-[0.84em] w-[0.42em] rounded-[2px] bg-accent-nebula-rose align-[-0.08em]" />`.
     - `<p>` tagline (`mt-2.5 max-w-[460px] text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base`): `{DATA.tagline}`.
     - Footer metadata strip (`mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-[11px] text-muted-foreground`): 6 Fastfetch dots (`data-hero-palette`, `aria-hidden="true"`, `size-[7px] rounded-full` using `bg-accent-rose`, `bg-accent-gold`, `bg-accent-swatch-rose`, `bg-accent-pine`, `bg-accent-foam`, `bg-accent-iris`), subtle `|` separators (`aria-hidden="true"`), `{DATA.hero.affiliation}`, and `{theme === 'dark' ? 'rose-pine · nebula' : 'rose-pine · dawn'}` (`text-accent-nebula-rose`).
   - Right column (`flex shrink-0 flex-col items-center gap-1.5`):
     - Squircle frame (`size-24 sm:size-[104px] rounded-[18px] border border-border bg-surface p-1 shadow-sm`, subtle radial ambient glow via `style={{ backgroundImage: 'radial-gradient(circle at 20% 20%, var(--hero-glow-iris), transparent 70%), radial-gradient(circle at 80% 85%, var(--hero-glow-foam), transparent 70%)' }}`) wrapping `<Avatar src={DATA.avatarUrl} alt={DATA.name} fallback={DATA.initials} className="size-full rounded-[13px] border-0 bg-surface" imgClassName="bg-[#050507] [image-rendering:pixelated]" />` (keeps `#050507` backdrop behind the ghost sprite while preserving AA-safe `bg-surface`/`text-foreground` contrast on `GE` fallback in Dawn light mode).
     - Subtle GitHub handle link `<a href={DATA.contact.githubUrl} target="_blank" rel="noopener noreferrer" className="font-mono text-[10.5px] text-muted-foreground transition-colors hover:text-accent-iris">{DATA.hero.handle}</a>`.

- [ ] **Step 5: Run tests to verify they pass**

Run: `pnpm test -- src/__tests__/hero-section.test.tsx src/__tests__/primitives.test.tsx`
Expected: PASS (all tests in both suites).

- [ ] **Step 6: Commit**

```bash
git add src/components/ui/avatar.tsx src/components/portfolio/hero-section.tsx src/__tests__/hero-section.test.tsx
git commit -m "feat(hero): add chrome-free ricing HeroSection and pixel-crisp Avatar option"
```

---

### Task 3: Wire `HeroSection` & sheen-divided `#about` in `App` and run full verification

**Files:**
- Modify: `src/App.tsx:1-115`
- Test: `src/__tests__/app.test.tsx`

**Interfaces:**
- Consumes: `HeroSection` from `src/components/portfolio/hero-section.tsx`, `DATA.hero.aboutPath` & `DATA.about` from `src/data/resume.ts`, `.hero-sheen-divider` from `src/index.css`.
- Produces: updated home view in `App` with `<HeroSection blurFadeDelay={BLUR_FADE_DELAY} />` as the first `<main>` section and sheen-divided `#about` (`~/about.md` mono tag aligned right) as the second `<main>` section.

- [ ] **Step 1: Write the failing integration test in `src/__tests__/app.test.tsx`**

```tsx
it('renders the ricing hero opening with zero emojis, sheen-divided about, and live Nebula/Dawn theme sync', async () => {
  const user = userEvent.setup();
  window.localStorage.setItem('portfolio-theme', 'dark');
  try {
    const { container } = renderApp();

    const hero = container.querySelector('section#hero');
    const about = container.querySelector('section#about');
    expect(hero).not.toBeNull();
    expect(about).not.toBeNull();
    expect(`${hero?.textContent ?? ''} ${about?.textContent ?? ''}`).not.toMatch(
      /\p{Extended_Pictographic}/u
    );

    expect(about?.querySelector('.hero-sheen-divider')).not.toBeNull();
    expect(about?.textContent).toContain('~/about.md');
    expect(screen.getByText('rose-pine · nebula')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Switch to light theme/i }));
    expect(screen.getByText('rose-pine · dawn')).toBeInTheDocument();
  } finally {
    window.localStorage.clear();
  }
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm test -- src/__tests__/app.test.tsx`
Expected: FAIL (`hero` still contains `👋`, `.hero-sheen-divider` is null, `rose-pine · nebula` not found).

- [ ] **Step 3: Update `src/App.tsx`**

Replace the inline `<section id="hero">...</section>` block with `<HeroSection blurFadeDelay={BLUR_FADE_DELAY} />` (removing the now-unused `Avatar` import from `src/App.tsx`). In `<section id="about" className="space-y-3 pt-1">`, place `<div aria-hidden="true" className="hero-sheen-divider mb-5" />` above the heading row, and render the heading row as `flex items-baseline justify-between gap-2` with `<h2 className="text-xl font-bold tracking-tight">About</h2>` on the left and `<span aria-hidden="true" className="font-mono text-[11px] text-muted-foreground">{DATA.hero.aboutPath}</span>` on the right, followed by the unchanged `{DATA.about}` paragraph.

- [ ] **Step 4: Run full test suite, typecheck, lint, and production build**

Run:
```bash
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```
Expected: All Vitest suites pass with 0 failures, `tsc -b --noEmit` exits 0, `eslint .` exits 0 with 0 warnings/errors, and `vite build` succeeds cleanly.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/__tests__/app.test.tsx
git commit -m "feat(portfolio): integrate ricing HeroSection and sheen-divided About section"
```
