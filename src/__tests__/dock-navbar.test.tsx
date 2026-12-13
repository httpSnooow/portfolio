import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider, THEME_STORAGE_KEY } from '@/lib/theme';
import { DockNavbar } from '@/components/portfolio/dock-navbar';

describe('DockNavbar', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('dark');
  });

  it('renders Home, Blog, Projects, Certifications, GitHub, LinkedIn, Email, and Theme Toggle without X/PeerList', () => {
    render(
      <ThemeProvider>
        <DockNavbar />
      </ThemeProvider>
    );
    expect(screen.getByRole('navigation', { name: /Primary/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '#hero');
    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute('href', '#/blog');
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute(
      'href',
      '#projects'
    );
    expect(screen.getByRole('link', { name: 'Certifications' })).toHaveAttribute(
      'href',
      '#certifications'
    );

    const github = screen.getByRole('link', { name: 'GitHub' });
    expect(github).toHaveAttribute('href', 'https://github.com/httpSnooow');
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');

    const linkedin = screen.getByRole('link', { name: 'LinkedIn' });
    expect(linkedin).toHaveAttribute('href', 'https://linkedin.com/in/gedo');
    expect(linkedin).toHaveAttribute('rel', 'noopener noreferrer');

    const email = screen.getByRole('link', { name: 'Email' });
    expect(email).toHaveAttribute('href', 'mailto:gededeus@gmail.com');
    expect(email).not.toHaveAttribute('target', '_blank');

    expect(screen.queryByRole('link', { name: /Twitter|X|PeerList/i })).toBeNull();
  });

  it('marks Blog as current page when activeView is blog or post', () => {
    render(
      <ThemeProvider>
        <DockNavbar activeView="blog" />
      </ThemeProvider>
    );
    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('toggles between Dawn (light) and Nebula (dark) theme when clicking the theme button', async () => {
    const user = userEvent.setup();
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
    render(
      <ThemeProvider>
        <DockNavbar />
      </ThemeProvider>
    );
    const themeBtn = screen.getByRole('button', { name: /Switch to dark theme/i });
    await user.click(themeBtn);
    expect(document.documentElement).toHaveClass('dark');
    expect(
      screen.getByRole('button', { name: /Switch to light theme/i })
    ).toBeInTheDocument();
  });

  it('sizes dock action buttons to fill their DockIcon wrapper so magnification scales visually', () => {
    render(
      <ThemeProvider>
        <DockNavbar />
      </ThemeProvider>
    );
    const homeLink = screen.getByRole('link', { name: 'Home' });
    expect(homeLink.className).toContain('size-full');
    expect(homeLink.className).not.toContain('size-10');
  });
});
