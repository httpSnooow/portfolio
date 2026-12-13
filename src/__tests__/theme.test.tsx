import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { cn } from '@/lib/utils';
import {
  THEME_STORAGE_KEY,
  ThemeProvider,
  resolveInitialTheme,
  useTheme,
} from '@/lib/theme';

function ThemeProbe() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button type="button" onClick={toggleTheme}>
      theme:{theme}
    </button>
  );
}

describe('theme system & Rosé Pine tokens', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('merges Tailwind classes with cn', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });

  it('prefers valid stored theme over OS preference', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(resolveInitialTheme()).toBe('dark');
  });

  it('ignores corrupted localStorage values and falls back to matchMedia', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'nebula-invalid');
    vi.spyOn(window, 'matchMedia').mockReturnValue({
      matches: true,
      media: '(prefers-color-scheme: dark)',
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);
    expect(resolveInitialTheme()).toBe('dark');
  });

  it('survives localStorage SecurityError without throwing and allows in-memory toggle', async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Blocked', 'SecurityError');
    });
    expect(() => resolveInitialTheme()).not.toThrow();

    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );
    const btn = screen.getByRole('button');
    const initial = btn.textContent;
    await user.click(btn);
    expect(btn.textContent).not.toBe(initial);
  });

  it('syncs .dark class on documentElement and persists to localStorage on toggle', async () => {
    const user = userEvent.setup();
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    render(
      <ThemeProvider>
        <ThemeProbe />
      </ThemeProvider>
    );
    expect(document.documentElement).not.toHaveClass('dark');
    await user.click(screen.getByRole('button', { name: 'theme:light' }));
    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('defines AA-safe Dawn muted text (#645f7c) and Nebula dark background (#0c0b0f) in src/index.css', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');
    expect(css).toContain('#645f7c');
    expect(css).toContain('#0c0b0f');
    expect(css).toContain('#faf4ed');
    expect(css).toContain('@custom-variant dark');
  });
});
