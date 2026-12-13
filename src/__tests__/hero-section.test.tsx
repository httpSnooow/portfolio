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
    expect(
      screen.getByText(/Building reliable systems in Kotlin, Java, and TypeScript/i)
    ).toBeInTheDocument();

    // Decorative ricing chrome stays hidden from assistive technology
    expect(container.querySelector('[data-hero-prompt]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
    expect(container.querySelector('.hero-cursor')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
    expect(container.querySelector('[data-hero-palette]')).toHaveAttribute(
      'aria-hidden',
      'true'
    );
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
