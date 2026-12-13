import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { BLOG_POSTS } from '@/data/blog';
import { BlogCoverArtwork } from '@/components/artwork/blog-covers';
import { BlogCard } from '@/components/blog/blog-card';

describe('BlogCoverArtwork', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders an accessible local ASCII art figure with static fallback and no external img tags', () => {
    const { container } = render(
      <BlogCoverArtwork
        scene="horizon-shimmer"
        title="Lorem Ipsum Dolor Sit Amet"
        caption="ascii://horizon-shimmer"
      />
    );

    const figure = screen.getByRole('img', {
      name: /Lorem Ipsum Dolor Sit Amet.*ASCII art cover/i,
    });
    expect(figure).toBeInTheDocument();
    expect(container.querySelector('img')).toBeNull();
    expect(figure.textContent?.trim().length).toBeGreaterThan(20);
  });

  it('draws a static canvas frame and skips requestAnimationFrame when prefers-reduced-motion is enabled', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: query.includes('prefers-reduced-motion'),
          media: query,
          addEventListener: vi.fn(),
          removeEventListener: vi.fn(),
        }) as unknown as MediaQueryList
    );

    const fillText = vi.fn();
    const fakeCtx = {
      setTransform: vi.fn(),
      clearRect: vi.fn(),
      fillText,
      font: '',
      textAlign: 'center',
      textBaseline: 'middle',
      globalAlpha: 1,
      fillStyle: '',
    } as unknown as CanvasRenderingContext2D;

    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(fakeCtx);
    const rafSpy = vi.spyOn(window, 'requestAnimationFrame');

    const { container } = render(
      <BlogCoverArtwork scene="botanical-matrix" title="Reduced Motion Post" />
    );

    const wrapper = container.querySelector('[data-ascii-scene="botanical-matrix"]');
    expect(wrapper).toHaveAttribute('data-motion-paused', 'true');
    expect(fillText).toHaveBeenCalled();
    expect(rafSpy).not.toHaveBeenCalled();
  });
});

describe('BlogCard', () => {
  it('renders aesthetic ASCII cover, title, date, excerpt, tags, and internal hash link', () => {
    const post = BLOG_POSTS[0];
    render(<BlogCard post={post} />);

    expect(
      screen.getByRole('heading', { level: 3, name: post.title })
    ).toBeInTheDocument();
    expect(screen.getByText(post.date)).toBeInTheDocument();
    expect(screen.getByText(post.excerpt)).toBeInTheDocument();

    for (const tag of post.tags) {
      expect(screen.getByText(tag)).toBeInTheDocument();
    }

    const readLink = screen.getByRole('link', { name: /Read article/i });
    expect(readLink).toHaveAttribute('href', `#/blog/${post.slug}`);
    expect(readLink).not.toHaveAttribute('target', '_blank');
  });
});
