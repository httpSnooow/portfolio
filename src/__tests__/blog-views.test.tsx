import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MotionConfig } from 'motion/react';
import { BLOG_CATEGORIES, BLOG_POSTS } from '@/data/blog';
import { BlogIndex } from '@/components/blog/blog-index';
import { BlogPostView } from '@/components/blog/blog-post-view';

function renderWithMotion(ui: React.ReactElement) {
  return render(<MotionConfig reducedMotion="user">{ui}</MotionConfig>);
}

describe('BlogIndex view', () => {
  it('renders Blog heading, featured aesthetic cards, all categories, and back-to-portfolio link', () => {
    renderWithMotion(<BlogIndex />);

    expect(
      screen.getByRole('heading', { level: 1, name: /^Blog$/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Portfolio/i })).toHaveAttribute(
      'href',
      '#hero'
    );

    for (const category of BLOG_CATEGORIES) {
      expect(
        screen.getByRole('heading', { level: 2, name: category })
      ).toBeInTheDocument();
    }

    for (const post of BLOG_POSTS) {
      const links = screen.getAllByRole('link', { name: new RegExp(post.title, 'i') });
      expect(links.length).toBeGreaterThanOrEqual(1);
      expect(links[0]).toHaveAttribute('href', `#/blog/${post.slug}`);
    }
  });

  it('filters visible categories when clicking a category pill and resets on All', async () => {
    const user = userEvent.setup();
    renderWithMotion(<BlogIndex />);

    const securityFilter = screen.getByRole('button', {
      name: 'Security & Hardening',
    });
    expect(securityFilter).toHaveAttribute('aria-pressed', 'false');

    await user.click(securityFilter);
    expect(securityFilter).toHaveAttribute('aria-pressed', 'true');
    expect(
      screen.getByRole('heading', { level: 2, name: 'Security & Hardening' })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'Engineering Notes' })
    ).toBeNull();

    await user.click(screen.getByRole('button', { name: /^All$/i }));
    expect(
      screen.getByRole('heading', { level: 2, name: 'Engineering Notes' })
    ).toBeInTheDocument();
  });

  it('renders a clean empty state when no posts exist', () => {
    renderWithMotion(<BlogIndex posts={[]} />);
    expect(screen.getByText(/No articles published yet/i)).toBeInTheDocument();
  });
});

describe('BlogPostView', () => {
  it('renders post title, metadata, tags, aesthetic ASCII hero, structured blocks, and adjacent navigation', () => {
    const post = BLOG_POSTS[0];
    renderWithMotion(<BlogPostView slug={post.slug} />);

    expect(
      screen.getByRole('heading', { level: 1, name: post.title })
    ).toBeInTheDocument();
    expect(screen.getByText(post.date)).toBeInTheDocument();
    expect(screen.getByText(post.readTime)).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: new RegExp(`${post.title}.*ASCII art cover`, 'i') })
    ).toBeInTheDocument();

    const backLinks = screen.getAllByRole('link', { name: /Back to Blog/i });
    expect(backLinks[0]).toHaveAttribute('href', '#/blog');

    for (const tag of post.tags) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }

    const nextPost = BLOG_POSTS[1];
    expect(
      screen.getByRole('link', { name: new RegExp(nextPost.title, 'i') })
    ).toHaveAttribute('href', `#/blog/${nextPost.slug}`);
  });

  it('renders an accessible not-found fallback when slug does not exist', () => {
    renderWithMotion(<BlogPostView slug="unknown-slug-404" />);

    expect(
      screen.getByRole('heading', { level: 1, name: /Article not found/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Back to Blog/i })
    ).toHaveAttribute('href', '#/blog');
  });
});
