import { beforeEach, describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from '@/lib/theme';
import { App } from '@/App';
import { BLOG_POSTS } from '@/data/blog';

function renderApp() {
  return render(
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </MotionConfig>
  );
}

describe('Portfolio App integration', () => {
  beforeEach(() => {
    window.location.hash = '';
  });

  it('renders all 9 home sections in order with accessible landmarks and zero privacy/template leaks', () => {
    const { container } = renderApp();
    const sectionIds = Array.from(container.querySelectorAll('main > section')).map(
      (s) => s.id
    );
    expect(sectionIds).toEqual([
      'hero',
      'about',
      'work',
      'education',
      'skills',
      'projects',
      'certifications',
      'blog',
      'contact',
    ]);

    expect(
      screen.getByRole('heading', { level: 1, name: /Hi, I'm Guilherme/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /Primary/i })).toBeInTheDocument();
    expect(container.querySelector('a[href^="tel:"]')).toBeNull();
    expect(document.body.textContent).not.toMatch(
      /\(\d{2}\)\s?\d{4,5}[-\s]?\d{4}|\+\d{1,3}\s?\(?\d{2}\)?\s?\d{4,5}[-\s]?\d{4}|\b\d{8,11}\b/
    );
    expect(document.body.textContent).not.toMatch(/Bhide|Sikandar|Hackathons/i);
  });

  it('displays Visagio expanded by default, all 4 projects, featured blog cards, and interactive 7 security labs', async () => {
    const user = userEvent.setup();
    renderApp();

    expect(screen.getByText(/98%\+/i)).toBeInTheDocument();
    expect(screen.getByText(/Expected Dec 2027/i)).toBeInTheDocument();
    expect(screen.getByText('Chess Multiplayer API')).toBeInTheDocument();
    expect(screen.getByText('Bird Tracker Monorepo')).toBeInTheDocument();
    expect(screen.getByText('Java Framework ORM (MOR)')).toBeInTheDocument();
    expect(screen.getByText('Multithread TCP Chat')).toBeInTheDocument();
    expect(screen.getByText(BLOG_POSTS[0].title)).toBeInTheDocument();
    expect(screen.getByText(BLOG_POSTS[1].title)).toBeInTheDocument();

    const labsBtn = screen.getByRole('button', { name: /7 Hands-on Security Labs/i });
    expect(labsBtn).toHaveAttribute('aria-expanded', 'false');
    await user.click(labsBtn);
    expect(labsBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: /sql-filters/i })).toBeInTheDocument();
  });

  it('navigates between Home, Blog index, and individual Blog post views via hash routing', () => {
    renderApp();
    expect(
      screen.getByRole('heading', { level: 1, name: /Hi, I'm Guilherme/i })
    ).toBeInTheDocument();

    act(() => {
      window.location.hash = '#/blog';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(
      screen.getByRole('heading', { level: 1, name: /^Blog$/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Blog' })).toHaveAttribute(
      'aria-current',
      'page'
    );

    const firstPost = BLOG_POSTS[0];
    act(() => {
      window.location.hash = `#/blog/${firstPost.slug}`;
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(
      screen.getByRole('heading', { level: 1, name: firstPost.title })
    ).toBeInTheDocument();

    act(() => {
      window.location.hash = '#hero';
      window.dispatchEvent(new HashChangeEvent('hashchange'));
    });

    expect(
      screen.getByRole('heading', { level: 1, name: /Hi, I'm Guilherme/i })
    ).toBeInTheDocument();
  });

  it('ensures every target="_blank" link includes rel="noopener noreferrer"', () => {
    const { container } = renderApp();
    const blankLinks = Array.from(container.querySelectorAll('a[target="_blank"]'));
    expect(blankLinks.length).toBeGreaterThan(0);
    for (const link of blankLinks) {
      expect(link.getAttribute('rel')).toContain('noopener');
      expect(link.getAttribute('rel')).toContain('noreferrer');
    }
  });

  it('keeps below-the-fold section reveal delays snappy (<= 0.15s) for anchor navigation', () => {
    const { container } = renderApp();
    for (const id of ['projects', 'certifications', 'blog', 'contact']) {
      const section = container.querySelector(`section#${id}`);
      const firstReveal = section?.querySelector('[data-blur-delay]');
      expect(firstReveal).not.toBeNull();
      const delay = Number(firstReveal?.getAttribute('data-blur-delay'));
      expect(delay).toBeLessThanOrEqual(0.15);
    }
  });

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
});
